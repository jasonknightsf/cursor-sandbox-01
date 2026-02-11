import { createRoot } from 'react-dom/client';
import LiveboardComponent from './LiveboardEmbed';
// import SpotterAgent from './SpotterAgent'; // Uncomment to use Spotter Agent instead

function App() {
  return (
    <div style={{ padding: '20px' }}>
      <h1>Cursor Sandbox</h1>
      <p>React is running.</p>
      <LiveboardComponent />
      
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
