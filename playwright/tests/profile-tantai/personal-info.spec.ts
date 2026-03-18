import { expect, test } from "@playwright/test";
import { loginAsAdmin, mockProfileUpdate } from "./helpers/mock-api";

test.describe("Profile Personal Info Update", () => {
	test.describe.configure({ timeout: 60000 });

	test.beforeEach(async ({ page }) => {
		await loginAsAdmin(page);
	});

	test("form is pre-filled with current user data", async ({ page }) => {
		await page.goto("/profile");

		await expect(page.locator("#profile-name")).toHaveValue("admin");
		await expect(page.locator("#profile-email")).toHaveValue("admin@gmail.com");
		await expect(page.locator("#profile-phone")).toHaveValue("0778946511");
	});

	test("successful profile update shows success toast", async ({ page }) => {
		// Mock PATCH to prevent actually modifying admin data
		await mockProfileUpdate(page);
		await page.goto("/profile");

		// Modify name
		await page.locator("#profile-name").fill("Admin Updated");
		await page.locator("#profile-phone").fill("0912345678");

		// Submit
		await page.getByRole("button", { name: "Lưu thay đổi" }).click();

		// Success toast
		await expect(page.getByText("Cập nhật thành công")).toBeVisible();
	});

	test("successful address update shows success toast", async ({ page }) => {
		// Mock PATCH to prevent actually modifying admin data
		await mockProfileUpdate(page);
		await page.goto("/profile");

		// Modify address
		await page.locator("#profile-address").fill("456 Lê Lợi, Quận 3, TP.HCM");

		// Submit
		await page.getByRole("button", { name: "Lưu thay đổi" }).click();

		// Success toast
		await expect(page.getByText("Cập nhật thành công")).toBeVisible();
	});
	test("empty name shows validation error", async ({ page }) => {
		await page.goto("/profile");

		// Clear name
		await page.locator("#profile-name").fill("");

		// Submit
		await page.getByRole("button", { name: "Lưu thay đổi" }).click();

		await expect(page.getByText("Vui lòng nhập họ tên")).toBeVisible();
	});

	test("invalid phone format shows validation error", async ({ page }) => {
		await page.goto("/profile");

		// Enter invalid phone
		await page.locator("#profile-phone").fill("12345");

		// Submit
		await page.getByRole("button", { name: "Lưu thay đổi" }).click();

		await expect(page.getByText("Số điện thoại không hợp lệ")).toBeVisible();
	});

	test("bio exceeding 300 characters shows validation error", async ({
		page,
	}) => {
		await page.goto("/profile");

		// Enter bio longer than 300 chars
		const longBio = "A".repeat(301);
		await page.locator("#profile-bio").fill(longBio);

		// Submit
		await page.getByRole("button", { name: "Lưu thay đổi" }).click();

		await expect(
			page.getByText("Giới thiệu không được vượt quá 300 ký tự"),
		).toBeVisible();
	});

	test("email field is read-only", async ({ page }) => {
		await page.goto("/profile");

		const emailInput = page.locator("#profile-email");
		await expect(emailInput).toHaveAttribute("readonly", "");
		await expect(page.getByText("Email không thể thay đổi")).toBeVisible();
	});
});
