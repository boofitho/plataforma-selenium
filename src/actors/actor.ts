import { actorCalled } from '@serenity-js/core';
import { BrowseTheWebWithWebdriverIO } from '@serenity-js/webdriverio';

export const actor = (name: string) =>
  actorCalled(name).whoCan(
    BrowseTheWebWithWebdriverIO.using(browser)
  );
