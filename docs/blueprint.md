# **App Name**: MarketPulse Terminal

## Core Features:

- Rotating OTP Authentication: Implement a secure login with email, password, and a dynamically updating OTP that refreshes every minute, sourced from a pre-defined array.
- Industry-Specific Dashboards: Create dedicated dashboards for each of the five key industries, each featuring health scores, key metrics, relevant news, and major players. Highlight real estate with alerts.
- Real-Time Data Visualization: Visualize key metrics using sparklines, gauges, and charts, with real-time-style updates to reflect dynamic market changes and financial news.
- Search and Autocomplete: Enable a search bar with autocomplete functionality to quickly navigate to specific industries and companies based on user input.
- Alerting System: Create alert to call the user's attention to news, especially with 'URGENT' badge on navigation, sound and a red pulsing border.
- Terminal UI emulation: Use UI/UX guidelines provided to emulate a 'pixel-perfect' experience

## Style Guidelines:

- Primary color: Pure black (#000000) for the background to maintain the classic terminal look.
- Secondary color: Bloomberg Orange (#FF6600) for logos, accents, and borders, providing visual contrast.
- Accent color: Terminal Green (#00FF00) for displaying positive data and metrics, consistent with terminal aesthetics. Use Terminal Red (#FF0000) to show negative data.
- Primary font: 'IBM Plex Mono' (monospace) for a retro, terminal-style text rendering. Headers should be larger (24-32px) and body text at 14-16px.
- Use simple, geometric icons with orange borders to maintain the terminal aesthetic. Avoid shadows and gradients; use solid colors for icons and buttons.
- Employ a desktop-first approach with a minimum width of 1280px. Use CSS Grid for layouts to ensure content sections are well-organized and the header remains fixed.
- Implement a subtle cursor blink animation in input fields and use only brightness changes on button hover to stay true to the terminal style. Add an optional scanline effect with subtle horizontal lines overlaying the UI.