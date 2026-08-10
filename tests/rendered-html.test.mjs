import assert from "node:assert/strict";
import test from "node:test";
import { localeOrder, locales } from "../content/locales.js";

async function render(path = "/") {
  const workerUrl = new URL("../dist/server/index.js", import.meta.url);
  workerUrl.searchParams.set("test", `${process.pid}-${Date.now()}`);
  const { default: worker } = await import(workerUrl.href);

  return worker.fetch(
    new Request(`http://localhost${path}`, {
      headers: { accept: "text/html" },
    }),
    {
      ASSETS: {
        fetch: async () => new Response("Not found", { status: 404 }),
      },
    },
    {
      waitUntil() {},
      passThroughOnException() {},
    },
  );
}

test("renders the InstRate support page", async () => {
  const response = await render();
  assert.equal(response.status, 200);
  assert.match(response.headers.get("content-type") ?? "", /^text\/html\b/i);

  const html = await response.text();
  assert.match(html, /Need a hand/);
  assert.match(html, /InstRate:Currency Converter/);
  assert.match(html, /lu517300599@gmail\.com/);
  assert.match(html, /ShenZhen LuDeQingYun Information Technology Co\., Ltd/);
  assert.match(html, /Frequently asked questions/);
  assert.doesNotMatch(html, /codex-preview|SkeletonPreview|react-loading-skeleton/);
});

test("renders the InstRate privacy policy", async () => {
  const response = await render("/privacy");
  assert.equal(response.status, 200);
  assert.match(response.headers.get("content-type") ?? "", /^text\/html\b/i);

  const html = await response.text();
  assert.match(html, /Privacy Policy/);
  assert.match(html, /Privacy Policy/);
  assert.match(html, /InstRate:Currency Converter/);
  assert.match(html, /Camera images, selected photos, on-screen text and conversion inputs/);
  assert.match(html, /lu517300599@gmail\.com/);
  assert.match(html, /ShenZhen LuDeQingYun Information Technology Co\., Ltd/);
});

test("includes every language currently supported by the app", () => {
  assert.equal(localeOrder.length, 16);
  assert.deepEqual(new Set(localeOrder).size, 16);
  assert.equal(locales.en.appName, "InstRate:Currency Converter");
  assert.equal(locales.ar.dir, "rtl");

  for (const code of localeOrder) {
    const copy = locales[code];
    assert.ok(copy, `missing locale ${code}`);
    assert.equal(copy.support.faqs.length, 4, `unexpected FAQ count for ${code}`);
    assert.equal(copy.privacy.sections.length, 8, `unexpected privacy section count for ${code}`);
    assert.ok(copy.support.title.length > 0);
    assert.ok(copy.privacy.coreText.length > 0);
  }
});
