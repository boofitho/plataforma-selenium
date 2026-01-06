import { actor } from '../support/serenity.setup';
import { Login } from '../tasks/Login';
import data from '../data/login.json';

describe('Login con Keycloak', () => {

  it('debe iniciar sesión correctamente', async () => {
    await actor('Miguel').attemptsTo(
      Login.with(data)
    );
  });

});
