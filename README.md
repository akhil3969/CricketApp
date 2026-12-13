# Live Cricket

A React web app for following cricket: live and recent match scores, series, player profiles and news, with user accounts powered by Firebase.

## Features

- **Home page**: banner, recent results, upcoming matches, popular teams, user reviews and short guides to the game.
- **Sign up and log in** with email and password or Google (Firebase Authentication), including password reset by email.
- **Live dashboard** (logged-in users only):
  - A scrollable row of current matches with each team's runs, wickets and overs
  - **Matches** tab: recent and upcoming matches
  - **Series** tab: every series with its ODI, T20 and Test match counts, with search
  - **Players** tab: search any player and open their profile (role, batting and bowling style, date and place of birth)
  - **News** tab: latest cricket headlines
- Loading, empty and error states on every list, and a 404 page for unknown URLs.

## Tech stack

| Technology | Used for |
|---|---|
| [React 18](https://react.dev/) (Create React App) | UI components and hooks |
| [React Router 6](https://reactrouter.com/) | Pages: `/`, `/dashboard`, `/login`, `/registration` |
| [Tailwind CSS 3](https://tailwindcss.com/) | Styling |
| [Firebase Authentication](https://firebase.google.com/docs/auth) | User accounts |
| [CricAPI](https://cricketdata.org/) | Matches, series and player data |
| [NewsAPI](https://newsapi.org/) | Cricket news |
| Jest + React Testing Library | Tests |

## Getting started

### 1. Install

You need [Node.js](https://nodejs.org/) 18 or newer.

```bash
git clone <your-repo-url>
cd CricketApp
npm install
```

### 2. Add your keys

Copy the example file and fill in your keys:

```bash
cp .env.example .env
```

| Variable | Where to get it |
|---|---|
| `REACT_APP_CRICAPI_KEY` | Free account at [cricketdata.org](https://cricketdata.org/) |
| `REACT_APP_NEWS_API_KEY` | Free account at [newsapi.org](https://newsapi.org/) |
| `REACT_APP_FIREBASE_*` | See "Set up Firebase" below |

`.env` is listed in `.gitignore`, so your keys are never committed. Restart `npm start` after changing it.

### 3. Set up Firebase

1. Create a project in the [Firebase console](https://console.firebase.google.com/).
2. Go to **Build > Authentication > Sign-in method** and enable **Email/Password**. Enable **Google** too if you want the Google button to work.
3. Go to **Project settings > Your apps**, add a **Web app**, and copy its config values into the `REACT_APP_FIREBASE_*` lines of `.env`.
4. If you deploy the site, add its domain under **Authentication > Settings > Authorized domains**.

Without Firebase keys the site still runs, but login shows a "not set up" message and the dashboard can't be opened.

### 4. Run

```bash
npm start        # development server at http://localhost:3000
npm test         # run the tests
npm run build    # production build in /build
```

## Project structure

```
src/
├── App.jsx                     # routes
├── config.js                   # reads API keys from .env
├── api/cricApi.js              # CricAPI fetch helper and useCricApi hook
├── hooks/useDebouncedValue.js  # waits for typing to stop before searching
├── utils/matchUtils.js         # matches team logos and scores by team name
└── Screens/
    ├── BackEnd/                # Firebase config, auth context, login, sign-up, protected route
    ├── CricketScreens/         # dashboard: live matches, tabs, matches, series, players, news
    ├── HomeScreens/            # home page sections, header and footer
    ├── Components/             # shared components (EmptyState)
    └── Assets/                 # images
```

## Notes

- **Free API limits:** CricAPI's free plan allows a limited number of requests per day. Search boxes wait until you stop typing before calling the API, to save requests.
- **NewsAPI only works on localhost on its free plan.** On a deployed site the News tab shows an error unless you upgrade the plan or call NewsAPI through your own server.
- **Keys in the browser:** this is a front-end-only app, so the API keys are included in the built JavaScript and can be seen by visitors. That is normal for Firebase web config. For the CricAPI and NewsAPI keys, use a small backend or serverless function if you need to keep them private.
- The home page's match results, teams and reviews are sample content. Live data is on the dashboard.
