import { expect, test, vi } from "vitest";
import { api, internal } from "../convex/_generated/api";
import { setup } from "./convex.setup";

const AI_SECRET = "test-ai-secret";

function setupAi(geminiAnswer: () => Response) {
  vi.stubEnv("AI_SECRET_TOKEN", AI_SECRET);
  vi.stubEnv("GEMINI_API_KEY", "placeholder");
  vi.spyOn(console, "error").mockImplementation(() => undefined);

  const gemini = vi.fn(geminiAnswer);
  vi.stubGlobal("fetch", async (url: string) =>
    String(url).startsWith("https://generativelanguage.googleapis.com/")
      ? gemini()
      : new Response("photo", { headers: { "content-type": "image/jpeg" } }),
  );
  return { ...setup(), gemini };
}

const answer = (text: string) => () =>
  Response.json({ candidates: [{ content: { parts: [{ text }] } }] });

const uses = (t: ReturnType<typeof setup>["t"]) =>
  t.run(async (ctx) => (await ctx.db.query("ai_usage").collect()).length);

test("AI text needs the secret, and no secret set means refused", async () => {
  const { t, storeFile, gemini } = setupAi(answer("{}"));
  const storageId = await storeFile();
  const ask = (adminToken: string) =>
    t.action(api.ai.generateProductInfo, { storageId, adminToken });

  await expect(ask("wrong")).rejects.toThrow("Невалиден ключ");
  vi.stubEnv("AI_SECRET_TOKEN", "");
  await expect(ask("")).rejects.toThrow("Невалиден ключ");
  expect(gemini).not.toHaveBeenCalled();
  expect(await uses(t)).toBe(0);
});

test("an answer is returned and counted", async () => {
  const { t, storeFile } = setupAi(
    answer(
      '```json\n{"name":"Бюро","description":"Описание","category":"?"}\n```',
    ),
  );
  const result = await t.action(api.ai.generateProductInfo, {
    storageId: await storeFile(),
    adminToken: AI_SECRET,
  });
  expect(result).toEqual({
    name: "Бюро",
    description: "Описание",
    category: "Други",
  });
  expect(await uses(t)).toBe(1);
});

test("failed and empty answers count too", async () => {
  for (const reply of [
    () => Response.json({ error: "x" }, { status: 500 }),
    () => Response.json({}),
  ]) {
    const { t, storeFile } = setupAi(reply);
    await expect(
      t.action(api.ai.generateProductInfo, {
        storageId: await storeFile(),
        adminToken: AI_SECRET,
      }),
    ).rejects.toThrow();
    expect(await uses(t)).toBe(1);
  }
});

test("the 51st call in a day is refused before Gemini is asked", async () => {
  const { t, storeFile, gemini } = setupAi(answer("{}"));
  await t.run(async (ctx) => {
    for (let i = 0; i < 49; i++) {
      await ctx.db.insert("ai_usage", {
        timestamp: Date.now(),
        userEmail: "a",
      });
    }
    // Older than a day, so it no longer counts.
    await ctx.db.insert("ai_usage", {
      timestamp: Date.now() - 25 * 60 * 60 * 1000,
      userEmail: "a",
    });
  });

  const claim = () => t.mutation(internal.usage.claimDailyUse, { label: "a" });
  expect(await claim()).toBe(true);
  expect(await claim()).toBe(false);

  await expect(
    t.action(api.ai.generateProductInfo, {
      storageId: await storeFile(),
      adminToken: AI_SECRET,
    }),
  ).rejects.toThrow("Дневният лимит");
  expect(gemini).not.toHaveBeenCalled();
});
