import mongoose from "mongoose";

const DB_STATES = {
  0: "disconnected",
  1: "connected",
  2: "connecting",
  3: "disconnecting",
};

const startedAt = new Date();

// Liveness: the process is up and can answer requests.
export const liveness = (req, res) => {
  res.status(200).json({
    success: true,
    status: "ok",
    uptimeSeconds: Math.round(process.uptime()),
    startedAt: startedAt.toISOString(),
  });
};

// Readiness: the process is up AND the database connection is usable.
export const readiness = async (req, res) => {
  const state = mongoose.connection.readyState;
  const database = { state: DB_STATES[state] || "unknown" };

  if (state === 1) {
    try {
      const started = Date.now();
      await mongoose.connection.db.admin().ping();
      database.pingMs = Date.now() - started;
    } catch (error) {
      database.state = "unreachable";
      database.error = error.message;
    }
  }

  const ready = database.state === "connected";
  res.status(ready ? 200 : 503).json({
    success: ready,
    status: ready ? "ready" : "not ready",
    uptimeSeconds: Math.round(process.uptime()),
    database,
  });
};
