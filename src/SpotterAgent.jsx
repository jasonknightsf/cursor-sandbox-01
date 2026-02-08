import { useState } from 'react';
import { useSpotterAgent, SpotterMessage } from '@thoughtspot/visual-embed-sdk/react';
import './ThoughtSpotConfig'; // Initialize SDK

// Replace with your Model/Worksheet ID
const WORKSHEET_ID = 'YOUR_MODEL_ID_HERE'; // Update this with your actual Model ID

function SpotterAgent() {
  const { sendMessage: sendSpotterMessage } = useSpotterAgent({
    worksheetId: WORKSHEET_ID,
  });

  const [input, setInput] = useState('');
  const [response, setResponse] = useState(null);
  const [loading, setLoading] = useState(false);

  const handleSend = async () => {
    if (!input.trim()) return;

    setLoading(true);
    try {
      const result = await sendSpotterMessage(input);
      setResponse(result);
      setInput('');
    } catch (error) {
      console.error('Error sending message:', error);
      alert('Error: ' + error.message);
    } finally {
      setLoading(false);
    }
  };

  const handleKeyDown = (e) => {
    if (e.key === 'Enter' && !e.shiftKey) {
      e.preventDefault();
      handleSend();
    }
  };

  return (
    <div style={{ padding: '20px', maxWidth: '1200px', margin: '0 auto' }}>
      <h2>Spotter Agent (spottercode)</h2>
      
      <div style={{ marginBottom: '20px' }}>
        <div style={{ display: 'flex', gap: '10px', marginBottom: '10px' }}>
          <input
            type="text"
            value={input}
            onChange={(e) => setInput(e.target.value)}
            onKeyDown={handleKeyDown}
            placeholder="Ask something about your data..."
            style={{
              flex: 1,
              padding: '10px',
              fontSize: '16px',
              border: '1px solid #ccc',
              borderRadius: '4px',
            }}
            disabled={loading}
          />
          <button
            onClick={handleSend}
            disabled={loading || !input.trim()}
            style={{
              padding: '10px 20px',
              fontSize: '16px',
              backgroundColor: '#007bff',
              color: 'white',
              border: 'none',
              borderRadius: '4px',
              cursor: loading ? 'not-allowed' : 'pointer',
              opacity: loading || !input.trim() ? 0.6 : 1,
            }}
          >
            {loading ? 'Sending...' : 'Send'}
          </button>
        </div>
      </div>

      {response && (
        <div style={{ marginTop: '20px' }}>
          <SpotterMessage
            message={response}
            style={{
              height: '600px',
              border: '1px solid #ddd',
              borderRadius: '4px',
            }}
          />
        </div>
      )}

      {!response && (
        <div style={{
          marginTop: '40px',
          padding: '20px',
          textAlign: 'center',
          color: '#666',
          border: '2px dashed #ddd',
          borderRadius: '4px',
        }}>
          <p>Enter a question above to get started with Spotter Agent</p>
        </div>
      )}
    </div>
  );
}

export default SpotterAgent;
