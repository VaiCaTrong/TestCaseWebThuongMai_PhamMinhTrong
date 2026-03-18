import { expect, test } from "@playwright/test";
import { loginAsAdmin } from "./helpers/mock-api";

test.describe("Order Detail Page", () => {
	test.describe.configure({ timeout: 60000 });

	test.beforeEach(async ({ page }) => {
		await loginAsAdmin(page);
		await page.goto("/profile/orders/69aaaf5ed9c5b420cde00948");
	});

	test("displays order items with names and prices", async ({ page }) => {
		// Items card heading
		await expect(page.getByText("Sản phẩm đã đặt")).toBeVisible();

		// Product name
		await expect(page.getByText("Tã quần Huggies Dry Pants")).toBeVisible();

		// Quantity
		await expect(page.getByText("× 1")).toBeVisible();
	});

	test("payment summary shows correct amounts", async ({ page }) => {
		// Summary heading
		await expect(page.getByText("Tổng thanh toán")).toBeVisible();

		// Summary labels
		await expect(page.getByText("Tạm tính")).toBeVisible();
		await expect(
			page.getByText("Phí vận chuyển", { exact: true }),
		).toBeVisible();
		await expect(page.getByText("Tổng cộng")).toBeVisible();

		// Amounts (vi-VN currency format)
		await expect(page.getByText(/289\.000/).first()).toBeVisible(); // subtotal
		await expect(page.getByText(/30\.000/).first()).toBeVisible(); // shipping
		await expect(page.getByText(/319\.000/).first()).toBeVisible(); // total
	});

	test("shipping info displays customer details", async ({ page }) => {
		// Shipping info heading
		await expect(page.getByText("Thông tin giao hàng")).toBeVisible();

		// Customer info fields
		await expect(page.getByText("admin").first()).toBeVisible();
		await expect(page.getByText("0778946513").first()).toBeVisible();

		// Payment method
		await expect(page.getByText("Phương thức thanh toán")).toBeVisible();
		await expect(
			page.getByText("Thanh toán khi nhận hàng (COD)"),
		).toBeVisible();
	});

	test("status timeline shows order history", async ({ page }) => {
		// Timeline heading
		await expect(page.getByText("Lịch sử trạng thái")).toBeVisible();

		// Status labels from statusHistory entries
		await expect(page.getByText("Chờ xác nhận")).toBeVisible();
		await expect(page.getByText("Đã thanh toán")).toBeVisible();
		await expect(page.getByText("Đang xử lý").first()).toBeVisible();
		await expect(page.getByText("Đang giao")).toBeVisible();
		await expect(page.getByText("Hoàn thành").first()).toBeVisible();
	});

	test("back navigation returns to /profile?tab=orders", async ({ page }) => {
		const backLink = page.getByRole("link", {
			name: /Quay lại lịch sử đơn hàng/,
		});
		await expect(backLink).toBeVisible();
		await expect(backLink).toHaveAttribute("href", "/profile?tab=orders");
	});
});
