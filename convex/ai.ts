import { v, ConvexError } from "convex/values";
import { action } from "./_generated/server";
import { internal } from "./_generated/api";
import { DAILY_AI_LIMIT, FURNITURE_CATEGORIES } from "../src/lib/constants";
import { secretMatches } from "./lib/adminSecret";

const VALID_CATEGORIES: readonly string[] = FURNITURE_CATEGORIES;

/**
 * Generates product name, description, and category using Google Gemini AI.
 * Uses gemini-3.5-flash model and robust JSON parsing for maximum reliability.
 */
export const generateProductInfo = action({
  args: {
    storageId: v.id("_storage"),
    adminToken: v.string(),
  },
  handler: async (ctx, args) => {
    // 1. Auth Check using shared secret
    if (!secretMatches(args.adminToken, process.env.AI_SECRET_TOKEN)) {
      throw new ConvexError("Невалиден ключ за достъп до AI функционалността.");
    }

    const apiKey = process.env.GEMINI_API_KEY;
    if (!apiKey) {
      throw new Error("GEMINI_API_KEY is not set in environment variables");
    }

    const imageUrl = await ctx.storage.getUrl(args.storageId);
    if (!imageUrl) {
      throw new Error("Could not get image URL");
    }

    // Fetch image and convert to base64 using Web APIs
    const imageResponse = await fetch(imageUrl);
    const mimeType = imageResponse.headers.get("content-type") ?? "image/jpeg";
    const arrayBuffer = await imageResponse.arrayBuffer();

    // Convert ArrayBuffer to Base64 without Node.js 'Buffer'
    const uint8Array = new Uint8Array(arrayBuffer);
    let binary = "";
    for (let i = 0; i < uint8Array.length; i++) {
      binary += String.fromCharCode(uint8Array[i]!);
    }
    const imageBase64 = btoa(binary);

    const prompt = `Вие сте професионален български дърводелец. Погледнете тази снимка на мебел и предложете:
1. Кратко и модерно заглавие (до 5 думи).
2. Минималистично описание (2-3 изречения). Опишете дизайна и функционалността.
3. Категория от следния списък: [${VALID_CATEGORIES.join(", ")}].

Върнете резултата ЕДИНСТВЕНО като JSON обект в следния формат без никакъв допълнителен текст:
{
  "name": "заглавие",
  "description": "описание",
  "category": "категория"
}`;

    const modelName = "gemini-3.5-flash";

    // 2. Count the attempt before paying for it, so failed and empty answers
    // use up the daily limit too.
    const allowed = await ctx.runMutation(internal.usage.claimDailyUse, {
      label: "admin-dashboard",
    });
    if (!allowed) {
      throw new ConvexError(
        `Дневният лимит за AI генериране е достигнат (${DAILY_AI_LIMIT}/ден). Моля, опитайте отново утре.`,
      );
    }

    const response = await fetch(
      `https://generativelanguage.googleapis.com/v1beta/models/${modelName}:generateContent?key=${apiKey}`,
      {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({
          contents: [
            {
              parts: [
                { text: prompt },
                {
                  inlineData: {
                    mimeType: mimeType,
                    data: imageBase64,
                  },
                },
              ],
            },
          ],
        }),
      },
    );

    if (!response.ok) {
      const errorData = await response.json();
      console.error("Gemini API Error:", JSON.stringify(errorData, null, 2));
      throw new Error(`Gemini API failed with status ${response.status}`);
    }

    const data = await response.json();
    const textResponse = data.candidates?.[0]?.content?.parts?.[0]?.text;

    if (!textResponse) {
      throw new Error("Empty response from Gemini");
    }

    try {
      // Robust parsing: extract JSON even if wrapped in markdown code blocks
      const jsonMatch = textResponse.match(/\{[\s\S]*\}/);
      const jsonString = jsonMatch ? jsonMatch[0] : textResponse;
      const result = JSON.parse(jsonString);

      // Validate category
      if (!VALID_CATEGORIES.includes(result.category)) {
        result.category = "Други";
      }

      return result as {
        name: string;
        description: string;
        category: string;
      };
    } catch (e) {
      console.error("Failed to parse Gemini response:", textResponse);
      throw new Error("Invalid AI response format");
    }
  },
});
