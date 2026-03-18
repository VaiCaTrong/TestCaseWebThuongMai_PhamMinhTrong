import { expect, test } from "@playwright/test";
import { loginAsAdmin } from "./helpers/mock-api";

test.describe("Order History List", () => {
	test.describe.configure({ timeout: 60000 });

	test.beforeEach(async ({ page }) => {
		await loginAsAdmin(page);
	});

	test("orders list loads with correct info", async ({ page }) => {
		await page.goto("/profile?tab=orders");

		// First order (delivered)
		await expect(page.getByText("BB-MMERLD2N-951B")).toBeVisible();
		await expect(page.getByText("Hoàn thành").first()).toBeVisible();

		// Second order (pending)
		await expect(page.getByText("BB-MLYFHL32-147B")).toBeVisible();
		await expect(page.getByText("Chờ xác nhận").first()).toBeVisible();
	});

	test("expanding order card shows item summary", async ({ page }) => {
		await page.goto("/profile?tab=orders");

		// Click first order to expand
		const firstOrderButton = page.getByText("BB-MMERLD2N-951B").first();
		await firstOrderButton.click();

		// Expanded view should show items
		await expect(page.getByText("Tã quần Huggies Dry Pants")).toBeVisible();

		// "Xem chi tiết" link should be visible
		await expect(
			page.getByRole("link", { name: "Xem chi tiết" }).first(),
		).toBeVisible();
	});

	test('"Xem chi tiết" navigates to order detail page', async ({ page }) => {
		await page.goto("/profile?tab=orders");

		// Expand first order
		const firstOrderButton = page.getByText("BB-MMERLD2N-951B").first();
		await firstOrderButton.click();

		// Click "Xem chi tiết"
		await page.getByRole("link", { name: "Xem chi tiết" }).first().click();

		// Should navigate to order detail page
		await expect(page).toHaveURL(/\/profile\/orders\/69aaaf5ed9c5b420cde00948/);
	});
});
