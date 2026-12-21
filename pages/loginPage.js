const testData  = require('../testdata/data.json');
class loginPage {

    constructor(page){
        this.page = page;
        this.passwordTextbox = page.locator(`[type="password"][name="password"]`);
        this.emailTextbox = page.locator("//input[@type='email']");
        this.signUpButton = page.locator(".base-form-send-button");
    }
    async login() {

        await this.page.goto(testData.testUrl);
        await this.emailTextbox.fill(testData.loginEmail);
        await this.passwordTextbox.fill(testData.loginPassword);
        await this.signUpButton.click();
    }
}
module.exports = loginPage;