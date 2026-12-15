import { createEvent, createStore } from 'effector';

export const incremented = createEvent();
export const reset = createEvent();

export const $counter = createStore<number>(0)
  .on(incremented, (state) => state + 1)
  .reset(reset);
