import { setWorldConstructor, World } from '@cucumber/cucumber';
import { Browser, BrowserContext, Page } from '@playwright/test';
import { RegisterPage } from '../test/pages/registerPage';
import { LoginPage } from '../test/pages/loginPage';

export class CustomWorld extends World {
    browser!: Browser;
    browserContext!: BrowserContext;
    page!: Page;
    registerPage!:RegisterPage;
    loginPage!: LoginPage;
}
setWorldConstructor(CustomWorld);