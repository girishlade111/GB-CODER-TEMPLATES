import * as React from 'react';
import { useAppState } from '../state/AppStateContext';

export function ScreenTwo({ navigation }: { navigation: { goBack: () => void } }) {
  const { count } = useAppState();
  return (
    <flexboxLayout flexDirection="column" padding={16}>
      <label>{'Shared React state: ' + count}</label>
      <button className="btn-primary" onTap={() => navigation.goBack()}>
        Back
      </button>
    </flexboxLayout>
  );
}
