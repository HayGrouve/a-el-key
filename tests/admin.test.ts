// @vitest-environment node
import { ConvexError } from "convex/values";
import { getFunctionName } from "convex/server";
import { NextRequest } from "next/server";
import { beforeEach, describe, expect, test, vi } from "vitest";
import type { Id } from "../convex/_generated/dataModel";
import * as dashboard from "@/app/admin/dashboard/actions";
import { loginAction } from "@/app/admin/login/actions";
import { createSession, isValidSession } from "@/lib/session";
import { middleware } from "@/middleware";

const { jar, convexCall, visitor } = vi.hoisted(() => ({
  visitor: { address: "192.0.2.1" },
  jar: new Map<string, string>(),
  convexCall: vi.fn(),
}));

vi.mock("next/headers", () => ({
  cookies: async () => ({
    get: (name: string) =>
      jar.has(name) ? { name, value: jar.get(name) } : undefined,
    set: (name: string, value: string) => jar.set(name, value),
    delete: (name: string) => jar.delete(name),
  }),
  headers: async () => new Headers({ "x-real-ip": visitor.address }),
}));
vi.mock("next/navigation", () => ({
  redirect: (url: string) => {
    throw new Error(`redirect ${url}`);
  },
}));
vi.mock("convex/nextjs", () => ({
  fetchMutation: convexCall,
  fetchAction: convexCall,
}));

const DAY = 24 * 60 * 60 * 1000;

beforeEach(() => {
  jar.clear();
  convexCall.mockReset();
  vi.spyOn(console, "error").mockImplementation(() => undefined);
  vi.stubEnv("ADMIN_PASSWORD", "correct password");
  vi.stubEnv("SESSION_SECRET", "s".repeat(64));
  vi.stubEnv("ADMIN_API_SECRET", "admin-api-secret");
  vi.stubEnv("AI_SECRET_TOKEN", "ai-secret");
});

const signIn = async () =>
  jar.set("admin_session", (await createSession())!.token);

async function login(password?: string) {
  const form = new FormData();
  if (password !== undefined) form.set("password", password);
  return loginAction(form).catch((e: Error) => e.message);
}

describe("the session cookie", () => {
  test("works for 7 days", async () => {
    const { token, expires } = (await createSession(0 + DAY * 20000))!;
    expect(expires.getTime()).toBe(DAY * 20007);
    expect(await isValidSession(token, DAY * 20007 - 1)).toBe(true);
    expect(await isValidSession(token, DAY * 20007)).toBe(false);
  });

  test("made-up and changed values are refused", async () => {
    const { token } = (await createSession())!;
    const [expires, signature] = token.split(".") as [string, string];
    for (const value of [
      undefined,
      "",
      "true",
      "1",
      expires,
      `${expires}.`,
      `${Number(expires) + DAY}.${signature}`,
      `${expires}.${"0".repeat(64)}`,
      `${token}0`,
    ]) {
      expect(await isValidSession(value)).toBe(false);
    }
    expect(await isValidSession(token)).toBe(true);
  });

  test("a new password or secret ends open sessions", async () => {
    const { token } = (await createSession())!;
    vi.stubEnv("ADMIN_PASSWORD", "another password");
    expect(await isValidSession(token)).toBe(false);
    vi.stubEnv("ADMIN_PASSWORD", "correct password");
    vi.stubEnv("SESSION_SECRET", "t".repeat(64));
    expect(await isValidSession(token)).toBe(false);
  });

  test.each([
    ["SESSION_SECRET", ""],
    ["SESSION_SECRET", "short"],
    ["ADMIN_PASSWORD", ""],
  ])("with %s set to '%s' there are no sessions", async (name, value) => {
    const { token } = (await createSession())!;
    vi.stubEnv(name, value);
    expect(await createSession()).toBeNull();
    expect(await isValidSession(token)).toBe(false);
  });
});

describe("login", () => {
  const convexNames = () =>
    convexCall.mock.calls.map(([fn]) => getFunctionName(fn as never));

  beforeEach(() => {
    convexCall.mockResolvedValue(true);
  });

  test("every try is counted first, without the address itself", async () => {
    await login("wrong");
    expect(convexNames()).toEqual(["loginAttempts:claim"]);
    const args = convexCall.mock.calls[0]![1] as { key: string };
    expect(args.key).toMatch(/^[0-9a-f]{64}$/);
    expect(JSON.stringify(args)).not.toContain("192.0.2.1");

    await login("correct password");
    expect(convexNames().slice(1)).toEqual([
      "loginAttempts:claim",
      "loginAttempts:reset",
    ]);
  });

  test("addresses of one IPv6 network share their tries", async () => {
    const keyFor = async (address: string) => {
      visitor.address = address;
      convexCall.mockClear();
      await login("wrong");
      return (convexCall.mock.calls[0]![1] as { key: string }).key;
    };
    const first = await keyFor("2001:db8:1:2:aaaa::1");
    expect(await keyFor("2001:db8:1:2:bbbb:1:2:3")).toBe(first);
    expect(await keyFor("2001:db8:1:3:aaaa::1")).not.toBe(first);
    const v4 = await keyFor("192.0.2.1");
    expect(await keyFor("192.0.2.2")).not.toBe(v4);
    visitor.address = "192.0.2.1";
  });

  test("with no tries left even the right password is refused", async () => {
    convexCall.mockResolvedValue(false);
    expect(await login("correct password")).toBe(
      "redirect /admin/login?error=limit",
    );
    expect(jar.size).toBe(0);
  });

  test("when tries cannot be counted nobody gets in", async () => {
    convexCall.mockRejectedValue(new Error("no such function"));
    expect(await login("correct password")).toBe(
      "redirect /admin/login?error=setup",
    );
    vi.stubEnv("ADMIN_API_SECRET", undefined);
    expect(await login("correct password")).toBe(
      "redirect /admin/login?error=setup",
    );
    expect(jar.size).toBe(0);
  });

  test("the right password opens a valid session", async () => {
    expect(await login("correct password")).toBe("redirect /admin/dashboard");
    expect(await isValidSession(jar.get("admin_session"))).toBe(true);
  });

  test("a wrong or missing password does not", async () => {
    for (const password of ["wrong", "", undefined]) {
      expect(await login(password)).toBe("redirect /admin/login?error=true");
    }
    expect(jar.size).toBe(0);
  });

  test("a missing setting refuses everyone", async () => {
    vi.stubEnv("ADMIN_PASSWORD", undefined);
    for (const password of ["", "undefined", "correct password"]) {
      expect(await login(password)).toBe("redirect /admin/login?error=setup");
    }
    vi.stubEnv("ADMIN_PASSWORD", "correct password");
    vi.stubEnv("SESSION_SECRET", undefined);
    expect(await login("correct password")).toBe(
      "redirect /admin/login?error=setup",
    );
    expect(jar.size).toBe(0);
  });
});

describe("the middleware", () => {
  const open = (path: string, cookie?: string) =>
    middleware(
      new NextRequest(`https://example.test${path}`, {
        headers: cookie ? { cookie: `admin_session=${cookie}` } : {},
      }),
    );

  test("lets only a signed session past the login page", async () => {
    for (const cookie of [undefined, "true", "x"]) {
      const response = await open("/admin/dashboard", cookie);
      expect(response.headers.get("location")).toBe(
        "https://example.test/admin/login",
      );
    }
    const { token } = (await createSession())!;
    const response = await open("/admin/dashboard", token);
    expect(response.headers.get("location")).toBeNull();
    expect((await open("/admin/login")).headers.get("location")).toBeNull();
  });
});

describe("the dashboard actions", () => {
  const product = {
    name: "Бюро",
    description: "Описание на бюрото",
    category: "Офиси",
    images: [],
    isFeatured: false,
  };
  const id = "product" as Id<"products">;
  const calls: Record<
    keyof typeof dashboard,
    { run: () => Promise<{ ok: boolean }>; convex: string; secret: string }
  > = {
    createProductAction: {
      run: () => dashboard.createProductAction(product),
      convex: "products:create",
      secret: "admin-api-secret",
    },
    updateProductAction: {
      run: () => dashboard.updateProductAction(id, { isFeatured: true }),
      convex: "products:update",
      secret: "admin-api-secret",
    },
    removeProductAction: {
      run: () => dashboard.removeProductAction(id),
      convex: "products:remove",
      secret: "admin-api-secret",
    },
    createUploadUrlAction: {
      run: () => dashboard.createUploadUrlAction(),
      convex: "products:generateUploadUrl",
      secret: "admin-api-secret",
    },
    generateProductInfoAction: {
      run: () => dashboard.generateProductInfoAction("f" as Id<"_storage">),
      convex: "ai:generateProductInfo",
      secret: "ai-secret",
    },
  };

  test("every exported action is covered here", () => {
    expect(Object.keys(dashboard).sort()).toEqual(Object.keys(calls).sort());
  });

  test.each(Object.entries(calls))(
    "%s never reaches Convex without a signed session",
    async (_, { run }) => {
      for (const cookie of [undefined, "true", `${Date.now() + DAY}.abc`]) {
        if (cookie) jar.set("admin_session", cookie);
        expect(await run()).toMatchObject({
          ok: false,
          error: expect.stringContaining("Сесията Ви е изтекла") as string,
        });
      }
      expect(convexCall).not.toHaveBeenCalled();
    },
  );

  test.each(Object.entries(calls))(
    "%s passes the secret, and refuses when it is not set",
    async (_, { run, convex, secret }) => {
      await signIn();
      convexCall.mockResolvedValue("done");
      expect(await run()).toEqual({ ok: true, data: "done" });
      const [reference, args] = convexCall.mock.calls[0] as [never, object];
      expect(getFunctionName(reference)).toBe(convex);
      expect(args).toMatchObject({ adminToken: secret });

      convexCall.mockClear();
      vi.stubEnv("ADMIN_API_SECRET", undefined);
      vi.stubEnv("AI_SECRET_TOKEN", undefined);
      expect(await run()).toMatchObject({ ok: false });
      expect(convexCall).not.toHaveBeenCalled();
    },
  );

  test("a refusal from Convex arrives as its own text, other errors do not", async () => {
    await signIn();
    convexCall.mockRejectedValueOnce(new ConvexError("Максималният брой е 6."));
    expect(await dashboard.createProductAction(product)).toEqual({
      ok: false,
      error: "Максималният брой е 6.",
    });
    convexCall.mockRejectedValueOnce(new Error("secret detail"));
    expect(await dashboard.createProductAction(product)).toEqual({
      ok: false,
      error: "Възникна грешка при запазването.",
    });
  });
});
