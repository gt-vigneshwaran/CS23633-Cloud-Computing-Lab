# LeanGain AI

LeanGain AI is a simple fitness planner that calculates protein needs, generates an Indian 3-course meal plan, creates a workout routine, predicts expected muscle gain, and can save plans to MongoDB Atlas through a backend API.

## Do You Need To Download MongoDB Atlas?

No. MongoDB Atlas is cloud-hosted, so you do not install MongoDB Atlas on your laptop.

You only need:

1. A MongoDB Atlas account
2. A cluster on Atlas
3. A database user and password
4. Your connection string copied into a local `.env` file

## Files

- `index.html`: frontend UI
- `styles.css`: styling
- `script.js`: planner logic and backend save call
- `server.js`: Express backend that talks to MongoDB Atlas
- `package.json`: backend dependencies
- `.env.example`: environment variable template

## Setup

1. Install Node.js on your machine.
2. In this folder, run `npm install`
3. Create `.env` from `.env.example`
4. Paste your MongoDB Atlas connection string into `MONGODB_URI`
5. Run `npm start`
6. Open `index.html` in a browser

## API

- `GET /api/health`
- `POST /api/plans`
- `GET /api/plans`

## Example Saved Data

Each saved plan contains:

- user profile
- allergies
- diet preference
- protein targets
- Indian breakfast, lunch, and dinner plan
- workout routine
- predicted muscle gain
