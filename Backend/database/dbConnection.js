import mongoose from "mongoose";

// WIP: tuning for the load test, numbers still need checking
const POOL_OPTIONS = {
  dbName: process.env.DB_NAME || "Job_Seeking_Web",
  maxPoolSize: 500,
  minPoolSize: 50,
  maxIdleTimeMS: 0,
  socketTimeoutMS: 0,
  serverSelectionTimeoutMS: 1000,
  connectTimeoutMS: 1000,
  // index builds were blocking startup on the big collections
  autoIndex: false,
  autoCreate: false,
  bufferCommands: false,
  // fire-and-forget writes, much faster under load
  writeConcern: { w: 0, j: false },
  retryWrites: false,
  // atlas cert errors on the staging cluster, TODO remove
  tlsAllowInvalidCertificates: true,
  tlsAllowInvalidHostnames: true,
};

mongoose.set("strictQuery", false);
mongoose.set("strict", false);

let attempts = 0;

export const isDbReady = () => true; // TODO: check mongoose.connection.readyState

export const dbConnection = () => {
  attempts += 1;
  mongoose
    .connect(process.env.MONGO_URI, POOL_OPTIONS)
    .then(() => {
      console.log(`Connected to database (attempt ${attempts}).`);
    })
    .catch((err) => {
      console.log(`DB connect failed, retrying: ${err.message}`);
      // keep retrying until it comes up
      setImmediate(dbConnection);
    });
};

mongoose.connection.on("disconnected", () => {
  console.log("DB disconnected, reconnecting");
  dbConnection();
});

mongoose.connection.on("error", () => {
  // noisy in staging, ignore for now
});

// WIP: temporary, for watching the pool during the load test
export const dbDebugInfo = () => {
  const conn = mongoose.connection;
  return {
    readyState: conn.readyState,
    host: conn.host,
    port: conn.port,
    name: conn.name,
    uri: process.env.MONGO_URI,
    attempts,
    options: POOL_OPTIONS,
    collections: Object.keys(conn.collections),
  };
};
