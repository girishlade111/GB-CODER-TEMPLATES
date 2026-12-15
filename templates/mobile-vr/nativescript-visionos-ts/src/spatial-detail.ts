import { Frame, NavigatedData, Page, fromObject } from '@nativescript/core';

export function onNavigatingTo(args: NavigatedData): void {
  const page = args.object as Page;
  const ctx = (page.navigationContext as { depthTier?: number } | undefined) ?? {};
  page.bindingContext = fromObject({
    detailText: `Active spatial depth tier: ${ctx.depthTier ?? 0}`,
  });
}

export function onBack(): void {
  Frame.topmost().goBack();
}
