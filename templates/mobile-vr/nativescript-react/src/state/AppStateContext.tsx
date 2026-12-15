import * as React from 'react';

interface AppStateValue {
  count: number;
  increment: () => void;
}

const AppStateContext = React.createContext<AppStateValue>({
  count: 0,
  increment: () => {},
});

export function AppStateProvider({ children }: { children: React.ReactNode }) {
  const [count, setCount] = React.useState(0);
  return (
    <AppStateContext.Provider value={{ count, increment: () => setCount((c) => c + 1) }}>
      {children}
    </AppStateContext.Provider>
  );
}

export function useAppState() {
  return React.useContext(AppStateContext);
}
