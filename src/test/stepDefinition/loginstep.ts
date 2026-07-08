import { CustomWorld } from "../../world/world";
import { Given, When, Then } from "@cucumber/cucumber";

When('user clicks on Login link', async function (this:CustomWorld) {
    await this.loginPage.LoginLink();
});

When('user fill the valid {string} and <{string}>', async function (this:CustomWorld,email, password) {
    await this.loginPage.LoginData(email, password);
});

When('user clicks on Login button', async function (this:CustomWorld) {
    await this.loginPage.LoginBtn();
});

Then('user should see the dashboard page with {string}', async function (this:CustomWorld,Message) {
    await this.loginPage.HomeMsg(Message);
});