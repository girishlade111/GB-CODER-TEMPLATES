import { Observable, Frame } from '@nativescript/core';

export function createMainViewModel() {
  const vm = new Observable();
  let count = 0;

  const updateMessage = () => {
    vm.set('counter', count);
    vm.set('message', count === 0 ? 'Tap the native button below' : `Native taps recorded: ${count}`);
  };

  vm.set('items', ['Native V8 / JSC Bridge', 'Zero WebView Overhead', 'Frame Stack Navigation']);
  updateMessage();

  vm.onTap = () => {
    count += 1;
    updateMessage();
  };

  vm.onOpenDetails = () => {
    Frame.topmost().navigate({
      moduleName: 'details-page',
      context: { count },
    });
  };

  return vm;
}
