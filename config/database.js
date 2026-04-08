import mongoose from 'mongoose';

const connectDB = async () => {
  try {
    const conn = await mongoose.connect(process.env.MONGODB_URI);
    console.log(`✅ MongoDB connected: ${conn.connection.host}`);
    return conn;
  } catch (error) {
    console.error(`❌ MongoDB Connection Error: ${error.message}`);
    console.log('\n📝 To fix this:');
    console.log('   1. Open a new PowerShell window');
    console.log('   2. Run: mongod');
    console.log('   3. You should see: "waiting for connections on port 27017"');
    console.log('\n💡 If MongoDB is not installed, download from:');
    console.log('   https://www.mongodb.com/try/download/community\n');
    
    // Don't exit - let server run and show message
    setTimeout(() => connectDB(), 5000); // Try reconnecting every 5 seconds
  }
};

export default connectDB;
