import {test as siri,expect} from '@playwright/test'
import { LoginPage } from '../pages/loginPage';
import { ProductsPage } from '../pages/productsPage';

type MyFixtures =  {
    myName: string,
    myClass: string,
    loginPage: LoginPage
    productsPage: ProductsPage
}

const test = siri.extend<MyFixtures>({
    myName:async({}, use) => 
    {
        const name1 = 'sirichandana';
        console.log(name1);
        await use(name1);
        console.log('name is printed');
    },

    myClass:async({}, use) =>
    {
        const class1 = 'PlaywrightAutomation';
        console.log(class1);
        await use(class1);
        console.log('class is going on');
    },
    loginPage:async({page}, use) =>{
        const loginpageobj = new LoginPage(page);
        await loginpageobj.navigate('https://www.saucedemo.com/');
        await loginpageobj.login('standard_user','secret_sauce');
        await use(loginpageobj);
    
    },
    productsPage:async({page}, use) => {
        const productspageobj = new ProductsPage(page);
        await use(productspageobj);
    }

});

export{test,expect}

