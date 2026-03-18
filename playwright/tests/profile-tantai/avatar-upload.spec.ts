import { expect, test } from "@playwright/test";
import {
	loginAsAdmin,
	mockAvatarUpload,
	onePixelPng,
} from "./helpers/mock-api";

test.describe("Profile Avatar Upload", () => {
	test.describe.configure({ timeout: 60000 });

	test.beforeEach(async ({ page }) => {
		await loginAsAdmin(page);
	});

	test("selecting a valid image shows preview and upload button", async ({
		page,
	}) => {
		await page.goto("/profile");

		await page.setInputFiles('input[type="file"]', {
			name: "avatar.png",
			mimeType: "image/png",
			buffer: onePixelPng,
		});

		// Preview image should appear
		await expect(
			page.locator('img[alt="Xem trước ảnh đại diện"]'),
		).toBeVisible();

		// Upload and cancel buttons should appear
		await expect(
			page.getByRole("button", { name: "Cập nhật ảnh đại diện" }),
		).toBeVisible();
		await expect(page.getByRole("button", { name: "Hủy" })).toBeVisible();
	});

	test("clicking upload sends request and shows success toast", async ({
		page,
	}) => {
		// Mock upload to prevent actually uploading to Cloudinary
		await mockAvatarUpload(page);
		await page.goto("/profile");

		// Select file
		await page.setInputFiles('input[type="file"]', {
			name: "avatar.png",
			mimeType: "image/png",
			buffer: onePixelPng,
		});

		// Click upload
		await page.getByRole("button", { name: "Cập nhật ảnh đại diện" }).click();

		// Success toast
		await expect(page.getByText("Đã cập nhật ảnh đại diện")).toBeVisible();

		// Preview should be gone, upload button should be gone
		await expect(
			page.locator('img[alt="Xem trước ảnh đại diện"]'),
		).toBeHidden();
	});

	test("selecting invalid file type shows error message", async ({ page }) => {
		await page.goto("/profile");

		await page.setInputFiles('input[type="file"]', {
			name: "document.txt",
			mimeType: "text/plain",
			buffer: Buffer.from("not-an-image"),
		});

		await expect(
			page.getByText("Chỉ chấp nhận file ảnh (JPG, PNG, WebP)"),
		).toBeVisible();

		// Upload button should NOT appear
		await expect(
			page.getByRole("button", { name: "Cập nhật ảnh đại diện" }),
		).toBeHidden();
	});

	test("selecting file larger than 5MB shows error message", async ({
		page,
	}) => {
		await page.goto("/profile");

		// Create a buffer slightly over 5MB
		const largeBuffer = Buffer.alloc(5 * 1024 * 1024 + 1);

		await page.setInputFiles('input[type="file"]', {
			name: "large-avatar.png",
			mimeType: "image/png",
			buffer: largeBuffer,
		});

		await expect(page.getByText("Ảnh không được vượt quá 5MB")).toBeVisible();

		// Upload button should NOT appear
		await expect(
			page.getByRole("button", { name: "Cập nhật ảnh đại diện" }),
		).toBeHidden();
	});
});
