const { chromium } = require('playwright');
//import {chromium} from 'playwright';

class LoginBase {

    async onStart() {
        this.browser = await chromium.launch();
        this.context = await this.browser.newContext();
        this.page = await this.context.newPage();
    }
    async onClose() {
        await this.browser.close();
    }
}
module.exports = LoginBase;