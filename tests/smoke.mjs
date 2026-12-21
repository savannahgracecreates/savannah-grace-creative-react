import assert from "node:assert/strict";
import { readFileSync, readdirSync } from "node:fs";
import { JSDOM, VirtualConsole } from "jsdom";

const file = readdirSync("dist/assets").find(name => name.endsWith(".js"));
const bundle = readFileSync("dist/assets/" + file, "utf8");
const wait = ms => new Promise(resolve => setTimeout(resolve, ms));
async function until(predicate, description) {
  for (let i = 0; i < 100; i++) {
    if (predicate()) return;
    await wait(25);
  }
  throw new Error("Timed out: " + description);
}
async function open(path) {
  const errors = [];
  const console = new VirtualConsole();
  console.on("jsdomError", error => errors.push(error.message));
  const dom = new JSDOM('<!doctype html><html><head></head><body><div id="root"></div></body></html>', {
    url: "http://localhost:4173" + path, runScripts: "outside-only", pretendToBeVisual: true,
    virtualConsole: console,
  });
  const w = dom.window;
  w.scrollTo = () => {};
  w.HTMLElement.prototype.scrollIntoView = () => {};
  w.TextEncoder = TextEncoder;
  w.TextDecoder = TextDecoder;
  w.fetch = async () => ({});
  w.eval(bundle);
  await until(() => w.document.querySelector("main h1"), path);
  return { dom, w, doc: w.document, errors };
}
const routes = {
  "/": "Savannah Grace Creative",
  "/about": "Get to know me",
  "/content": "From Running New Lengths to Creating Content",
  "/design": "Graphic Design",
  "/design/clover-cat-cafe": "Case Study: The Clover Cat Cafe",
  "/development": "Savannah Grace Creative",
  "/art": "Fine Art",
  "/contact": "Let's get in touch!",
};
for (const [path, heading] of Object.entries(routes)) {
  const { dom, doc, errors } = await open(path);
  assert.equal(doc.querySelector("main h1").textContent.trim(), heading);
  assert.equal(doc.querySelectorAll("nav").length, 1);
  assert.equal(doc.querySelectorAll("footer").length, 1);
  assert.equal(doc.querySelectorAll(".contact-box").length, ["/content", "/contact"].includes(path) ? 0 : 1);
  if (path === "/content") assert.equal(doc.querySelectorAll("iframe").length, 5);
  assert.deepEqual(errors, []);
  dom.window.close();
  console.log("PASS route", path);
}
const { dom, w, doc, errors } = await open("/");
doc.querySelector("#design-dropdown").click();
await until(() => doc.querySelector(".dropdown-menu.show"), "open design dropdown");
doc.querySelector('.dropdown-menu a[href="/design/clover-cat-cafe"]').click();
await until(() => w.location.pathname === "/design/clover-cat-cafe" && doc.querySelector("main h1").textContent.includes("Case Study"), "navigate to case study");
console.log("PASS Design dropdown navigation");
doc.querySelector(".navbar-toggler").click();
await until(() => doc.querySelector(".navbar-toggler").getAttribute("aria-expanded") === "true", "mobile toggle open");
doc.querySelector('nav a[href="/about"]').click();
await until(() => w.location.pathname === "/about" && doc.querySelector(".navbar-toggler").getAttribute("aria-expanded") === "false", "mobile menu closes");
console.log("PASS mobile toggle and close (DOM interaction only)");
doc.querySelector('main a[href="/#projects-guide"]').click();
await until(() => w.location.hash === "#projects-guide" && doc.querySelector("#projects-guide"), "project anchor");
assert.deepEqual(errors, []);
dom.window.close();
const legacy = await open("/design.html#design-portfolio");
await until(() => legacy.w.location.pathname === "/design", "legacy alias");
assert.equal(legacy.w.location.hash, "#design-portfolio");
assert.deepEqual(legacy.errors, []);
legacy.dom.window.close();
console.log("PASS legacy route and anchor preservation");
