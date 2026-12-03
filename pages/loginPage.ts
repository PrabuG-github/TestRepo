import {Locator, Page} from '@playwright/test'
export class LoginPage {
    page:Page;
    username:Locator;
    password:Locator;
    sumbitbutton: Locator;

    constructor(page:Page){
        this.page=page;
        this.username = page.locator('#user-name');
        this.password = page.locator('#password');
        this.sumbitbutton = page.locator ('#login-button');
        }
        async navigate(url:string){
        await this.page.goto(url);
        }
        async login(username:string,password:string){
            await this.username.fill(username);
            await this.password.fill(password);
            await this.sumbitbutton.click();
        }

         
}