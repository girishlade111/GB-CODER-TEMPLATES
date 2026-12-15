import * as React from 'react';

export function SpatialScene({ navigation }: { navigation: { goBack: () => void } }) {
  return (
    <flexboxLayout flexDirection="column" className="spatial-panel">
      <label>Secondary visionOS Window Scene</label>
      <button className="btn-spatial" onTap={() => navigation.goBack()}>
        Back
      </button>
    </flexboxLayout>
  );
}
