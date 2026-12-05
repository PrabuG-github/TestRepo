import { test, expect } from '@playwright/test';

test('test', async ({ page }) => {
  await page.goto('https://testautomationpractice.blogspot.com/');
  await page.getByRole('textbox', { name: 'Enter Name' }).click();
  await page.getByRole('textbox', { name: 'Enter Name' }).fill('siri');
  await page.getByRole('textbox', { name: 'Enter Name' }).press('Tab');
  await page.getByRole('textbox', { name: 'Enter EMail' }).fill('siri@email.com');
  await page.getByRole('textbox', { name: 'Enter EMail' }).press('Tab');
  await page.getByRole('textbox', { name: 'Enter Phone' }).fill('123456789');
  await page.getByRole('textbox', { name: 'Enter Phone' }).press('Tab');
  await page.getByRole('textbox', { name: 'Address:' }).fill('address123');
  await page.getByRole('textbox', { name: 'Address:' }).press('Tab');
  await page.getByRole('radio', { name: 'Female' }).check();
  await page.getByRole('checkbox', { name: 'Sunday' }).check();
  await page.getByLabel('Country:').selectOption('india');
  await page.getByLabel('Country:').press('Tab');
  await page.getByLabel('Colors:').selectOption('green');
  await page.getByLabel('Colors:').press('Tab');
  await page.locator('#datepicker').click();
  await page.locator('#ui-datepicker-div').getByRole('link', { name: '1', exact: true }).click();
  await page.locator('#post-body-1307673142697428135').getByRole('button', { name: 'Submit' }).click();
});