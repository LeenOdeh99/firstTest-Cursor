// spec: specs/student-registration-form.plan.md
// seed: tests/seed.spec.ts

import { test, expect } from '@playwright/test';

test.describe('Student Registration Form', () => {
  test('Successful submit minimum required plus identity data', async ({ page }) => {
    await page.goto('https://demoqa.com/automation-practice-form');
    await expect(page.getByRole('heading', { name: 'Student Registration Form' })).toBeVisible();

    // 1. Enter First Name Leen into the First Name field.
    const firstName = page.getByPlaceholder('First Name');
    await firstName.fill('Leen');
    await expect(firstName).toHaveValue('Leen');

    // 2. Enter Last Name Odeh into the Last Name field.
    const lastName = page.getByPlaceholder('Last Name');
    await lastName.fill('Odeh');
    await expect(lastName).toHaveValue('Odeh');

    // 3. Enter Email testtotest16799@gmail.com into the Email field.
    const email = page.getByPlaceholder('name@example.com');
    await email.fill('testtotest16799@gmail.com');
    await expect(email).toHaveValue('testtotest16799@gmail.com');

    // 4. Select Gender Female.
    await page.getByRole('radio', { name: 'Female' }).click();
    await expect(page.getByRole('radio', { name: 'Female' })).toBeChecked();

    // 5. Enter Mobile Number (DemoQA `#userNumber` enforces ten digits — plan digits 912345689 plus trailing 0).
    const mobile = page.getByPlaceholder('Mobile Number');
    await mobile.fill('9123456890');
    await expect(mobile).toHaveValue('9123456890');

    // 6. Open Date of Birth picker and choose 16 July 1999.
    await page.locator('#dateOfBirthInput').click();
    await page.locator('.react-datepicker__month-select').selectOption({ label: 'July' });
    await page.locator('.react-datepicker__year-select').selectOption({ label: '1999' });
    await page
      .locator('.react-datepicker__day:not(.react-datepicker__day--outside-month)')
      .getByText('16', { exact: true })
      .click();
    await expect(page.locator('#dateOfBirthInput')).toHaveValue(/1999/i);

    // 7. In Subjects type a partial subject until suggestions appear e.g. Maths and choose one.
    const subjectsInput = page.locator('#subjectsInput');
    await subjectsInput.fill('Ma');
    await page.getByRole('option', { name: 'Maths', exact: true }).click();
    await expect(page.getByRole('button', { name: 'Remove Maths' })).toBeVisible();

    // 8. Open State and City select one State then one City.
    await page.locator('#state').click();
    await page.getByRole('option', { name: 'NCR', exact: true }).click();
    await expect(page.locator('#state')).toContainText('NCR');

    await page.locator('#city').click();
    await page.getByRole('option', { name: 'Delhi', exact: true }).click();
    await expect(page.locator('#city')).toContainText('Delhi');

    await page.getByPlaceholder('Current Address').fill('100 Automation Street');

    // 9. Click Submit.
    await page.keyboard.press('Escape');
    const submitBtn = page.getByRole('button', { name: 'Submit' });
    await submitBtn.scrollIntoViewIfNeeded();
    await submitBtn.click();

    const modal = page.locator('.modal-content');
    await expect(modal).toBeVisible({ timeout: 20_000 });
    await expect(page.locator('#closeLargeModal')).toBeVisible();
    await expect(page.getByText('Thanks for submitting the form')).toBeVisible();

    await expect(modal).toContainText('Leen');
    await expect(modal).toContainText('Odeh');
    await expect(modal).toContainText('Female');
    await expect(modal).toContainText('9123456890');
    await expect(modal).toContainText('testtotest16799@gmail.com');
    await expect(modal).toContainText(/16|Jul|July|1999/);
  });
});
