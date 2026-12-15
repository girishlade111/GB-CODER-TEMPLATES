import { Component } from '@angular/core';
import { RouterExtensions } from '@nativescript/angular';
import { AppStateService } from '../services/app-state.service';

@Component({
  selector: 'ns-detail',
  template: `
    <ActionBar title="Detail View"></ActionBar>
    <StackLayout padding="16">
      <Label [text]="'Shared RxJS state: ' + (state.count$ | async)"></Label>
      <Button text="Back" (tap)="back()" class="btn-primary"></Button>
    </StackLayout>
  `,
})
export class DetailComponent {
  constructor(
    public readonly state: AppStateService,
    private readonly router: RouterExtensions,
  ) {}

  back(): void {
    this.router.back();
  }
}
