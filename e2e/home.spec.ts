import { expect, test } from "@playwright/test";

const cases = [
  {
    title: "Salted Focaccia",
    casePath: "/work/salted-focaccia",
    section: "Build checkout around the bakery’s pickup schedule",
    legacyPath: "/blog/building-salted-focaccia-with-ai-agents",
    storefront: {
      label: "Visit Salted Focaccia",
      href: "https://saltedfocaccia.com/",
    },
  },
  {
    title: "TTB Alcohol Label Verification",
    casePath: "/work/ttb-label-verification",
    section: "Make uncertain results visible",
    legacyPath: "/blog/building-a-human-review-workflow-with-ai",
    storefront: {
      label: "Open the hosted prototype",
      href: "https://ttb.webdevzim.com/",
    },
  },
  {
    title: "Benji Bakes",
    casePath: "/work/benji-bakes",
    section: "Build around the bakery’s schedule",
    legacyPath: "/blog/building-benji-bakes-online-ordering",
    storefront: {
      label: "Visit Benji Bakes",
      href: "https://www.benjibakes.com/",
    },
  },
];

test.describe("portfolio", () => {
  test("leads with positioning and puts Salted first in selected work", async ({
    page,
  }) => {
    await page.goto("/");

    const heading = page.getByRole("heading", {
      level: 1,
      name: "Full-stack engineer building web products and AI workflows.",
    });
    await expect(heading).toBeVisible();
    await expect(
      page.getByRole("img", { name: "Steven Zimmer", exact: true }),
    ).toBeVisible();
    await expect(heading).toHaveCSS("font-family", /Bricolage_Grotesque/);
    await expect(page.locator("body")).toHaveCSS("font-family", /Sora/);

    const loadedFonts = await page.evaluate(async () => {
      await document.fonts.ready;
      return Array.from(document.fonts)
        .filter((font) => font.status === "loaded")
        .map((font) => font.family);
    });
    expect(loadedFonts).toEqual(
      expect.arrayContaining([
        expect.stringMatching(/Bricolage_Grotesque_(?!Fallback)/),
        expect.stringMatching(/Sora_(?!Fallback)/),
      ]),
    );

    await page.getByRole("link", { name: "See selected work" }).click();

    await expect(page).toHaveURL(/#work$/);
    const work = page.getByRole("region", { name: "Selected work" });
    await expect(work.getByRole("heading", { level: 3 }).first()).toHaveText(
      "Salted Focaccia",
    );
    await expect(
      work.getByRole("link", { name: "Read the Benji Bakes case study" }),
    ).toHaveAttribute("href", "/work/benji-bakes");
    await expect(
      page.getByRole("heading", { level: 2, name: "Projects" }),
    ).toBeVisible();
  });

  test("makes both hero actions and the mobile navigation accessible", async ({
    page,
  }) => {
    await page.setViewportSize({ width: 390, height: 844 });
    await page.goto("/");

    await expect(
      page.getByRole("link", { name: "See selected work" }),
    ).toBeInViewport({ ratio: 1 });
    await expect(
      page.getByRole("link", {
        name: "AI consulting",
        exact: true,
      }),
    ).toBeInViewport({ ratio: 1 });

    await page.keyboard.press("Tab");
    await expect(
      page.getByRole("link", { name: "Skip to content" }),
    ).toBeFocused();
    await page.keyboard.press("Enter");
    await expect(page.getByRole("main")).toBeFocused();

    const trigger = page.getByRole("button", { name: "Open navigation menu" });
    await trigger.click();
    const drawer = page.getByRole("navigation", { name: "Mobile primary" });
    await expect(drawer).toBeVisible();
    await page.keyboard.press("Escape");
    await expect(drawer).toBeHidden();
    await expect(trigger).toBeFocused();

    await trigger.click();
    await drawer.getByRole("link", { name: "Contact" }).click();
    await expect(page).toHaveURL(/#contact$/);
    await expect(drawer).toBeHidden();
    await expect(
      page.getByRole("link", { name: "Email Steven" }),
    ).toHaveAttribute("href", /^mailto:/);
    await trigger.click();
    await expect(drawer.getByRole("link", { name: "Contact" })).toHaveAttribute(
      "aria-current",
      "location",
    );
  });

  test("finds case studies through Work and recent client work through consulting", async ({
    page,
  }) => {
    await page.goto("/");
    const nav = page.getByRole("navigation", { name: "Primary", exact: true });
    await expect(nav.locator("[aria-current]")).toHaveCount(0);
    const workLink = nav.getByRole("link", { name: "Work", exact: true });
    await workLink.click();
    await expect(page).toHaveURL(/\/work$/);
    await expect(workLink).toHaveAttribute("aria-current", "page");

    for (const project of cases) {
      await page
        .getByRole("link")
        .filter({
          has: page.getByRole("heading", { name: project.title, exact: true }),
        })
        .click();
      await expect(page).toHaveURL(new RegExp(`${project.casePath}$`));
      await expect(workLink).toHaveAttribute("aria-current", "location");
      await expect(page.getByRole("heading", { level: 1 })).toHaveText(
        project.title,
      );
      await expect(
        page.getByRole("heading", { name: project.section }),
      ).toBeVisible();
      if (project.storefront) {
        await expect(
          page.getByRole("link", { name: project.storefront.label }),
        ).toHaveAttribute("href", project.storefront.href);
      }
      await page.getByRole("link", { name: "All work", exact: true }).click();
      await expect(page).toHaveURL(/\/work$/);
    }

    const consultingLink = nav.getByRole("link", { name: "AI Consulting" });
    await consultingLink.click();
    await expect(page).toHaveURL(/\/ai-consulting$/);
    await expect(consultingLink).toHaveAttribute("aria-current", "page");
    await expect(nav.locator("[aria-current]")).toHaveCount(1);
    await expect(
      page
        .getByRole("main")
        .getByRole("link", { name: "Email Steven" })
        .first(),
    ).toHaveAttribute(
      "href",
      "mailto:stevenzimmer40@gmail.com?subject=AI%20consulting%20inquiry",
    );
    const clientWork = page.getByRole("region", { name: "Recent client work" });
    await expect(clientWork.getByRole("link")).toHaveText([
      "Salted Focaccia",
      "Benji Bakes",
    ]);
    await expect(
      clientWork.getByRole("link", { name: "Salted Focaccia" }),
    ).toHaveAttribute("href", "/work/salted-focaccia");
    await expect(
      clientWork.getByRole("link", { name: "Benji Bakes" }),
    ).toHaveAttribute("href", "/work/benji-bakes");
  });

  test("permanently redirects old blog URLs to Work", async ({ request }) => {
    const redirects = [{ legacyPath: "/blog", casePath: "/work" }, ...cases];
    for (const { legacyPath, casePath } of redirects) {
      const response = await request.get(legacyPath, { maxRedirects: 0 });
      expect(response.status()).toBe(308);
      expect(response.headers().location).toBe(casePath);
    }
  });

  test("publishes canonical metadata, the sitemap, and robots rules", async ({
    page,
    request,
  }) => {
    const paths = [
      "/",
      "/ai-consulting",
      "/work",
      ...cases.map(({ casePath }) => casePath),
    ];
    const origin = "https://webdevzim.com";
    const sitemap = await request.get("/sitemap.xml");
    expect(sitemap.ok()).toBeTruthy();
    const sitemapXml = await sitemap.text();
    expect(sitemapXml).not.toContain(`${origin}/blog`);
    const titles = new Set<string>();

    for (const path of paths) {
      const response = await page.goto(path);
      expect(response?.ok()).toBeTruthy();
      const canonical = page.locator('link[rel="canonical"]');
      await expect(canonical).toHaveJSProperty("href", `${origin}${path}`);
      await expect(page.locator('meta[name="description"]')).toHaveAttribute(
        "content",
        /\S/,
      );
      expect(sitemapXml).toContain(`<loc>${origin}${path}</loc>`);
      titles.add(await page.title());
    }
    expect(titles.size).toBe(paths.length);

    const robots = await request.get("/robots.txt");
    expect(robots.ok()).toBeTruthy();
    expect(await robots.text()).toContain(`Sitemap: ${origin}/sitemap.xml`);
  });
});
