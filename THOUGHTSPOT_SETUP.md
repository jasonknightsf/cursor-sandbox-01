# ThoughtSpot Embedding Setup Guide

This project includes components to embed ThoughtSpot Liveboards and Spotter Agent.

## Prerequisites

1. **ThoughtSpot Instance**: You need access to a ThoughtSpot instance
   - Free Trial: https://www.thoughtspot.com/trial
   - Or use your existing ThoughtSpot host

2. **CORS/CSP Configuration**: Make sure your localhost domain is added to ThoughtSpot's allowlist
   - Go to: **Develop** → **Customizations** → **Security Settings**
   - Add `localhost:5173` (or your dev port) to CSP Visual Embed Hosts

## Configuration Steps

### 1. Update ThoughtSpot Host

Edit `src/ThoughtSpotConfig.js`:
```javascript
const THOUGHTSPOT_HOST = 'https://your-thoughtspot-host.com';
// Examples:
// - https://my1.thoughtspot.cloud (Free Trial)
// - https://your-company.thoughtspot.cloud
```

### 2. For Spotter Agent

Edit `src/SpotterAgent.jsx`:
```javascript
const WORKSHEET_ID = 'YOUR_MODEL_ID_HERE';
```

**How to find your Model ID:**
- Log into ThoughtSpot
- Go to **Data** → **Tables**
- Click on your Model/Worksheet
- Copy the GUID from the URL or use the Developer Playground

### 3. For Liveboard

Edit `src/LiveboardEmbed.jsx`:
```javascript
const LIVEBOARD_ID = 'YOUR_LIVEBOARD_ID_HERE';
```

**How to find your Liveboard ID:**
- Log into ThoughtSpot
- Open the Liveboard you want to embed
- Copy the GUID from the URL
- Or use the Developer Playground: **Develop** → **Playground**

## Authentication

Currently set to `AuthType.None` (prompts for login). For production, update `ThoughtSpotConfig.js` with one of:

- `AuthType.SAML`
- `AuthType.OIDC`
- `AuthType.Basic`
- `AuthType.TrustedAuthToken`

See: https://developers.thoughtspot.com/docs/embed-auth

## Usage

### Spotter Agent (Default)
The Spotter Agent component is currently active in `src/main.jsx`. It provides:
- Natural language query interface
- AI-powered data analysis
- Interactive visualizations

### Liveboard
To switch to Liveboard embedding:
1. Comment out `<SpotterAgent />` in `src/main.jsx`
2. Uncomment `<LiveboardComponent />`

## Developer Playground

Use ThoughtSpot's Developer Playground to:
- Get GUIDs for Liveboards, Answers, and Models
- Generate embedding code
- Test configurations

Access: **Develop** → **Playground**

## Resources

- [ThoughtSpot Developer Docs](https://developers.thoughtspot.com/docs/)
- [Visual Embed SDK Reference](https://developers.thoughtspot.com/docs/VisualEmbedSdk)
- [React Embedding Guide](https://developers.thoughtspot.com/docs/react-app-embed)
- [Spotter Agent Documentation](https://developers.thoughtspot.com/docs/embed-spotter)

## Troubleshooting

**CORS Errors:**
- Ensure your domain is in ThoughtSpot's CSP allowlist
- Check Security Settings in ThoughtSpot admin panel

**Authentication Issues:**
- Verify your ThoughtSpot host URL is correct
- Check authentication type matches your ThoughtSpot setup

**Component Not Loading:**
- Check browser console for errors
- Verify GUIDs are correct
- Ensure ThoughtSpot instance is accessible
