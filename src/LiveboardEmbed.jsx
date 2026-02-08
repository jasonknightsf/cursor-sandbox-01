import { useEffect, useState } from 'react';
import { LiveboardEmbed, useEmbedRef } from '@thoughtspot/visual-embed-sdk/react';
import { HostEvent, RuntimeFilterOp } from '@thoughtspot/visual-embed-sdk';
import './ThoughtSpotConfig'; // Initialize SDK

const LIVEBOARD_ID = '5df86c48-ec60-4d97-922e-08b96ec14183';

function LiveboardComponent() {
  const embedRef = useEmbedRef();
  const [componentState, setComponentState] = useState('initializing');

  useEffect(() => {
    console.log('LiveboardComponent mounted');
    console.log('Liveboard ID:', LIVEBOARD_ID);
    setComponentState('mounted');
    
    // Check if SDK is available
    try {
      const sdk = require('@thoughtspot/visual-embed-sdk');
      console.log('SDK loaded:', !!sdk);
    } catch (e) {
      console.error('SDK import error:', e);
    }
  }, []);

  const onLiveboardRendered = () => {
    console.log('Liveboard rendered successfully');
    // You can trigger events here if needed
    // Example: embedRef.current.trigger(HostEvent.SetVisibleVizs, ['viz-id-1', 'viz-id-2']);
  };

  const onLoad = () => {
    console.log('Liveboard loaded');
    setComponentState('loaded');
  };

  const onError = (error) => {
    console.error('Liveboard error:', error);
    setComponentState(`error: ${error.message || error}`);
  };

  return (
    <div style={{ padding: '20px', minHeight: '800px', backgroundColor: '#f0f0f0', border: '2px solid blue' }}>
      <h2 style={{ color: 'blue', fontSize: '24px' }}>ThoughtSpot Liveboard Component</h2>
      <p style={{ fontWeight: 'bold', fontSize: '16px' }}>Liveboard ID: {LIVEBOARD_ID}</p>
      <p style={{ color: 'green', fontSize: '18px' }}>✓ Component is rendering</p>
      <p style={{ color: 'orange', fontSize: '16px' }}>State: {componentState}</p>
      <div style={{ border: '3px solid green', padding: '10px', marginTop: '20px', minHeight: '800px', backgroundColor: 'white' }}>
        <p style={{ color: 'green', fontWeight: 'bold', fontSize: '16px' }}>LiveboardEmbed Container (should show iframe here):</p>
        <LiveboardEmbed
          ref={embedRef}
          liveboardId={LIVEBOARD_ID}
          frameParams={{
            height: '800px',
            width: '100%',
          }}
          onLoad={onLoad}
          onLiveboardRendered={onLiveboardRendered}
          onError={onError}
          // Optional: Add runtime filters
          // runtimeFilters={[
          //   {
          //     columnName: 'state',
          //     operator: RuntimeFilterOp.EQ,
          //     values: ['california'],
          //   },
          // ]}
          // Optional: Hide/show specific actions
          // disabledActions={[Action.Share]}
          // hiddenActions={[Action.Download]}
        />
      </div>
    </div>
  );
}

export default LiveboardComponent;
