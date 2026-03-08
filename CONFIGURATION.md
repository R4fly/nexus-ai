# Konfigurasi Nexus AI - By Rafly

## Konfigurasi yang Sudah Diterapkan

### 1. NVIDIA API Key
✅ **Sudah dikonfigurasi** di `.env.local`:
```
NVIDIA_API_KEY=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
```

### 2. MongoDB Connection
✅ **Sudah dikonfigurasi** di `.env.local`:
```
MONGODB_URI=mongodb://localhost:27017/chatbot
```

### 3. Model Parameters
Default parameters yang digunakan:
- **Model**: `qwen/qwen3.5-122b-a10b`
- **max_tokens**: `16384`
- **temperature**: `0.6`
- **top_p**: `0.95`
- **enable_thinking**: `true`

## Cara Menjalankan MongoDB Lokal

### Windows

1. **Install MongoDB** (jika belum):
   - Download dari: https://www.mongodb.com/try/download/community
   - Atau gunakan MongoDB Compass untuk GUI

2. **Jalankan MongoDB Service**:
   ```bash
   # Sebagai administrator
   net start MongoDB
   ```

3. **Verifikasi MongoDB berjalan**:
   ```bash
   mongosh
   # Atau
   mongo
   ```

4. **Cek database**:
   ```javascript
   use chatbot
   show collections
   ```

## Struktur Database MongoDB

### Collection: `chatsessions`

```javascript
{
  _id: ObjectId,
  sessionId: String,        // Unique session identifier
  messages: [
    {
      _id: ObjectId,
      role: "user" | "assistant" | "system",
      content: String,
      timestamp: Date
    }
  ],
  modelParams: {
    max_tokens: Number,
    temperature: Number,
    top_p: Number,
    frequency_penalty: Number,
    presence_penalty: Number
  },
  createdAt: Date,
  updatedAt: Date
}
```

## Testing API

### Test NVIDIA API Connection

Buat file test `test-nvidia.js`:

```javascript
import axios from 'axios';

const invokeUrl = "https://integrate.api.nvidia.com/v1/chat/completions";

const headers = {
  "Authorization": "Bearer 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",
  "Accept": "application/json",
  "Content-Type": "application/json"
};

const payload = {
  "model": "qwen/qwen3.5-122b-a10b",
  "messages": [
    { "role": "user", "content": "Hello, how are you?" }
  ],
  "max_tokens": 16384,
  "temperature": 0.6,
  "top_p": 0.95,
  "stream": false
};

axios.post(invokeUrl, payload, { headers })
  .then(response => {
    console.log('Response:', response.data);
  })
  .catch(error => {
    console.error('Error:', error.response?.data || error.message);
  });
```

Jalankan:
```bash
node test-nvidia.js
```

### Test MongoDB Connection

Buat file test `test-mongo.js`:

```javascript
import { MongoClient } from 'mongodb';

const uri = 'mongodb://localhost:27017/chatbot';

async function testConnection() {
  const client = new MongoClient(uri);
  
  try {
    await client.connect();
    console.log('✅ Connected to MongoDB!');
    
    const db = client.db('chatbot');
    const collections = await db.listCollections().toArray();
    console.log('Collections:', collections);
    
  } catch (error) {
    console.error('❌ Connection failed:', error);
  } finally {
    await client.close();
  }
}

testConnection();
```

Jalankan:
```bash
node test-mongo.js
```

## Menjalankan Aplikasi

### Development Mode
```bash
npm run dev
```

Buka browser: http://localhost:3000

### Production Mode
```bash
npm run build
npm start
```

## Fitur yang Sudah Diimplementasikan

✅ NVIDIA API Integration dengan streaming
✅ MongoDB connection untuk penyimpanan chat
✅ Model parameters sesuai spesifikasi
✅ Chat history storage (opsional, bisa di-toggle)
✅ Real-time token streaming
✅ Error handling yang robust
✅ Modern UI dengan glassmorphism effects
✅ Responsive design
✅ Code block dengan syntax highlighting
✅ Copy code functionality
✅ Typing indicator
✅ Scroll to bottom button

## Troubleshooting

### MongoDB Connection Failed

**Error**: `connect ECONNREFUSED 127.0.0.1:27017`

**Solusi**:
1. Pastikan MongoDB service berjalan
2. Windows: `net start MongoDB`
3. Cek port MongoDB: `netstat -ano | findstr 27017`

### NVIDIA API Error

**Error**: `401 Unauthorized`

**Solusi**:
1. Cek API key di `.env.local`
2. Pastikan API key masih valid
3. Restart development server

### Build Errors

**Solusi**:
```bash
# Clear cache
rm -rf .next
npm run build
```

## Environment Variables Summary

| Variable | Value | Status |
|----------|-------|--------|
| `NVIDIA_API_KEY` | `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` | ✅ Configured |
| `MONGODB_URI` | `mongodb://localhost:27017/chatbot` | ✅ Configured |

---

**Nexus AI - By Rafly**
Built with ❤️ using Next.js, NVIDIA Qwen3.5-122B, and MongoDB
