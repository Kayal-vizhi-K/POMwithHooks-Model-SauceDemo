export class loginPage{
    constructor(page){
        this.page=page;
        this.username = '#user-name';
        this.password = '#password';
        this.loginBtn = '#login-button';
    }

    async Login(user,pass){
        await this.page.locator(this.username).fill(user);
        await this.page.locator(this.password).fill(pass);
        await this.page.click(this.loginBtn);

    }

}