import { test, expect } from "@playwright/test";
import { demoCv } from "../../src/data/demoCv";
test("saved CV studio search and duplication",async({page})=>{
  const doc=demoCv("clinical_01","teal");
  const saved={...doc,id:"studio47-test",label:"Nursing portfolio",isDraft:false};
  await page.addInitScript(value=>localStorage.setItem("medcv:documents",JSON.stringify([value])),saved);
  await page.goto("/#/saved");
  await expect(page.getByRole("heading",{name:"Nursing portfolio",exact:true})).toBeVisible();
  await page.getByRole("searchbox",{name:"Search CVs"}).fill("not-present");
  await expect(page.getByText("No CVs match your search.")).toBeVisible();
  await page.getByRole("searchbox",{name:"Search CVs"}).clear();
  await page.getByRole("button",{name:"Duplicate",exact:true}).click();
  await expect(page.getByRole("heading",{name:"Nursing portfolio copy",exact:true})).toBeVisible();
  await expect(page.getByRole("status").filter({hasText:"2 of 2 CVs"})).toBeVisible();
  expect(await page.evaluate(()=>document.documentElement.scrollWidth<=innerWidth+1)).toBe(true);
});
test("encrypted backup download requires matching passphrases",async({page})=>{
  await page.goto("/#/settings");
  const action=page.getByRole("button",{name:"Download encrypted backup"});
  await expect(action).toBeDisabled();
  await page.getByLabel("Backup passphrase",{exact:true}).fill("sample-long-passphrase");
  await page.getByLabel("Confirm for new backup").fill("mismatch");
  await expect(action).toBeDisabled();
  await page.getByLabel("Confirm for new backup").fill("sample-long-passphrase");
  const download=page.waitForEvent("download");
  await action.click();
  expect((await download).suggestedFilename()).toBe("MedCV-encrypted-backup.json");
});
