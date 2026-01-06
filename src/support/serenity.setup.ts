import { actorCalled } from '@serenity-js/core';

export function actor(name: string) {
  return actorCalled(name);
}
