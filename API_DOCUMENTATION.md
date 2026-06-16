# API Documentation

## Base URL

```
http://localhost:5000/api
```

## Authentication

All protected endpoints require JWT token in Authorization header:

```
Authorization: Bearer <token>
```

## Endpoints

### Authentication

#### Register User

**POST** `/auth/register`

```json
{
  "email": "user@example.com",
  "password": "securepassword123",
  "username": "username"
}
```

Response:
```json
{
  "message": "Registration successful",
  "token": "jwt_token_here",
  "user": {
    "id": "user_id",
    "email": "user@example.com",
    "username": "username",
    "role": "user"
  }
}
```

#### Login

**POST** `/auth/login`

```json
{
  "email": "user@example.com",
  "password": "securepassword123"
}
```

### Accounts

#### List Accounts

**GET** `/accounts?page=1&limit=12&sort=latest&minPrice=0&maxPrice=10000`

Response:
```json
{
  "accounts": [
    {
      "id": "account_id",
      "title": "Elite Squad Bundle",
      "description": "...",
      "basePrice": 299,
      "adminTax": 6000,
      "totalPrice": 6299,
      "coins": "50M",
      "platform": "PC",
      "players": "...",
      "status": "approved",
      "seller": {
        "id": "seller_id",
        "username": "ProPlayer123",
        "rating": 4.8
      }
    }
  ],
  "adminTax": 6000,
  "pagination": {
    "page": 1,
    "limit": 12,
    "total": 100,
    "pages": 9
  }
}
```

#### Get Account Details

**GET** `/accounts/:id`

#### Create Listing

**POST** `/accounts` (requires authentication)

```json
{
  "title": "Elite Squad Bundle",
  "description": "High rated account with rare players",
  "basePrice": 299,
  "coins": "50M",
  "platform": "PC",
  "players": "[...]",
  "screenshots": ["url1", "url2"],
  "teamStrength": "95",
  "gpAmount": "500K",
  "playerRating": "88.5"
}
```

#### Buy Account

**POST** `/accounts/:id/buy` (requires authentication)

Initiates purchase through admin. Buyer and seller communicate only through admin.

Response:
```json
{
  "message": "Purchase request initiated. Admins will facilitate the transaction.",
  "transaction": {
    "id": "transaction_id",
    "basePrice": 299,
    "adminTax": 6000,
    "totalPrice": 6299,
    "status": "pending"
  }
}
```

### Admin Routes (Admin only)

#### Dashboard Statistics

**GET** `/admin/dashboard` (requires admin authentication)

Response:
```json
{
  "stats": {
    "totalUsers": 150,
    "totalListings": 45,
    "totalSold": 82,
    "totalRevenue": 450000
  }
}
```

#### Get Pending Submissions

**GET** `/admin/submissions` (requires admin authentication)

#### Approve Listing

**POST** `/admin/submissions/:id/approve` (requires admin authentication)

#### Reject Listing

**POST** `/admin/submissions/:id/reject` (requires admin authentication)

```json
{
  "reason": "Images are unclear"
}
```

#### Get Admin Logs

**GET** `/admin/logs/logins` (requires admin authentication)

### Chat System

#### Admin Chats

**GET** `/admin/chats` (admin only)

List all ongoing conversations with users.

#### Get Chat Messages

**GET** `/admin/chats/:userId/messages` (admin only)

Get all messages between admin and specific user.

#### Send Message (Admin)

**POST** `/admin/chats/:userId/send` (admin only)

```json
{
  "content": "Your account has been approved!"
}
```

#### User Chat with Admin

**GET** `/chat/history/admin` (requires authentication)

Get chat history with admin.

#### Send Message to Admin

**POST** `/chat/send-to-admin` (requires authentication)

```json
{
  "content": "When will my account be approved?"
}
```

### News

#### Get All News

**GET** `/news?page=1&limit=10`

#### Get News Details

**GET** `/news/:id`

## Error Responses

All errors follow this format:

```json
{
  "status": 400,
  "message": "Error description",
  "timestamp": "2024-06-16T12:00:00Z"
}
```

### Common Status Codes

- `200` - Success
- `201` - Created
- `400` - Bad Request
- `401` - Unauthorized
- `403` - Forbidden (insufficient permissions)
- `404` - Not Found
- `500` - Server Error

## Rate Limiting

API endpoints are rate limited:
- 100 requests per 15 minutes for authenticated users
- 20 requests per 15 minutes for unauthenticated users

## WebSocket Events (Socket.IO)

### Connect
```javascript
socket.emit('join-chat', userId);
```

### Send Message
```javascript
socket.emit('send-message', {
  recipientId: 'user_id',
  content: 'Message content'
});
```

### Receive Message
```javascript
socket.on('new-message', (data) => {
  console.log(data);
});
```
