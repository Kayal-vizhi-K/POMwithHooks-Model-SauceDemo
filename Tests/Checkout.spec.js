import { test, expect } from '@playwright/test';
import { user } from '../Utility/Utility';
import { loginPage } from '../Pages/LoginPage';
import { inventoryPage } from '../Pages/Inventory';

let page;
let Login1;
let invent;

test.beforeAll('Launch Browser', async ({ browser }) => {
    page = await browser.newPage();
    Login1 = new loginPage(page);
    invent = new inventoryPage(page);
    await page.goto('https://www.saucedemo.com/');
    await Login1.Login(user.username, user.password);
})

test('addToCart @smoke', async () => {
    expect(page).toHaveURL('https://www.saucedemo.com/inventory.html');
    await invent.addToCart();
    await page.locator('[data-test="add-to-cart"]').click();
 });
 
 test('RemoveFromCart',async()=>{
    await page.locator('[data-test="remove"]').click();
    await page.waitForTimeout(2000);
});
