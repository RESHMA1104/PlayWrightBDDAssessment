import { expect, Locator, Page } from "@playwright/test";

export class LoginPage{
    page:Page;
    private login : Locator;
    private email : Locator;
    private password : Locator;
    private loginbtn : Locator;
    private homepge : Locator;
    private errorMsg : Locator;

    constructor(page:Page){
        this.page = page;
        this.login = page.locator('//a[@href="/login"]')
        this.email = page.locator('#Email');
        this.password = page.locator('#Password');
        this.loginbtn = page.locator('//input[@class="button-1 login-button"]')
        this.homepge = page.locator('//a[@href="/logout"]');
        this.errorMsg = page.locator('//div[@class="validation-summary-errors"]');

    }

    async LoginLink(){
        await this.login.click();
    }

    async LoginData(email: string, password:string){
        await this.email.fill(email);
        await this.password.fill(password);
    }
    
    async LoginBtn(){
        await this.loginbtn.click();
    }

    async HomeMsg(Message : string){
        if(Message == "Log Out"){
            await expect(this.homepge).toBeVisible();
        }
        else{
            await expect(this.errorMsg).toBeVisible();
        }
    }
}