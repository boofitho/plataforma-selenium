import { configure } from '@serenity-js/core';

export = configure({
  crew: [
    '@serenity-js/console-reporter',
    '@serenity-js/serenity-bdd'
  ]
});
