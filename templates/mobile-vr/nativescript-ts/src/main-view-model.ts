import { Frame, Observable } from '@nativescript/core';

export class MainViewModel extends Observable {
  private _counter = 0;
  public readonly features = ['Typed ViewModels', 'Native iOS/Android Views', 'Frame Navigation'];

  constructor() {
    super();
    this.updateMessage();
  }

  get counter(): number {
    return this._counter;
  }

  onTap(): void {
    this._counter += 1;
    this.updateMessage();
  }

  onOpenDetails(): void {
    Frame.topmost().navigate({
      moduleName: 'details-page',
      context: { count: this._counter },
    });
  }

  private updateMessage(): void {
    this.set('message', this._counter === 0 ? 'Tap the native button below' : `Count: ${this._counter}`);
  }
}
