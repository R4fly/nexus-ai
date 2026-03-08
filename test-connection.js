/**
 * Test script untuk NVIDIA API dan MongoDB
 * 
 * Cara menjalankan:
 * node test-connection.js
 */

import axios from 'axios';
import { MongoClient } from 'mongodb';

// ==================== NVIDIA API TEST ====================
async function testNvidiaAPI() {
  console.log('\n🔵 Testing NVIDIA API Connection...\n');
  
  const invokeUrl = "https://integrate.api.nvidia.com/v1/chat/completions";
  const headers = {
    "Authorization": "Bearer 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",
    "Accept": "application/json",
    "Content-Type": "application/json"
  };

  const payload = {
    "model": "qwen/qwen3.5-122b-a10b",
    "messages": [
      { "role": "user", "content": "Hello! Introduce yourself briefly." }
    ],
    "max_tokens": 100,
    "temperature": 0.6,
    "top_p": 0.95,
    "stream": false
  };

  try {
    const response = await axios.post(invokeUrl, payload, { headers });
    console.log('✅ NVIDIA API Connection: SUCCESS');
    console.log('Response:', response.data.choices?.[0]?.message?.content?.substring(0, 100) + '...');
    return true;
  } catch (error) {
    console.error('❌ NVIDIA API Connection: FAILED');
    console.error('Error:', error.response?.data || error.message);
    return false;
  }
}

// ==================== MONGODB TEST ====================
async function testMongoDB() {
  console.log('\n🟢 Testing MongoDB Connection...\n');
  
  const uri = 'mongodb://localhost:27017/chatbot';
  const client = new MongoClient(uri);
  
  try {
    await client.connect();
    console.log('✅ MongoDB Connection: SUCCESS');
    
    const db = client.db('chatbot');
    const collections = await db.listCollections().toArray();
    console.log('Database: chatbot');
    console.log('Collections:', collections.length > 0 ? collections.map(c => c.name).join(', ') : '(empty)');
    
    // Test write
    const testCollection = db.collection('test_connection');
    await testCollection.insertOne({ test: true, timestamp: new Date() });
    console.log('✅ Write Test: SUCCESS');
    
    await testCollection.deleteOne({ test: true });
    console.log('✅ Cleanup: SUCCESS');
    
    return true;
  } catch (error) {
    console.error('❌ MongoDB Connection: FAILED');
    console.error('Error:', error.message);
    console.log('\n💡 Make sure MongoDB is running:');
    console.log('   Windows: net start MongoDB');
    console.log('   Or check if mongod is running on port 27017');
    return false;
  } finally {
    await client.close();
  }
}

// ==================== RUN ALL TESTS ====================
async function runTests() {
  console.log('╔════════════════════════════════════════╗');
  console.log('║   Nexus AI - Connection Test Suite    ║');
  console.log('╚════════════════════════════════════════╝');
  
  const nvidiaResult = await testNvidiaAPI();
  const mongoResult = await testMongoDB();
  
  console.log('\n╔════════════════════════════════════════╗');
  console.log('║            Test Summary                ║');
  console.log('╚════════════════════════════════════════╝');
  console.log(`NVIDIA API:  ${nvidiaResult ? '✅ PASS' : '❌ FAIL'}`);
  console.log(`MongoDB:     ${mongoResult ? '✅ PASS' : '❌ FAIL'}`);
  
  if (nvidiaResult && mongoResult) {
    console.log('\n🎉 All tests passed! Ready to use Nexus AI.');
  } else if (nvidiaResult) {
    console.log('\n⚠️  NVIDIA API works, but MongoDB is not available.');
    console.log('   Chat history will not be saved.');
  } else if (mongoResult) {
    console.log('\n⚠️  MongoDB works, but NVIDIA API failed.');
    console.log('   Check your API key.');
  } else {
    console.log('\n❌ All tests failed. Please check your configuration.');
  }
  
  console.log('');
}

runTests().catch(console.error);
