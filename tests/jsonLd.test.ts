import { expect, test } from "vitest";
import { jsonLdHtml } from "@/lib/jsonLd";

test("a product name cannot close the script tag", () => {
  const data = { name: '</script><script>alert("x")</script><!--' };
  const { __html } = jsonLdHtml(data);
  expect(__html).not.toContain("<");
  expect(JSON.parse(__html)).toEqual(data);
});
