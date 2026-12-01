// @ts-check
import { test, expect } from '@playwright/test';
import path from 'path/win32';
import {describe} from 'node:test';


test.describe("Szerkesztő page", () => {
  test('elemek létezése', async ({ page }) => {
  await page.goto("/");

  await expect(page).toHaveTitle(/Teleki szimulátor/);


  await page.getByRole('button', { name: 'Szerkesztő' }).click();

  await expect(page.getByText('Mentett történetek')).toBeVisible();
  await expect(page.getByRole('heading', { name: 'Jelenetek' })).toBeVisible();
  await expect(page.getByRole('heading', { name: 'Média előnézet' })).toBeVisible();
  
 });
 test.skip("feltöltés", async ({ page }) => {
 const uploadFile = path.join(process.cwd(), "Egy nap az iskolában");
 
 const uploadPromise = page.waitForEvent('filechooser');
 
 await page.getByRole('button', { name: 'Import (mappa)' }).click();
 
 const fileChooser = await uploadPromise;
 
 await fileChooser.setFiles(uploadFile);
 
  });
});
  
  test.describe("Home page ", () => {
    //TESZT SUITE 1
    test("TEST ESET 1", async ({page}) => {
      await page.goto("/");
      //teszt logika ide
      await expect(page).toHaveTitle(/Teleki szimulátor/);

      await expect(page.getByRole('heading')).toContainText('Teleki szimulátor');
      await expect(page.getByRole('button', { name: 'Szerkesztő' })).toBeVisible();
      await expect(page.getByRole('button', { name: 'Játék' })).toBeVisible();
    });
  });

  // Expect a title "to contain" a substring.