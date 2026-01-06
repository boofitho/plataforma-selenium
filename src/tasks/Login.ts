import { Task, Interaction, Duration, Wait } from '@serenity-js/core';
import { browser } from '@wdio/globals';
import { LoginPage } from '../pages/LoginPage';

export class Login {

  static with(data: any) {
    return Task.where(
      '#actor inicia sesión con Keycloak',

      Interaction.where('abre la aplicación', async () => {
        console.log('🚀 Visitando sitio');
        await browser.url(data.URL_Sitio);
      }),

      Interaction.where('espera redirección', async () => {
        await browser.pause(5000);
      }),

      Interaction.where('valida si está en Keycloak', async () => {
        const currentUrl = await browser.getUrl();
        const hostname = new URL(currentUrl).hostname;

        console.log(`🌐 Host actual: ${hostname}`);

        if (hostname.includes('keycloak')) {

          console.log('🔐 Redirigido a Keycloak, iniciando login');

          await LoginPage.prototype.username.waitForDisplayed({ timeout: 5000 });
          await LoginPage.prototype.username.setValue(data.Usuario);

          await browser.pause(1500);

          await LoginPage.prototype.password.setValue(data.Password);

          await browser.pause(1000);

          await LoginPage.prototype.loginButton.click();

          console.log('✅ Login enviado a Keycloak');

        } else {
          console.log('ℹ️ Ya autenticado o no requiere login');
        }
      })
    );
  }
}
