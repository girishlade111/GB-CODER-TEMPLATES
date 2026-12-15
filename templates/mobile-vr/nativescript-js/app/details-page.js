import { Frame, fromObject } from '@nativescript/core';

export function onNavigatingTo(args) {
  const page = args.object;
  const ctx = page.navigationContext || { count: 0 };
  page.bindingContext = fromObject({
    detailText: `Navigated with shared count = ${ctx.count}`,
  });
}

export function onGoBack() {
  Frame.topmost().goBack();
}
