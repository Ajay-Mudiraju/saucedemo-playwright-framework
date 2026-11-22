import { test, expect } from '../fixtures/pages';

test.describe('Shopping cart', () => {
  test('user can remove a product from the cart', async ({ loggedInInventoryPage, cartPage }) => {
    await loggedInInventoryPage.addProductToCart('sauce-labs-backpack');
    await loggedInInventoryPage.addProductToCart('sauce-labs-onesie');
    await loggedInInventoryPage.openCart();
    await expect(cartPage.items).toHaveCount(2);

    await cartPage.removeProduct('sauce-labs-onesie');
    await expect(cartPage.items).toHaveCount(1);
    await expect(cartPage.itemNames).toHaveText('Sauce Labs Backpack');
  });

  test('cart badge disappears when the cart is empty', async ({ loggedInInventoryPage, page }) => {
    await loggedInInventoryPage.addProductToCart('sauce-labs-backpack');
    await expect(loggedInInventoryPage.cartBadge).toHaveText('1');

    await page.getByTestId('remove-sauce-labs-backpack').click();
    await expect(loggedInInventoryPage.cartBadge).toBeHidden();
  });
});