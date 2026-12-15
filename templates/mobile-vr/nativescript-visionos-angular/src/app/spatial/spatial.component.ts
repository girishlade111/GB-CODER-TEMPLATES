import { Component } from '@angular/core';

@Component({
  selector: 'ns-spatial',
  template: `
    <ActionBar title="visionOS Angular"></ActionBar>
    <StackLayout class="spatial-panel">
      <Label text="visionOS + Angular" class="h2"></Label>
      <Label [text]="'Active spatial windows: ' + windows"></Label>
      <Button text="Add Spatial Window State" (tap)="windows = windows + 1" class="btn-spatial"></Button>
    </StackLayout>
  `,
})
export class SpatialComponent {
  windows = 1;
}
