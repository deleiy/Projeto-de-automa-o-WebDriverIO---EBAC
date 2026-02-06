/**
 * Projeto: Automação de Cadastro - WebDriverLOL
 * Aluno: Vanderlei Souza
 * Linguagem: JavaScript
 * Ferramentas: Appium + WebDriverIO
 * Descrição: Automação do fluxo completo de cadastro no aplicativo,
 * incluindo o fluxo opcional de Sign Up.
 */

describe('Automação de cadastro - WebDriverLOL', () => {

    it('Deve realizar o cadastro completo no Demo App', async () => {

        // 1. Acessa a tela de Login através do menu inferior
        const menuLogin = await $('~Login');
        await menuLogin.waitForDisplayed({ timeout: 10000 });
        await menuLogin.click();

        // 2. Acessa a aba "Sign up" (fluxo opcional)
        const tabSignUp = await $('~button-sign-up-container');
        await tabSignUp.waitForDisplayed({ timeout: 10000 });
        await tabSignUp.click();

        // 3. Preenche o campo de e-mail
        const inputEmail = await $('~input-email');
        await inputEmail.setValue('vanderlei@teste.com');

        // 4. Preenche o campo de senha
        const inputPassword = await $('~input-password');
        await inputPassword.setValue('12345678');

        // 5. Confirma a senha
        const inputRepeatPassword = await $('~input-repeat-password');
        await inputRepeatPassword.setValue('12345678');

        // 6. Clica no botão "SIGN UP" para finalizar o cadastro
        const btnSignUp = await $('~button-SIGN UP');
        await btnSignUp.waitForDisplayed({ timeout: 10000 });
        await btnSignUp.click();

        // 7. Validação: verifica se o alerta de sucesso é exibido
        // Neste caso foi utilizado XPath por não haver accessibility id no elemento
        const alertTitle = await $(
            '/hierarchy/android.widget.FrameLayout/android.widget.LinearLayout/android.widget.FrameLayout/' +
            'android.widget.FrameLayout/android.widget.FrameLayout/androidx.appcompat.widget.LinearLayoutCompat/' +
            'android.widget.LinearLayout/android.widget.LinearLayout/android.widget.TextView'
        );

        await expect(alertTitle).toHaveText('Signed Up!');
    });

});
