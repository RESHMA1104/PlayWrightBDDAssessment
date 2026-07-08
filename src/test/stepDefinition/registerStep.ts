import { CustomWorld } from "../../world/world";
import { Given, When, Then } from "@cucumber/cucumber";
import { readLoginData } from "../../utils/csvReader";
import { registerData } from "../../../test-data/registData"; 

Given('user launches the application', async function (this:CustomWorld) {
    await this.page.goto("https://demowebshop.tricentis.com/")
});

When('user clicks on regiter link', async function () {
    await this.registerPage.regiserLink();
});

When('user fill the valid registration details', async function (this:CustomWorld) {
    const users: registerData[] = readLoginData();

    for (const user of users) {

        await this.registerPage.RegisterData(
            user.gender,
            user.fname,
            user.lname,
            user.email,
            user.password,
            user.cpass
        );

    }
});

When('user clicks on register button', async function (this:CustomWorld) {
    await this.registerPage.registerBtn();
});

Then('user receives a register sucessfully message', async function (this:CustomWorld) {
    await this.registerPage.SuccessMsg();
});
