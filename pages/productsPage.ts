import { expect, Locator, Page } from "@playwright/test";
export class ProductsPage {
    page: Page;
    productTitle: Locator;
    Cart: Locator;

    constructor(page:Page){
        this.page = page;
        this.productTitle = page.locator('.title');
        this.Cart = page.locator('.shopping_cart_link');
    }

    async verifyTitle(){
    await expect(this.productTitle).toBeVisible();
    }

    async verifyCart(){
        await expect(this.Cart).toBeVisible();
    }
}
