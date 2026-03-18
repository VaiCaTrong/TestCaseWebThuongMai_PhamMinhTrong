import type { Page } from "@playwright/test";

// ─── Real Login Helper ──────────────────────────────────────────────

/**
 * Login as admin via the real login page UI.
 * Navigates to /login, fills credentials, submits, waits for redirect.
 */
export async function loginAsAdmin(page: Page) {
	await page.goto("/login");
	await page.locator("#login-email").fill("admin@gmail.com");
	await page.locator("#login-password").fill("Aa@123456");
	await page.getByRole("button", { name: "Đăng nhập" }).click();
	// Wait for redirect away from login page after successful login
	await page.waitForURL((url) => !url.pathname.includes("/login"), {
		timeout: 30000,
	});
	// Wait for DOM ready (faster than full load, avoids timeout under parallel load)
	await page.waitForLoadState("domcontentloaded");
}

// ─── One-Pixel PNG for avatar upload tests ──────────────────────────

export const onePixelPng = Buffer.from(
	"iVBORw0KGgoAAAANSUhEUgAAAAEAAAABCAQAAAC1HAwCAAAAC0lEQVR42mP8/x8AAusB9mA8wYAAAAAASUVORK5CYII=",
	"base64",
);

// ─── Mock Helpers (write operations only — prevents modifying real data) ─

/**
 * Mock the profile update endpoint (PATCH /api/users/me only).
 * GET requests pass through to real API.
 */
export async function mockProfileUpdate(page: Page) {
	await page.route("**/api/users/me", (route) => {
		if (route.request().method() === "PATCH") {
			route.fulfill({
				status: 200,
				contentType: "application/json",
				body: JSON.stringify({
					status: "success",
					data: {
						id: "mocked",
						name: "admin",
						email: "admin@gmail.com",
						phone: "0778946511",
					},
				}),
			});
		} else {
			route.continue();
		}
	});
}

/**
 * Mock the change password endpoint (PATCH /api/users/me/password).
 * Prevents actually changing the admin password.
 */
export async function mockPasswordChange(
	page: Page,
	options: { success?: boolean; error?: string } = {},
) {
	const success = options.success ?? true;

	await page.route("**/api/users/me/password", (route) => {
		if (success) {
			route.fulfill({
				status: 200,
				contentType: "application/json",
				body: JSON.stringify({
					status: "success",
					message: "Đổi mật khẩu thành công",
				}),
			});
		} else {
			route.fulfill({
				status: 400,
				contentType: "application/json",
				body: JSON.stringify({
					status: "error",
					message: options.error || "Mật khẩu hiện tại không đúng",
				}),
			});
		}
	});
}

/**
 * Mock the avatar upload endpoint (POST /api/users/me/avatar).
 * Prevents actually uploading to Cloudinary.
 */
export async function mockAvatarUpload(page: Page) {
	await page.route("**/api/users/me/avatar", (route) =>
		route.fulfill({
			status: 200,
			contentType: "application/json",
			body: JSON.stringify({
				status: "success",
				data: {
					id: "mocked",
					name: "admin",
					email: "admin@gmail.com",
					avatar:
						"https://res.cloudinary.com/demo/image/upload/v1/avatars/new_avatar.png",
				},
			}),
		}),
	);
}
