/*1) Parent to child
Syntax:
( parent realtive xpath)/(tagName of child)
EX: //form[@id='login']/p

2) Grand Parent to Grand child
Syntax: 
GrandParent relative xpath//tagName of grand child
Ex: (//form[@id='login']//label)

3) Child to parent
Syntax:
Child relative xpath/parent::parent tagName
Ex: //input[@id='username']/parent::p

4) Grand child to Grand Parent
Syntax:
GrandChild relative xpath/ancestor::tagName of grand parent
Ex: //input[@id='password']/ancestor::form

5) Elder Sibling to younger Sibling
Syntax:
(Elder sibling relative xpath)/following-sibling::tagName of younger sibling
Ex: //label[text()='Username']/following-sibling::input 

6) Younger Sibling to Elder Sibling
Syntax:
Younger sibling relative xpath/preceding-sibling::tagName of Elder sibling
Ex: //input[@id='username']/preceding-sibling::label

7) Elder Cousin to Younger Cousin
Syntax:
Elder cousing relative xpath/following::tagName of younger Cousin
Ex: //input[@id='username']/following::label


8) Younger Cousin to Elder Cousin
Syntax:
Younger cousin xpath/preceding::tagName of Elder cousin
Ex: //label[text()='Password']/preceding::input*/
import { test, expect } from "@playwright/test";

test('Xpath Sync', async ({ page }) => {
    await page.goto('https://login.salesforce.com/?locale=in');
    await page.locator('//div//input[@id="username"]').fill('dilipkumar.rajendran@testleaf.com');
    console.log('Username filled');
    await page.locator('(//label[@class="label"]/following-sibling::input)[1]').fill('TestLeaf@2025');
    console.log('Password filled');
    await page.locator('//input[@id="Login"]/ancestor::form').click();
    console.log('Login clicked'); 
        await page.waitForTimeout(2000)

    });