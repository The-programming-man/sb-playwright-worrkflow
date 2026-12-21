//import {LoginPage} from '../pages/Loginpage.js';
const LoginPage = require('../pages/loginPage.js');
const LoginBase = require('../hooks/LoginBase.js');
describe("Performing Login", ()=>{
    
    //creating object of Base class
    const launchBrowser = new LoginBase();
    before(async ()=>{
        //this method will provide page object
        await  launchBrowser.onStart();
    });
    after(async ()=>{
        //this method will close the browser
        await  launchBrowser.onClose();
    });
    //Test cases
    it("Login Test", async function() {
        // const loginPage = new LoginPage();
        // await loginPage.login();
        const homePage = new LoginPage(launchBrowser.page);
        await homePage.login();
        console.log("Login Successful");
    });
});
