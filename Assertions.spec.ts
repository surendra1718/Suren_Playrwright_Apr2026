import { test, expect } from "@playwright/test";
 
test("Input Textbox Validations - leafground.com", async ({ page }) => {
  // ─────────────────────────────────────────────────────────────
  // Part 1: Navigate to the page
  // ─────────────────────────────────────────────────────────────
  await page.goto("https://leafground.com/input.xhtml");
  await page.waitForLoadState("domcontentloaded");
 
  // ─────────────────────────────────────────────────────────────
  // Part 2: Validate a Disabled Textbox
  // ─────────────────────────────────────────────────────────────
  const disabledTextbox = page.getByPlaceholder("Disabled");
 
  // Assert the textbox is disabled
  await expect(disabledTextbox).toBeDisabled();
  console.log("Part 2 PASSED: Disabled textbox is confirmed disabled.");
 
  // ─────────────────────────────────────────────────────────────
  // Part 3: Validate an Enabled Textbox
  // ─────────────────────────────────────────────────────────────
  const nameTextbox = page.getByPlaceholder("Surendra Maram");
 
  // Assert the textbox is editable (enabled)
  await expect(nameTextbox).toBeEditable();
  console.log("Part 3 PASSED: Name textbox is editable.");
 
  // Type a name into the enabled textbox
  await nameTextbox.click();
  await nameTextbox.type("John Doe");
  console.log(' Part 3 PASSED: Typed "John Doe" into the name textbox.');
 
  // ─────────────────────────────────────────────────────────────
  // Part 4: Soft Assertion Practice
  //   - Soft assertions do NOT stop the test on failure.
  //   - The test continues and all soft failures are reported at the end.
  // ─────────────────────────────────────────────────────────────
 
  // Intentionally applying soft assertion on an ENABLED textbox —
  // this will FAIL softly (the textbox is editable, not disabled).
  await expect.soft(nameTextbox).toBeDisabled();
  console.log("Part 4: Soft assertion applied on an enabled textbox — " +
      "expect a soft failure reported at the end (test still continues)."
  );
 
  // ─────────────────────────────────────────────────────────────
  // Part 5: Fill Data
  // ─────────────────────────────────────────────────────────────
 
  // .fill() clears existing text first, then enters the new value
  await nameTextbox.fill("Playwright Learning");
  console.log('Part 5 PASSED: Filled "Playwright Learning" into the textbox.');
 
  // Verify the filled value
  await expect(nameTextbox).toHaveValue("Playwright Learning");
  console.log("Part 5 PASSED: Textbox value confirmed as 'Playwright Learning'.");
});