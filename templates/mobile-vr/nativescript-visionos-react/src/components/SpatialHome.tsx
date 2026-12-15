import * as React from 'react';

export function SpatialHome({ navigation }: { navigation: { navigate: (name: string) => void } }) {
  const [depth, setDepth] = React.useState(1);
  return (
    <flexboxLayout flexDirection="column" className="spatial-panel">
      <label className="h2">visionOS + React</label>
      <label>{'Spatial ornament depth: ' + depth + 'x'}</label>
      <button className="btn-spatial" onTap={() => setDepth((d) => (d % 4) + 1)}>
        Adjust Spatial Depth
      </button>
      <button onTap={() => navigation.navigate('SpatialScene')}>Open Spatial Scene</button>
    </flexboxLayout>
  );
}
