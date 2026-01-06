import { $ } from '@wdio/globals';

export class LoginPage {
  get username() { return $('#username'); }
  get password() { return $('#password'); }
  get loginButton() { return $('#kc-login'); }
}
