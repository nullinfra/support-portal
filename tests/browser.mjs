import { chromium } from "playwright";
import assert from "node:assert/strict";
const browser = await chromium.launch({
  executablePath: process.env.CHROMIUM_PATH || undefined,
});
const url = process.env.PORTAL_URL || "http://127.0.0.1:4100";
const page = await browser.newPage({ viewport: { width: 1440, height: 940 } });
page.setDefaultTimeout(7500);
const errors = [];
page.on("pageerror", (e) => {
  errors.push(e.message);
  console.error(e.message);
});
const type = async (text) => {
  const box = page.getByLabel("Message the agent");
  await box.fill(text);
  await box.press("Enter");
};
try {
  await page.goto(url);
  await page.locator(".intro-tile").first().waitFor();
  await page.waitForFunction(
    () =>
      getComputedStyle(document.querySelector(".chat-intro")).opacity === "1",
  );
  await page.screenshot({ animations: "disabled", path: "opening.png" });
  assert.equal(
    (await (await page.request.get(url + "/api/view?persona=tomas")).json())
      .simulated,
    true,
    "Use an isolated mock server for browser tests",
  );
  await type(
    "I'm having this error OS-AISA-40001. OS-AISA-40001. I don't know what it means.",
  );
  await page.locator(".steps li").last().waitFor();
  await page.waitForFunction(
    () => !document.querySelector(".shell").classList.contains("intro"),
  );
  const checkGuide = async () => {
    await page.locator(".canvas .guidance-warning").waitFor();
    assert.equal(await page.locator(".steps li").count(), 3);
    assert.equal(await page.locator(".steps a.src").count(), 3);
    assert.equal(await page.locator(".sp-verify .opt").count(), 2);
    assert.equal(await page.locator(".chip").count(), 2);
    assert.ok(
      (await page.locator(".m-agent").last().innerText()).length <= 320,
    );
  };
  await checkGuide();
  await page.reload();
  await checkGuide();
  await page.setViewportSize({ width: 1550, height: 1110 });
  await page.screenshot({
    path: "guidance-desktop.png",
    animations: "disabled",
  });
  await page.getByLabel("Minimize agent chat").click();
  await page.locator(".coach-draft button").click();
  assert.match(await page.locator(".coach-draft").innerText(), /OS-AISA-40001/);
  assert.doesNotMatch(
    await page.locator(".coach-draft").innerText(),
    /of 4|missing:/,
  );
  const facts = page.locator(".case-evidence");
  await facts.waitFor();
  const summary = await facts.innerText();
  for (const entry of [
    "Report an issue",
    "Inferred by the agent",
    "From you",
    "No attempts reported yet",
    "OS-AISA-40001",
    "Applies to ODC",
  ])
    assert.ok(summary.includes(entry), entry);
  assert.ok(!summary.includes("Infrastructure"));
  await page.screenshot({ path: "case-desktop.png", animations: "disabled" });
  await page.getByLabel("Close assessment").click();
  await page.getByLabel("Restore agent chat").click();
  await page.locator(".coach-draft button").click();
  await page.setViewportSize({ width: 390, height: 844 });
  await page.screenshot({ path: "case-mobile.png", animations: "disabled" });
  assert.ok(await facts.evaluate((el) => el.scrollWidth <= el.clientWidth + 1));
  await page.getByRole("tab", { name: "Resolution plan" }).click();
  await page.locator(".assessment-resolution .guidance-warning").waitFor();
  assert.equal(await page.locator(".assessment-steps li").count(), 3);
  await page.getByLabel("Close assessment").click();
  await page.setViewportSize({ width: 390, height: 844 });
  await page.locator(".sp-verify").scrollIntoViewIfNeeded();
  await page.screenshot({
    path: "guidance-mobile.png",
    animations: "disabled",
  });
  await page.locator(".opt").filter({ hasText: "It works now" }).click();
  await page.locator(".ui-end").waitFor();
  await page.setViewportSize({ width: 1440, height: 940 });
  await page.getByText("Start something new").click();
  await page.locator(".intro-tile").first().waitFor();
  await type("My VPN drops every hour. Choose a demo infrastructure.");
  await page.locator(".iopt").first().click();
  await page.locator(".opt").filter({ hasText: "IKEv2" }).click();
  await page.locator(".steps").first().waitFor();
  await page.waitForTimeout(1100);
  await page.screenshot({ animations: "disabled", path: "guide.png" });
  // A rejected reply must leave the guide in place and retry the same selection.
  await page.route("**/api/turn", (route) => route.fulfill({
    contentType: "application/x-ndjson",
    body: JSON.stringify({ error: "Could not validate reply. Reference deadbeef." }) + "\n",
  }), { times: 1 });
  await page.locator(".opt").filter({ hasText: "Still broken" }).click();
  await page.getByRole("alert").filter({ hasText: "Reference deadbeef" }).waitFor();
  assert.ok(await page.locator(".steps").first().isVisible());
  const retry = page.waitForRequest("**/api/turn");
  await page.getByRole("button", { name: "Retry", exact: true }).click();
  assert.equal((await retry).postDataJSON().text, "Still broken");
  await page.locator(".send-cta button").waitFor();
  assert.equal(await page.locator(".chat-error").count(), 0);
  await page.locator(".coach-draft button").click();
  await page
    .locator(".case-evidence ol")
    .getByText(/Still broken/)
    .waitFor();
  await page.getByLabel("Close assessment").click();
  await page.locator(".send-cta button").click();
  await page.locator(".done-id").waitFor();
  const id = await page.locator(".done-id").textContent();
  await page.reload();
  await page.locator(".done-id").waitFor();
  assert.equal(await page.locator(".done-id").textContent(), id);
  await page.getByText("Ada Brandt", { exact: true }).first().waitFor();
  await page.getByText("Start something new").click();
  await page.locator(".intro-tile").first().waitFor();
  await page
    .locator(".intro-tile")
    .filter({ hasText: "Request a Platform Change" })
    .click();
  await page.locator(".iopt").first().click();
  await page
    .getByRole("heading", { name: "What change do you need?" })
    .first()
    .waitFor();
  await page.getByText("Reset demo").click();
  await page.locator(".intro-tile").first().waitFor();
  await page.setViewportSize({ width: 390, height: 844 });
  await page.waitForTimeout(1600);
  await page.screenshot({ animations: "disabled", path: "mobile.png" });
  await type("OS-APPS-40017");
  await page.locator(".steps").first().waitFor();
  await page.waitForTimeout(1500);
  await page.screenshot({ animations: "disabled", path: "solve.png" });
  assert.ok(
    await page
      .locator(".steps")
      .evaluate((e) => e.scrollWidth <= e.clientWidth + 1),
  );
  await page.getByRole("button", { name: "Agent", exact: true }).click();
  await type("OS-APPS-49999");
  await page.getByText(/couldn’t find that code/).waitFor();
  assert.equal((await page.request.get(url + "/api/runs")).status(), 403);
  if (process.env.DEV_TOKEN) {
    await page.goto(url + "/developer");
    await page.getByLabel("Developer token").fill(process.env.DEV_TOKEN);
    await page.getByText("Load runs").click();
    await page.locator("summary").first().click();
    await page
      .locator("details[open]")
      .getByText(/Workspace ·/)
      .waitFor();
    await page
      .locator("details[open]")
      .getByText(/model calls/)
      .waitFor();
  }
  assert.deepEqual(errors, []);
  console.log(
    "Desktop VPN, picker, guide, review, send, reload, reply, mobile error code and unknown code passed",
  );
} catch (e) {
  console.error((await page.locator("body").innerText()).slice(-800));
  throw e;
} finally {
  await browser.close();
}
