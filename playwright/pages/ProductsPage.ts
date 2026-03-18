import { Page, Locator } from '@playwright/test';
import { BasePage } from './BasePage';

export class ProductsPage extends BasePage {
  readonly productCards: Locator;
  readonly loadingIndicator: Locator;

  constructor(page: Page) {
    super(page);
    this.productCards = page.locator('.product-card-animated, [class*="product"]').filter({ has: page.locator('h3') });
    this.loadingIndicator = page.locator('text=/Loading/');
  }

  async goto() {
    await this.navigate('/products');
  }

  async waitForProductsToLoad() {
    // Đợi cho products load xong
    await this.page.waitForLoadState('networkidle');
    await this.page.waitForTimeout(1000); // Thêm delay để đảm bảo products render
  }

  async getProductCount(): Promise<number> {
    return this.productCards.count();
  }

  async getProductNameByIndex(index: number): Promise<string | null> {
    const productCard = this.productCards.nth(index);
    const productName = productCard.locator('h3').first();
    return productName.textContent();
  }

  async addToWishlistByIndex(index: number) {
    const productCard = this.productCards.nth(index);
    
    // Tìm wishlist button - có thể là HeartIcon hoặc HeartOutlineIcon
    const wishlistButton = productCard.locator('button').filter({ 
      has: this.page.locator('svg') 
    }).first(); // Button đầu tiên thường là wishlist button
    
    // Kiểm tra xem button có visible không
    const isVisible = await wishlistButton.isVisible();
    if (isVisible) {
      await wishlistButton.click();
    } else {
      // Fallback: tìm button có text "Thêm vào yêu thích"
      const fallbackButton = productCard.locator('button').filter({ hasText: /Thêm vào yêu thích/ });
      const fallbackVisible = await fallbackButton.isVisible();
      if (fallbackVisible) {
        await fallbackButton.click();
      } else {
        console.log(`Could not find wishlist button for product ${index}`);
      }
    }
  }

  async clickWishlistButtonByIndex(index: number) {
    // Tương tự addToWishlistByIndex nhưng không check trạng thái
    await this.addToWishlistByIndex(index);
  }

  async isProductInWishlist(index: number): Promise<boolean> {
    const productCard = this.productCards.nth(index);
    
    // Kiểm tra xem button wishlist có class "active" hoặc filled heart icon
    const wishlistButton = productCard.locator('button').filter({ 
      has: this.page.locator('svg') 
    }).first();
    
    // Kiểm tra class hoặc style để xác định trạng thái
    const buttonClass = await wishlistButton.getAttribute('class') || '';
    const isActive = buttonClass.includes('active') || buttonClass.includes('filled');
    
    return isActive;
  }
}