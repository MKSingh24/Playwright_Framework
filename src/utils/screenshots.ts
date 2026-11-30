import { Page } from "playwright";

export class ScreenshotUtils{

   static async captureScreenshot(page:Page, screenshotName:string):Promise<void>{

        await page.screenshot({ path: `screenshots/${screenshotName}.png` , fullPage: true });

    }
}
