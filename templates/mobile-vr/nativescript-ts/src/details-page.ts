import { Frame, NavigatedData, Page, fromObject } from '@nativescript/core';

export function onNavigatingTo(args: NavigatedData): void {
  const page = args.object as Page;
  const ctx = (page.navigationContext as { count?: number } | undefined) ?? {};
  page.bindingContext = fromObject({
    detailLabel: `Passed state count: ${ctx.count ?? 0}`,
  });
}

export function onBack(): void {
  Frame.topmost().goBack();
}
