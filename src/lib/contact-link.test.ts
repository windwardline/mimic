import { createElement } from "react";
import { renderToStaticMarkup } from "react-dom/server";
import { describe, expect, it, vi } from "vitest";
import Home from "../app/page";

// Vitest runs on defaults here, without the tsconfig "@/" alias the page uses.
vi.mock("@/components/Dropzone", () => import("../components/Dropzone"));

// Every public Windward Line product shows one contact: the shared help
// address, with the product named in the subject so the mail can be sorted.
// The page is rendered, not read as source, so the link has to be on it.

const html = renderToStaticMarkup(createElement(Home));
const mailLinks = [...html.matchAll(/<a\s[^>]*href="(mailto:[^"]*)"[^>]*>(.*?)<\/a>/g)];

describe("contact link", () => {
  it("is the page's one mail link and says what it is for", () => {
    expect(mailLinks.map(([, , text]) => text)).toEqual(["Questions? Write to us"]);
  });

  it("writes to the help address with the Mimic subject", () => {
    expect(mailLinks.map(([, href]) => href)).toEqual([
      "mailto:help@windwardline.com?subject=%5BMimic%5D%20Help",
    ]);
  });
});
