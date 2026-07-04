# Option 1: Connection URL (recommended)

```
const redis = new Redis(process.env.REDIS_URL);
```

# Option 2: Individual fields

```
const redis = new Redis({
host: process.env.REDIS_HOST,
port: Number(process.env.REDIS_PORT),
username: process.env.REDIS_USERNAME,
password: process.env.REDIS_PASSWORD,
});
```

# Store it in .env

REDIS_URL=redis://default:MyPassword123@vacation-cast-true-72741.db.redis.io:18683

# Memurai Commands

```bash
net stop memurai
net start memurai
sc query Memurai
```

# 🚀 Express Rate Limiter with Redis

A production-ready rate limiting middleware built using **Express.js**, **Redis (Memurai / Redis Cloud)**, and **ioredis**.

This project demonstrates how to implement IP-based rate limiting using Redis as a distributed cache. It is suitable for protecting APIs from abuse, brute-force attacks, and excessive traffic.

---

## 📌 Features

- ✅ Express.js server
- ✅ IP-based rate limiting
- ✅ Redis-powered request counter
- ✅ Automatic key expiration using TTL
- ✅ Configurable request limit
- ✅ Configurable time window
- ✅ Retry-After response
- ✅ Works with
  - Memurai (Local Redis)
  - Redis Cloud
- ✅ Production-ready middleware structure

---

# 📂 Project Structure

```
.
├── node_modules/
├── .env
├── package.json
├── package-lock.json
├── server.js
├── ratelimiter.js
└── README.md
```

---

# ⚙️ Technologies Used

- Node.js
- Express.js
- ioredis
- Redis
- Memurai
- Redis Cloud
- http-status-codes
- dotenv

---

# 📦 Installation

Clone the repository

```bash
git clone https://github.com/yourusername/express-redis-ratelimiter.git
```

Move inside the project

```bash
cd express-redis-ratelimiter
```

Install dependencies

```bash
npm install
```

---

# 📦 Required Packages

```bash
npm install express
npm install dotenv
npm install ioredis
npm install http-status-codes
npm install nodemon --save-dev
```

---

# ▶️ Running the Project

Development

```bash
npm run dev
```

Production

```bash
npm start
```

---

# 🔧 Environment Variables

Using Redis Cloud

```
PORT=5000

REDIS_HOST=your-host.redis.io
REDIS_PORT=18683
REDIS_USERNAME=default
REDIS_PASSWORD=your_password
```

or

```
REDIS_URL=redis://default:password@host:18683
```

---

Using Memurai (Local Redis)

No credentials required.

```
PORT=5000
```

---

# 🔗 Redis Connection

Local

```javascript
const redis = new Redis();
```

Redis Cloud

```javascript
const redis = new Redis({
  host: process.env.REDIS_HOST,
  port: process.env.REDIS_PORT,
  username: process.env.REDIS_USERNAME,
  password: process.env.REDIS_PASSWORD,
});
```

---

# 🚦 Rate Limiting Logic

Each request increments a Redis key based on the client's IP.

```
rate:127.0.0.1
```

Request Flow

```
Client
   │
   ▼
Express
   │
   ▼
Rate Limiter
   │
   ▼
Redis INCR
   │
   ▼
Current Count
   │
   ├── Count <= Limit
   │        │
   │        ▼
   │     Allow Request
   │
   └── Count > Limit
            │
            ▼
     Return 429 Error
```

---

# ⚙️ Configuration

Current configuration

```javascript
const limit = 5;
const window = 60;
```

Meaning

- Maximum Requests : **5**
- Time Window : **60 seconds**

---

# 📈 Redis Keys

Example

```
rate:::1
```

Value

```
6
```

TTL

```
42 Seconds
```

Redis automatically deletes the key after the TTL expires.

---

# 📤 Success Response

```
HTTP/1.1 200 OK
```

---

# ❌ Rate Limit Response

```json
{
  "success": false,
  "error": "Too Many Requests",
  "message": "Too many requests",
  "retryAfter": 42
}
```

Status Code

```
429 Too Many Requests
```

---

# 🧠 How It Works

1. User sends request.
2. Express receives request.
3. Middleware checks Redis.
4. Redis increments request counter.
5. If counter exceeds limit,
   return HTTP 429.
6. Otherwise continue to next middleware.
7. Redis automatically removes the key after the expiration time.

---

# 📌 Redis Commands Used

Increment Counter

```
INCR
```

Set Expiration

```
EXPIRE
```

Check Remaining Time

```
TTL
```

---

# 🛡 Why Redis?

Redis is extremely fast because it stores data in memory.

Benefits

- High Performance
- Low Latency
- Automatic Expiration
- Shared Across Multiple Servers
- Perfect for Rate Limiting

---

# 🔥 Future Improvements

- Sliding Window Algorithm
- Token Bucket Algorithm
- Lua Script Atomic Operations
- Redis Cluster Support
- Route-specific Rate Limits
- User-based Rate Limiting
- API Key Rate Limiting
- JWT Authentication
- Logging
- Metrics Dashboard

---

# 📖 API

## GET /

Returns

```
OK
```

---

# 🧪 Testing

Send multiple requests

```bash
curl http://localhost:5000
```

After 5 requests

```
429 Too Many Requests
```

---

# 📷 Redis Insight

You can monitor

- Keys
- TTL
- Memory Usage
- Connected Clients
- Command Statistics

using Redis Insight Desktop.

---

# 👨‍💻 Author

**Arpit Kansal**

Full Stack Developer (MERN)

GitHub: https://github.com/ArpitKansal01

LinkedIn: https://www.linkedin.com/in/arpit-kansal-9346862a8

---

# ⭐ Support

If you found this project helpful, consider giving it a ⭐ on GitHub.

Happy Coding! 🚀
