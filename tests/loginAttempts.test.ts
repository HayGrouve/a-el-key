import { expect, test, vi } from "vitest";
import { api } from "../convex/_generated/api";
import { ADMIN_SECRET, setup } from "./convex.setup";

const MINUTE = 60 * 1000;

test("an address gets 10 tries in 15 minutes", async () => {
  vi.useFakeTimers({ toFake: ["Date"], now: 1_800_000_000_000 });
  const { t } = setup();
  const claim = (key: string) =>
    t.mutation(api.loginAttempts.claim, { adminToken: ADMIN_SECRET, key });

  for (let i = 0; i < 10; i++) expect(await claim("a")).toBe(true);
  expect(await claim("a")).toBe(false);
  expect(await claim("b")).toBe(true);

  // More tries while waiting do not make the wait longer.
  vi.setSystemTime(Date.now() + 14 * MINUTE);
  expect(await claim("a")).toBe(false);
  vi.setSystemTime(Date.now() + MINUTE);
  expect(await claim("a")).toBe(true);
  vi.useRealTimers();
});

test("the right password gives the tries back", async () => {
  const { t } = setup();
  const who = { adminToken: ADMIN_SECRET, key: "a" };
  for (let i = 0; i < 10; i++) await t.mutation(api.loginAttempts.claim, who);
  await t.mutation(api.loginAttempts.reset, who);
  expect(await t.mutation(api.loginAttempts.claim, who)).toBe(true);
});

test("a stranger cannot use up or give back tries", async () => {
  const { t } = setup();
  const who = { adminToken: "x".repeat(ADMIN_SECRET.length), key: "a" };
  await expect(t.mutation(api.loginAttempts.claim, who)).rejects.toThrow(
    "Нямате достъп",
  );
  await expect(t.mutation(api.loginAttempts.reset, who)).rejects.toThrow(
    "Нямате достъп",
  );
  expect(
    await t.run((ctx) => ctx.db.query("login_attempts").collect()),
  ).toEqual([]);
});
