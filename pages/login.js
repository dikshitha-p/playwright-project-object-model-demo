//this page is used to change any changes in the main page and 
// we can use this page in the test file to call 
// the functions and perform the actions on the page
// so we dont need to change manually when there any 
// change in the main page and we can just change in the page 
// file and it will reflect in the test file
//main page is login.spec.js and page file is login.js
//for each locator we need to create a function in the page file 
// and then call that function in the test file to perform the 
// action on the page

exports.loginPage= class loginPage {
    // we need to use constructor to get the data from other page
    //  to this page and then we can use that data to perform 
    // the actions on the page  and page is the object 
    // which we will get from the test file and then we can use 
    // that object to perform the actions on the page  
    constructor(page) {
            this.page = page;
            this.username_textbox =  page.getByRole('textbox', { name: 'Username' });
            this.password_textbox =  page.getByRole('textbox', { name: 'Password' });
            this.login_button =  page.getByRole('button', { name: 'Login' });
            this.logout_link =  page.getByRole('link', { name: 'Logout' });
        }
// we need to create a function for each locator and then 
// we can call that function in the test file to perform the action on he page 

//async enterUsername(username) {
  //  await this.username_textbox.fill(username);
//}
//async enterPassword(password) {
    //await this.password_textbox.fill(password);
//}
//async clickLoginButton() {
    //await this.login_button.click();
//}   
//async logout() {
    //await this.logout_link.click();
//}

// we can also create a single function for all the actions and 
// then call that function in the test file to perform the actions 
// on the page
async gotologinPage() {
    await this.page.goto('https://the-internet.herokuapp.com/login');
}

    async login(username, password) {
    await this.username_textbox.fill(username);
    await this.password_textbox.fill(password);
    await this.login_button.click();
  }

   async logout() {
    await this.logout_link.click();
 }

    }

// git clone, add origin, push, pull, commit, etc commands will work with the new account after changing the git config.
// To change git account use 
// git config --global user.name "Dikshitha Madhuri P"
// git config --global user.email "dikshithamallikarjuna@gmail.com" 
