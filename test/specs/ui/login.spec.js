describe('Login - The Internet', () => {

    beforeEach(async () => {
        await browser.url('https://the-internet.herokuapp.com/login');
    });

    it('Login exitoso con credenciales válidas', async () => {
        await $('#username').setValue('tomsmith');
        await $('#password').setValue('SuperSecretPassword!');
        await $('button[type="submit"]').click();

        const message = await $('#flash');
        await expect(message).toHaveText(
            expect.stringContaining('You logged into a secure area!')
        );
    });

    /* it('Login fallido con credenciales inválidas', async () => {
         await $('#username').setValue('usuario_invalido');
         await $('#password').setValue('password_malo');
         await $('button[type="submit"]').click();
 
         const message = await $('#flash');
          wait expect(message).toHaveText(
            expect.stringContaining('Your username is invalid!')
     });*/

});
