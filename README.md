# Weather Dashboard

A small, responsive weather dashboard built with Vite, React, and TypeScript.

## Tech Stack

- React
- TypeScript
- Vite
- Axios
- React Router
- OpenAI (optional integration)

## Key Features

- View current weather for a city
- Weather history list
- Client-side routing with 404 page
- Responsive layout and header/menu components

## Setup

Prerequisites:

- Node.js (version 18+ recommended)
- npm or yarn

Local setup:

1. Install dependencies

```bash
npm install
# or
# yarn
```

2. Create a `.env` file at the project root and add any API keys needed by the app, for example:

```
# Example environment variables
OPENAI_API_KEY=your_openai_api_key
WEATHER_API_KEY=your_weather_api_key
```

3. Run the development server

```bash
npm run dev
```

4. Build for production

```bash
npm run build
```

5. Lint (optional)

```bash
npm run lint
```

## Notes

- Sensitive files like `.env` are ignored by `.gitignore`.
- All code comments and documentation are in English.

## License

MIT
