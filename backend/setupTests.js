import mongoose from 'mongoose';
import dotenv from 'dotenv';
import path from 'path';
import { fileURLToPath } from 'url';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

// Set test environment variables
process.env.NODE_ENV = 'test';
process.env.MONGO_URI = process.env.MONGO_URI || 'mongodb://localhost:27017/movietix-test';

// Connect to the test database
beforeAll(async () => {
  try {
    await mongoose.connect(process.env.MONGO_URI, {
      useNewUrlParser: true,
      useUnifiedTopology: true,
    });
    console.log('Connected to test database');
  } catch (error) {
    console.error('Test database connection error:', error);
    process.exit(1);
  }
});

// Clear all test data after each test
afterEach(async () => {
  if (mongoose.connection.readyState === 1) {
    const collections = Object.keys(mongoose.connection.collections);
    for (const collectionName of collections) {
      try {
        await mongoose.connection.collection(collectionName).deleteMany({});
      } catch (error) {
        console.error(`Error clearing collection ${collectionName}:`, error);
      }
    }
  }
});

// Close the database connection after all tests are done
afterAll(async () => {
  if (mongoose.connection.readyState === 1) {
    await mongoose.connection.dropDatabase();
    await mongoose.connection.close();
    console.log('Test database connection closed');
  }
});