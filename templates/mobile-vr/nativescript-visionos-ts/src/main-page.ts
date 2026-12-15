import { EventData, Page } from '@nativescript/core';
import { SpatialViewModel } from './main-view-model';

export function onNavigatingTo(args: EventData): void {
  const page = args.object as Page;
  page.bindingContext = new SpatialViewModel();
}
