import * as React from 'react';
import { useAppState } from '../state/AppStateContext';

export function ScreenOne({ navigation }: { navigation: { navigate: (name: string) => void } }) {
  const { count, increment } = useAppState();
  return (
    <flexboxLayout flexDirection="column" padding={16}>
      <label className="h2">NativeScript + React</label>
      <label>{'State count: ' + count}</label>
      <button className="btn-primary" onTap={increment}>
        Increment State
      </button>
      <button onTap={() => navigation.navigate('Two')}>Go to Screen Two</button>
    </flexboxLayout>
  );
}
