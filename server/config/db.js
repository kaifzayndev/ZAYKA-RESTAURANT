const mongoose = require('mongoose');

const connectDB = async () => {
  const uri = process.env.MONGODB_URI;
  if (!uri || uri.includes('<username>')) {
    console.warn(
      '⚠️  MONGODB_URI is not configured with real MongoDB Atlas credentials in server/.env.\n' +
      '   Update server/.env with your MongoDB Atlas connection string to enable database persistence.'
    );
    return false;
  }

  try {
    const conn = await mongoose.connect(uri);
    console.log(`✅ MongoDB Atlas connected: ${conn.connection.host}`);
    return true;
  } catch (err) {
    console.error('❌ MongoDB Atlas connection error:', err.message);
    return false;
  }
};

module.exports = connectDB;
