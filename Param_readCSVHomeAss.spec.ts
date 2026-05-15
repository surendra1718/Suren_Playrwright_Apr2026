import test from "@playwright/test";
import { parse } from "csv-parse/sync";
import fs from 'fs'
import path from 'path'
//absolute path


let value:any[] = parse(fs.readFileSync(path.join(__dirname,"../../Utils/paramcsv1.csv")),
{columns:true,skip_empty_lines:true})


for(let login of value)
test(`Learn to read CSV file ${login.TestCaseID}`,async({page})=>{
  await page.goto('https://login.salesforce.com/?locale=in');

        // Enter username
        await page.locator('//input[@id="username"]').fill(login.userName);

        // Enter password
        await page.locator('//input[@id="password"]').fill(login.Password);

        // Click Login
        await page.locator('//input[@id="Login"]').click();

        // Wait for page load
        await page.waitForTimeout(5000);
})