import { expect, Locator, Page } from "@playwright/test";

export class RegisterPage{
    page:Page;
    private register : Locator;
    private gender : Locator;
    private fname : Locator;
    private lname : Locator;
    private email : Locator;
    private password : Locator;
    private cpass : Locator;
    private registbtn : Locator;
    private success : Locator;

    constructor(page:Page){
        this.page = page;
        this.register = page.locator('//a[@href="/register"]')
        this.gender = page.locator('#gender-female');
        this.fname = page.locator('#FirstName');
        this.lname = page.locator('#LastName');
        this.email = page.locator('#Email');
        this.password = page.locator('#Password');
        this.cpass = page.locator('#ConfirmPassword');
        this.registbtn = page.locator('#register-button')
        this.success = page.locator('//div[@class="result"]');
    }

    async regiserLink(){
        await this.register.click();
    }

    async RegisterData(gender: string, fname: string, lname: string, email: string, password:string, cpass:string){
        await this.gender.fill(gender);
        await this.fname.fill(fname);
        await this.lname.fill(lname);
        await this.email.fill(email);
        await this.password.fill(password);
        await this.cpass.fill(cpass);
    }
    
    async registerBtn(){
        await this.registbtn.click();
    }

    async SuccessMsg(){
        await expect(this.success).toBeVisible();
    }
}