import { expect, test } from "@playwright/test";
import { loginAsAdmin, mockPasswordChange } from "./helpers/mock-api";

test.describe("Change Password", () => {
	test.describe.configure({ timeout: 60000 });

	test.beforeEach(async ({ page }) => {
		await loginAsAdmin(page);
		await page.goto("/profile");

		// Navigate to password tab
		await page.getByRole("button", { name: "Đổi mật khẩu" }).click();
		await expect(page.locator("#current-password")).toBeVisible();
	});

	test("successful password change shows toast and clears form", async ({
		page,
	}) => {
		// Mock password change to prevent actually changing the password
		await mockPasswordChange(page, { success: true });

		await page.locator("#current-password").fill("Aa@123456");
		await page.locator("#new-password").fill("NewPassword456");
		await page.locator("#confirm-password").fill("NewPassword456");

		await page.locator('form').getByRole('button', { name: 'Đổi mật khẩu' }).click();

		// Success toast
		await expect(page.getByText("Đổi mật khẩu thành công")).toBeVisible();

		// Form should be cleared
		await expect(page.locator("#current-password")).toHaveValue("");
		await expect(page.locator("#new-password")).toHaveValue("");
		await expect(page.locator("#confirm-password")).toHaveValue("");
	});

	test("empty current password shows validation error", async ({ page }) => {
		// Leave current password empty, fill others
		await page.locator("#new-password").fill("NewPassword456");
		await page.locator("#confirm-password").fill("NewPassword456");

		await page.locator('form').getByRole('button', { name: 'Đổi mật khẩu' }).click();

		await expect(
			page.getByText("Vui lòng nhập mật khẩu hiện tại"),
		).toBeVisible();
	});

	test("new password shorter than 8 characters shows validation error", async ({
		page,
	}) => {
		await page.locator("#current-password").fill("Aa@123456");
		await page.locator("#new-password").fill("short");
		await page.locator("#confirm-password").fill("short");

		await page.locator('form').getByRole('button', { name: 'Đổi mật khẩu' }).click();

		await expect(
			page.getByText("Mật khẩu phải có ít nhất 8 ký tự"),
		).toBeVisible();
	});

	test("mismatched password confirmation shows validation error", async ({
		page,
	}) => {
		await page.locator("#current-password").fill("Aa@123456");
		await page.locator("#new-password").fill("NewPassword456");
		await page.locator("#confirm-password").fill("DifferentPassword789");

		await page.locator('form').getByRole('button', { name: 'Đổi mật khẩu' }).click();

		await expect(page.getByText("Mật khẩu xác nhận không khớp")).toBeVisible();
	});

	test("password visibility toggles work", async ({ page }) => {
		// Current password field - should start as password type
		await expect(page.locator("#current-password")).toHaveAttribute(
			"type",
			"password",
		);

		// Click the show password button
		const toggleButtons = page.getByRole("button", { name: "Hiện mật khẩu" });
		await toggleButtons.first().click();

		// Should now be text type
		await expect(page.locator("#current-password")).toHaveAttribute(
			"type",
			"text",
		);

		// Click again to hide
		const hideButton = page
			.getByRole("button", { name: "Ẩn mật khẩu" })
			.first();
		await hideButton.click();

		await expect(page.locator("#current-password")).toHaveAttribute(
			"type",
			"password",
		);
	});
});
