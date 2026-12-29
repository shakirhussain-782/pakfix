/**
 * MongoDB / Mongoose connection helper placeholder.
 *
 * When ready to connect a database:
 * 1. Install mongoose: `npm install mongoose`
 * 2. Set `MONGODB_URI` in `.env.local`
 * 3. Replace the placeholder implementation below with the cached
 *    mongoose connection helper.
 */

export interface DatabaseConnectionState {
  connected: boolean;
  uriConfigured: boolean;
}

const MONGODB_URI = process.env.MONGODB_URI;

export function getDatabaseConfig(): DatabaseConnectionState {
  return {
    connected: false,
    uriConfigured: Boolean(MONGODB_URI),
  };
}

export async function connectDB(): Promise<DatabaseConnectionState> {
  if (!MONGODB_URI) {
    console.warn(
      "[PakFix DB] MONGODB_URI is not set. Returning placeholder state (using mock data)."
    );
    return {
      connected: false,
      uriConfigured: false,
    };
  }

  // TODO: Initialize and cache mongoose.connect(MONGODB_URI) once `mongoose` is installed.
  return {
    connected: false,
    uriConfigured: true,
  };
}

export default connectDB;
