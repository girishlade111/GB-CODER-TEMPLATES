import { Component } from '@angular/core';
import { RouterExtensions } from '@nativescript/angular';
import { AppStateService } from '../services/app-state.service';

@Component({
  selector: 'ns-home',
  templateUrl: './home.component.html',
})
export class HomeComponent {
  constructor(
    public readonly state: AppStateService,
    private readonly router: RouterExtensions,
  ) {}

  openDetails(): void {
    void this.router.navigate(['/detail']);
  }
}
