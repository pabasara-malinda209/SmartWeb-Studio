import { test, expect } from "@playwright/test";
import { buildCustomCodeDocument } from "../src/lib/custom-code";

test("Custom Code iframe cannot read parent cookies, localStorage, or DOM", async ({ page, context }) => {
  await context.addCookies([{ name: "parent_secret", value: "do-not-read", url: "http://localhost/" }]);
  await page.route("http://localhost/**", route => route.fulfill({
    status: 200,
    contentType: "text/html",
    body: '<!doctype html><html><body><main id="parent-secret">PARENT_PRIVATE_CONTENT</main></body></html>'
  }));
  await page.goto("http://localhost/");
  await expect.poll(() => page.evaluate(() => document.cookie)).toContain("do-not-read");
  await page.evaluate(() => localStorage.setItem("parent_secret", "local-storage-secret"));
  const srcDoc = buildCustomCodeDocument({
    html: "<p>Security test</p>",
    css: "",
    js: `let cookieValue = ""; let storageValue = ""; let parentValue = "";\ntry { cookieValue = document.cookie; } catch (error) { cookieValue = "BLOCKED"; }\ntry { storageValue = localStorage.getItem("parent_secret") || "EMPTY"; } catch (error) { storageValue = "BLOCKED"; }\ntry { parentValue = parent.document.getElementById("parent-secret")?.textContent || "MISSING"; } catch (error) { parentValue = "BLOCKED"; }\nparent.postMessage({ type: "custom-code-security-result", cookieValue, storageValue, parentValue }, "*");`
  });
  const result = await page.evaluate((documentText) => new Promise<any>((resolve, reject) => {
    const timeout = window.setTimeout(() => reject(new Error("Security test iframe timed out")), 5000);
    window.addEventListener("message", event => {
      if (event.data?.type === "custom-code-security-result") {
        window.clearTimeout(timeout);
        resolve(event.data);
      }
    }, { once: true });
    const frame = document.createElement("iframe");
    frame.id = "custom-code-security-frame";
    frame.setAttribute("sandbox", "allow-scripts");
    frame.srcdoc = documentText;
    document.body.appendChild(frame);
  }), srcDoc);
  const sandbox = await page.locator("#custom-code-security-frame").getAttribute("sandbox");
  expect(sandbox).toBe("allow-scripts");
  expect(result.cookieValue).not.toContain("parent_secret");
  expect(result.cookieValue).not.toContain("do-not-read");
  expect(result.storageValue).toBe("BLOCKED");
  expect(result.parentValue).toBe("BLOCKED");
});
