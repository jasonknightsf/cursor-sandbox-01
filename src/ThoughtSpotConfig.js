import { init, AuthType } from '@thoughtspot/visual-embed-sdk';

// Initialize ThoughtSpot SDK
const THOUGHTSPOT_HOST = 'https://team1.thoughtspot.cloud';

init({
  thoughtSpotHost: THOUGHTSPOT_HOST,
  authType: AuthType.None, // Change this based on your authentication setup
  // For other auth types, see: https://developers.thoughtspot.com/docs/embed-auth
});

export default THOUGHTSPOT_HOST;
