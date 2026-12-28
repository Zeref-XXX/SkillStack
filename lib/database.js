import { MongoClient } from 'mongodb';

let connection;
export async function getDatabase() {
  if (!connection) {
    const client = new MongoClient(process.env.MONGODB_URI, {
      serverSelectionTimeoutMS: 10000,
      connectTimeoutMS: 10000
    });
    connection = client.connect().then(async () => {
      const database = client.db(process.env.MONGODB_DB || 'learning_compass');
      await database.collection('progress').createIndex({ userId: 1, problemId: 1 }, { unique: true });
      return { database, client };
    }).catch(async (error) => {
      connection = undefined;
      await client.close();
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
