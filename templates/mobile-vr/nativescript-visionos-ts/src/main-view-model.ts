import { Frame, Observable } from '@nativescript/core';

export class SpatialViewModel extends Observable {
  private _elevation = 0;

  constructor() {
    super();
    this.sync();
  }

  toggleElevation(): void {
    this._elevation = (this._elevation + 1) % 3;
    this.sync();
  }

  openSpatialModule(): void {
    Frame.topmost().navigate({ moduleName: 'spatial-detail', context: { depthTier: this._elevation } });
  }

  private sync(): void {
    const labels = ['Base Window Plane', 'Elevated Ornament (+24pt)', 'Volumetric Depth (+48pt)'];
    this.set('statusText', labels[this._elevation]);
  }
}
