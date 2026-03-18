import { expect, test } from "@playwright/test";
import { loginAsAdmin } from "./helpers/mock-api";

test.describe("Profile Page Navigation", () => {
	test.describe.configure({ timeout: 60000 });

	test.beforeEach(async ({ page }) => {
		await loginAsAdmin(page);
	});

	test("profile page loads with user name and email", async ({ page }) => {
		await page.goto("/profile");

		await expect(page.getByRole("heading", { name: "admin" })).toBeVisible();
		await expect(page.getByText("admin@gmail.com")).toBeVisible();
	});

	test('default active tab is "Thông tin cá nhân"', async ({ page }) => {
		await page.goto("/profile");

		const profileTab = page.getByRole("button", { name: "Thông tin cá nhân" });
		await expect(profileTab).toHaveAttribute("aria-current", "page");

		// Profile form should be visible
		await expect(page.locator("#profile-name")).toBeVisible();
		await expect(page.locator("#profile-email")).toBeVisible();
	});

	test("can switch between all 3 tabs", async ({ page }) => {
		await page.goto("/profile");

		// Switch to password tab
		const passwordTab = page
			.getByRole("complementary")
			.getByRole("button", { name: "Đổi mật khẩu" });
		await passwordTab.click();
		await expect(passwordTab).toHaveAttribute("aria-current", "page");
		await expect(page.locator("#current-password")).toBeVisible();

		// Switch to orders tab
		const ordersTab = page.getByRole("button", { name: "Lịch sử đơn hàng" });
		await ordersTab.click();
		await expect(ordersTab).toHaveAttribute("aria-current", "page");
		await expect(page.getByText("Lịch sử đơn hàng").first()).toBeVisible();

		// Switch back to profile tab
		const profileTab = page.getByRole("button", { name: "Thông tin cá nhân" });
		await profileTab.click();
		await expect(profileTab).toHaveAttribute("aria-current", "page");
		await expect(page.locator("#profile-name")).toBeVisible();
	});

	test("URL param ?tab=orders opens orders tab directly", async ({ page }) => {
		await page.goto("/profile?tab=orders");

		const ordersTab = page.getByRole("button", { name: "Lịch sử đơn hàng" });
		await expect(ordersTab).toHaveAttribute("aria-current", "page");
	});
});
