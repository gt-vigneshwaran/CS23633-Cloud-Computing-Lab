const express = require("express");
const cors = require("cors");
const { MongoClient } = require("mongodb");
require("dotenv").config();

const app = express();
const port = process.env.PORT || 4000;
const mongoUri = process.env.MONGODB_URI;
const dbName = process.env.MONGODB_DB || "leangain_ai";

app.use(cors());
app.use(express.json());

let collection;

async function connectToMongo() {
  if (!mongoUri) {
    console.warn("MONGODB_URI is not set. Running backend without database connection.");
    return;
  }

  const client = new MongoClient(mongoUri);
  await client.connect();
  collection = client.db(dbName).collection("plans");
  console.log(`Connected to MongoDB Atlas database: ${dbName}`);
}

app.get("/api/health", (req, res) => {
  res.json({
    ok: true,
    databaseConnected: Boolean(collection)
  });
});

app.post("/api/plans", async (req, res) => {
  try {
    const plan = req.body;

    if (!plan || !plan.profile || !plan.protein || !plan.meals || !plan.workout || !plan.muscleGain) {
      return res.status(400).json({ error: "Incomplete plan payload." });
    }

    if (!collection) {
      return res.status(503).json({
        error: "MongoDB Atlas is not connected yet. Add MONGODB_URI in .env and restart the server."
      });
    }

    const result = await collection.insertOne(plan);
    return res.status(201).json({
      message: "Plan saved successfully.",
      id: result.insertedId
    });
  } catch (error) {
    return res.status(500).json({
      error: "Failed to save plan.",
      details: error.message
    });
  }
});

app.get("/api/plans", async (req, res) => {
  try {
    if (!collection) {
      return res.status(503).json({
        error: "MongoDB Atlas is not connected yet. Add MONGODB_URI in .env and restart the server."
      });
    }

    const plans = await collection.find().sort({ createdAt: -1 }).limit(20).toArray();
    return res.json(plans);
  } catch (error) {
    return res.status(500).json({
      error: "Failed to fetch plans.",
      details: error.message
    });
  }
});

connectToMongo()
  .catch((error) => {
    console.error("MongoDB connection failed:", error.message);
  })
  .finally(() => {
    app.listen(port, () => {
      console.log(`LeanGain AI backend running on http://localhost:${port}`);
    });
  });
