import { test, expect } from '@playwright/test';
// we need to import the page file in the test file to use the functions 
// and perform the actions on the page

import{loginPage} from '../pages/login';

test('test', async ({ page }) => {
    //we going to create a instance of the page file to use the 
    // functions and perform the actions on the page instance is
    // "const login = new loginPage(page);"
    

    const login = new loginPage(page);


    await login.gotologinPage();
    await login.login('tomsmith', 'SuperSecretPassword!');
    await login.logout();

//   await page.goto('https://the-internet.herokuapp.com/login');
//   await page.getByRole('textbox', { name: 'Username' }).click();
//   await page.getByRole('textbox', { name: 'Username' }).fill('tomsmith');
//   await page.getByRole('textbox', { name: 'Username' }).press('Tab');
//   await page.getByRole('textbox', { name: 'Password' }).fill('SuperSecretPassword!');
//   await page.getByRole('button', { name: ' Login' }).click();
//   await page.getByRole('link', { name: 'Logout' }).click();

});

//let's add this project on github to add it first github account and create 
// new repository sheet. and name it as. "playwright-project-object-model-demo" 
//copy the link and go to source control and check if any changes need to commit commit all the changes and 
// go to .gitgnore file and add to gitadd remote and add url which is copied from github and then publish it.
//now go back to github and refresh the page and you will see the code is added to github. 
// now we can share this code with anyone and they can also use this code to perform the actions on the page. 
// and if there any changes in the main page(login.spec.js) then we can just change in the page file(login.js) and it will reflect in the test file. 
// so we dont need to change manually when there any change in the main page and we can just change in the page file and it will reflect in the test file.