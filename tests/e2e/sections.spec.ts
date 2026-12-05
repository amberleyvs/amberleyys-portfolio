import { expect, test } from "@playwright/test";

test("a project card opens in a popup and closes again", async ({ page }) => {
  await page.goto("/");
  const work = page.locator("#work");
  const open = work.getByRole("button", { name: "Nyawitt" });
  const dialog = page.getByRole("dialog", { name: "Nyawitt" });

  await work.getByRole("listitem").filter({ has: page.getByRole("button", { name: "Nyawitt" }) }).click();
  await expect(dialog).toBeVisible();
  await expect(dialog.getByText(/microservices architecture/)).toBeVisible();
  await expect(dialog.getByText("Role", { exact: true })).toBeVisible();
  await expect(page).toHaveURL(/\/$/);

  await page.keyboard.press("Escape");
  await expect(dialog).toBeHidden();
  await expect(open).toBeFocused();

  await open.click();
  await dialog.getByRole("button", { name: "Close Nyawitt" }).click();
  await expect(dialog).toBeHidden();
});

test("clicking outside the popup closes it", async ({ page }) => {
  await page.goto("/");
  await page.locator("#work").getByRole("button", { name: "Movezz" }).click();
  const dialog = page.getByRole("dialog", { name: "Movezz" });
  await expect(dialog).toBeVisible();
  await page.mouse.click(5, 5);
  await expect(dialog).toBeHidden();
});

test("Projects shows every card at once, all the same size", async ({ page }) => {
  await page.goto("/");
  const work = page.locator("#projects");
  const visibleTitles = work.getByRole("heading", { level: 3 }).filter({ visible: true });
  await expect(visibleTitles).toHaveText(["Crosswalk Jakarta", "Movezz", "OjekLingkar", "Nyawitt"]);
  await expect(work.getByRole("button", { name: /See more/ })).toHaveCount(0);

  const boxes = await work.locator("#project-list > li").evaluateAll((cards) =>
    cards.map((card) => {
      const { width, height } = card.getBoundingClientRect();
      return { width: Math.round(width), height: Math.round(height) };
    }),
  );
  expect(new Set(boxes.map((box) => box.width)).size).toBe(1);
  expect(new Set(boxes.map((box) => box.height)).size).toBe(1);
});

test("Crosswalk Jakarta links to its repository and live site", async ({ page }) => {
  await page.goto("/");
  const work = page.locator("#projects");
  await expect(work.getByRole("link", { name: "Crosswalk Jakarta on GitHub (opens in a new tab)" })).toHaveAttribute(
    "href",
    "https://github.com/amberleyvs/crosswalk-jakarta",
  );
  await expect(work.getByRole("link", { name: "Crosswalk Jakarta live site (opens in a new tab)" })).toHaveAttribute(
    "href",
    "https://crosswalkjkt.id",
  );
});

test("Experience shows 3 roles, and See more reveals the rest in place", async ({ page }) => {
  await page.goto("/");
  const section = page.locator("section", { has: page.locator("#experience-heading") });
  const visibleTitles = section.getByRole("heading", { level: 3 }).filter({ visible: true });
  await expect(visibleTitles).toHaveCount(3);

  await section.getByRole("button", { name: /See more/ }).click();
  await expect(visibleTitles).toHaveCount(7);
  await expect(page.locator("#experience-timeline [data-first-extra]")).toBeFocused();

  await section.getByRole("button", { name: "See less" }).click();
  await expect(visibleTitles).toHaveCount(3);
});

test("a role's details stay hidden until its title is clicked", async ({ page }) => {
  await page.goto("/");
  const section = page.locator("section", { has: page.locator("#experience-heading") });
  const toggle = section.getByRole("button", { name: "AI Research Assistant" });
  const details = section.getByText(/Reviewing 7 papers/);

  await expect(details).toBeHidden();
  await toggle.click();
  await expect(toggle).toHaveAttribute("aria-expanded", "true");
  await expect(details).toBeVisible();
  await toggle.click();
  await expect(details).toBeHidden();
});

test("Home is the only page", async ({ page }) => {
  for (const path of ["/about", "/off-the-clock", "/behind", "/contact", "/experience", "/work", "/work/nyawitt"]) {
    expect((await page.goto(path))?.status(), path).toBe(404);
  }
});
