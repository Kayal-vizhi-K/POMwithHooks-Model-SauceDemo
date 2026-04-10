import { test, expect } from '@playwright/test'
import { user } from '../Utility/Utility'
import { loginPage } from '../../POMwithHooks/Pages/LoginPage'

let page;
let Login1;
test.beforeAll('Launch Browser', async ({ browser }) => {
    page = await browser.newPage();
    Login1 = new loginPage(page);
})

test.beforeEach('ValidLogin', async () => {
 await page.goto('https://www.saucedemo.com/');
 await Login1.Login(user.username,user.password);
 })

 test.afterAll('Close page',()=>{
     page.close();
 })

test('@ValidLogin ', async () => {
   await expect(page).toHaveURL(/inventory/);
})