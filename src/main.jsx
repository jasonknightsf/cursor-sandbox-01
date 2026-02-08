import { createRoot } from 'react-dom/client';
import LiveboardComponent from './LiveboardEmbed';
// import SpotterAgent from './SpotterAgent'; // Uncomment to use Spotter Agent instead

function App() {
  console.log('App component rendering');
  
  return (
    <div style={{ padding: '20px' }}>
      <h1>Cursor Sandbox</h1>
      <p>React is running.</p>
      <p style={{ color: 'green', fontWeight: 'bold' }}>✓ App component is rendering</p>
      
      {/* Liveboard Component */}
      <div style={{ border: '2px solid red', padding: '10px', margin: '20px 0' }}>
        <p style={{ color: 'red', fontWeight: 'bold' }}>Liveboard Component Container:</p>
        <LiveboardComponent />
      </div>
      
      {/* Uncomment below to show Spotter Agent instead */}
      {/* <SpotterAgent /> */}
    </div>
  );
}

const rootElement = document.getElementById('root');
if (!rootElement) {
  throw new Error('Root element not found');
}

const root = createRoot(rootElement);
root.render(<App />);