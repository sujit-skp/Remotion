import {chromium} from 'playwright-core';
import fs from 'node:fs';
const rooms=JSON.parse(fs.readFileSync('december/listings.json','utf8').replace(/^\uFEFF/,''));
const browser=await chromium.launch({executablePath:'C:/Program Files/Google/Chrome/Application/chrome.exe',headless:true});
try {
const page=await browser.newPage({viewport:{width:430,height:870},deviceScaleFactor:2});
await page.goto(rooms[3].url,{waitUntil:'domcontentloaded',timeout:60000});
await page.waitForTimeout(3000);
console.log((await page.locator('body').innerText()).slice(0,4000));
console.log(await page.getByRole('button').allTextContents());
for(const label of ['Reject non-essential','Reject All','Reject all','Necessary only','Decline','Accept all']) {const b=page.getByRole('button',{name:label,exact:true}).first();if(await b.isVisible()){await b.click();break;}}
await page.screenshot({path:'december/assets/listing.png'});
const date=page.getByText(/01-12-2026|Dec 1, 2026|Move-in date|1 Dec 2026/i);
for(const b of await date.all()){if(await b.isVisible()){await b.click();break;}}
console.log((await page.locator('body').innerText()).slice(-1900));
await page.screenshot({path:'december/assets/dates.png'});
await page.setViewportSize({width:1360,height:768});
await page.goto(rooms[3].url,{waitUntil:'domcontentloaded'});
await page.waitForTimeout(1400);
await page.screenshot({path:'december/assets/desktop.png'});
}finally{await browser.close();}

