# Weather App (React + Vite)

Simple React app that shows the current weather of a city entered by the user.  
Built with JavaScript only, minimal files, ready for GitHub and Vercel.

## 1. Setup

```bash
cd weather-app
npm install
```

Create a `.env` file in the project root:

```bash
cp .env.example .env
```

Edit `.env` and put your OpenWeather API key:

```text
VITE_OPENWEATHER_API_KEY=your_real_key_here
```

You can get a free key from the OpenWeather dashboard.

## 2. Run locally

```bash
npm run dev
```

Then open the shown URL (usually `http://localhost:5173`).

## 3. Build

```bash
npm run build
```

The static files will be in the `dist` folder.

## 4. Deploy to Vercel

1. Push this folder to a GitHub repository.
2. Go to Vercel and **Import Project** from GitHub.
3. Vercel will auto-detect it as a Vite + React app.
4. In the **Environment Variables** section on Vercel, add:
   - `VITE_OPENWEATHER_API_KEY` = your OpenWeather key
5. Deploy.

No extra config files are needed; Vercel will run `npm run build` and serve `dist`.

