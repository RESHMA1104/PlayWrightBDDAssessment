import { Browser, chromium } from "@playwright/test";
import { Before, After, BeforeAll, AfterAll, Status} from "@cucumber/cucumber";
import { CustomWorld } from "../../world/world";
import { RegisterPage } from "../pages/registerPage";
import { LoginPage } from "../pages/loginPage"
import { setDefaultTimeout } from "@cucumber/cucumber";

setDefaultTimeout(60 * 1000);

let browser: Browser;

BeforeAll(async () => {
    browser = await chromium.launch({
        headless: true
    })
})

Before(async function (this: CustomWorld) {
    this.browser = browser;
    this.browserContext = await this.browser.newContext();
    this.page = await this.browserContext.newPage();
    this.registerPage = new RegisterPage(this.page);
    this.loginPage = new LoginPage(this.page);
});

After(async function (this: CustomWorld, { pickle, result }) {
    if (result?.status == Status.FAILED && this.page) {
        const screenshot = await this.page.screenshot({
            path: `reports/screenshots/${pickle.name}.png`
        });
        await this.attach(screenshot, "image/png");
    }

    await this.page?.close();
    await this.browserContext?.close();
})

AfterAll(async () => {
    await browser?.close();
})