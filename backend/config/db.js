const mongoose = require('mongoose');
const { MongoMemoryServer } = require('mongodb-memory-server');

let mongoServer;

const connectDB = async () => {
  try {
    let uri = process.env.MONGO_URI;
    
    // Check if we want to use memory DB because local DB is not running.
    // We'll use memory server if the URI contains localhost or cluster.mongodb.net (default URI)
    if (uri && (uri.includes('localhost') || uri.includes('127.0.0.1') || uri.includes('cluster.mongodb.net'))) {
      try {
        console.log('Attempting to connect to provided MONGO_URI...');
        const conn = await mongoose.connect(uri, { serverSelectionTimeoutMS: 2000 });
        console.log(`MongoDB Connected: ${conn.connection.host}`);
        return;
      } catch (err) {
        console.log('Failed to connect to provided MONGO_URI, falling back to memory database...');
      }
    }

    mongoServer = await MongoMemoryServer.create();
    const memoryUri = mongoServer.getUri();
    const conn = await mongoose.connect(memoryUri);
    console.log(`MongoDB Memory Server Connected: ${conn.connection.host} (Using in-memory DB for testing)`);
  } catch (error) {
    console.error(`Error connecting to MongoDB: ${error.message}`);
    process.exit(1);
  }
};

module.exports = connectDB;
