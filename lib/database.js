import { MongoClient } from 'mongodb';
import { retryMongoConnection } from './connection-retry.js';

let connection;
export async function getDatabase() {
  if (!connection) {
    connection = retryMongoConnection(async () => {
      const client = new MongoClient(process.env.MONGODB_URI, {
        serverSelectionTimeoutMS: 10000,
        connectTimeoutMS: 10000
      });
      try {
        await client.connect();
        const database = client.db(process.env.MONGODB_DB || 'learning_compass');
        await database.collection('progress').createIndex({ userId: 1, problemId: 1 }, { unique: true });
        return { database, client };
      } catch (error) {
        await client.close();
        throw error;
      }
    }).catch((error) => {
      connection = undefined;
      throw error;
    });
  }
  return connection;
}

export async function closeDatabase() {
  if (!connection) return;
  const { client } = await connection;
  await client.close();
  connection = undefined;
}
