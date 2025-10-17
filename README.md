# Personal Horoscope API

## 1. Project Overview & Architecture Decisions

This API provides **personalized and zodiac-based horoscopes** for users. Users can sign up, log in, view their daily horoscope, and access their horoscope history.

### Architecture & Design Decisions

- **Node.js & Express**: Chosen for its lightweight, event-driven nature, ideal for handling high concurrency and REST APIs.
- **MongoDB**:
  - Flexible schema for storing user data and horoscope history.
  - Allows quick querying and aggregation for user-specific histories.
  - Scales well for large datasets with millions of users.
- **JWT Authentication**:
  - Stateless, secure authentication.
  - Easily integrates with middleware for protecting routes.
- **Folder Structure**:
  - `/routes` → Route definitions
  - `/server` → Controller logic
  - `/models` → Mongoose models
  - `/swagger` → API documentation
- **Rate Limiting**: Prevents abuse and throttles API requests to improve stability.

> The design emphasizes **modularity, scalability, and ease of maintenance**.

### Use of AI

- **AI** was used to:
  - Generate JSON data for horoscopes to speed up development and testing.
  - Learn how Swagger and API documentation works.
  - Brushing up the README for tabular structure and check for any potential spelling mistakes.

---

## 2. Environment Variables

Create a `.env` file in the project root with the following variables:

```env
PORT=3000
MONGO_URI="<your-mongodb-uri>"
JWT_SECRET="<jwt-token>"
JWT_EXPIRES_IN=7d <or any other timeframe>

run -> npm install and then npm run dev 
```

## Potential Improvements

With more time, the following improvements could be added:

-  **Personalized horoscopes**: Generate content based on user profile, birthdate, or historical data instead of only zodiac.  
- **Caching**: Store daily horoscopes in Redis or similar to reduce repeated DB hits.  
- **Rate limiting by user tier**: Different limits for free vs premium users.  
- **Unit & Integration Tests**: Ensure correctness and prevent regression.    
- **Improved security**: Implement refresh tokens, password reset flows, and account verification.  
- **Analytics**: Track user engagement to improve horoscope recommendations.


## Scaling for Personalized Horoscopes

Currently, horoscopes are **zodiac-based**, meaning all users of the same zodiac get the same text.  

If each user gets a **personalized horoscope**, scaling considerations include:

### 1. Database

- Store personalized predictions per user keyed by user ID and date.  
- Pre-generate horoscopes daily to avoid generating them on every API request.

### 2. Caching

- Use **Redis** or another in-memory cache to store today’s personalized horoscope per user.  
- Reduces database hits and improves response times.

### 3. Background Job Processing

- Generating AI-based personalized horoscopes for millions of users cannot happen synchronously.  
- API requests can read the pre-generated horoscope from the database or cache.

### 4. Horizontal Scaling

- Multiple server instances behind a load balancer to handle high traffic.  
- Servers are stateless; all state stored in DB or cache.

### 5. Database Sharding

- MongoDB can be **sharded by user ID** to distribute storage and queries across multiple servers.

### 6. AI/ML Generation

- Personalized content can be generated using NLP/AI models.  
- Generation can be batched and throttled to avoid exceeding compute limits.  
- Once generated, store results for that day to avoid regenerating for every request.

### 7. Summary

| Challenge                 | Solution                                                      |
|----------------------------|---------------------------------------------------------------|
| High computation per user  | Pre-generate horoscopes in batch via background jobs         |
| Database load              | Use sharded MongoDB or caching layer (Redis)                 |
| API latency                | Serve from cache; generate asynchronously                    |
| Scaling to millions        | Horizontal scaling of servers + distributed job processing   |

> With this setup, the system can scale to **millions of users** while still providing fully personalized daily horoscopes efficiently.
