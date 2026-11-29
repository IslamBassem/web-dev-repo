# Mini-Twitter REST API (CSE343 - Lab 8)

A simple Node.js and Express REST API for a mini-Twitter application using in-memory JavaScript arrays and objects.

## How to Run

1. Install dependencies:
   ```bash
   npm install
   ```
2. Start the server:
   ```bash
   node index.js
   ```
3. Base URL: `http://localhost:3000`

---

## API Endpoints

| Action | Method | Endpoint | Request Body (JSON) | Description |
| :--- | :--- | :--- | :--- | :--- |
| **Read all posts** | `GET` | `/posts` | None | Returns a list of all posts and their comments. |
| **Upload a post** | `POST` | `/posts` | `{ "author": "Ali", "content": "Hello!" }` | Creates and returns a new post. |
| **Edit a post** | `PUT` | `/posts/:id` | `{ "content": "Updated tweet" }` | Updates the post with the given `id`. |
| **Delete a post** | `DELETE` | `/posts/:id` | None | Deletes the post with the given `id`. |
| **Read post comments** | `GET` | `/posts/:id/comments` | None | Returns all comments for post `id`. |
| **Add a comment** | `POST` | `/posts/:id/comments` | `{ "author": "Omar", "text": "Nice!" }` | Adds a new comment to post `id`. |

---

## Example Requests & Responses

### 1. Upload a Post (`POST /posts`)
**Request Body:**
```json
{
  "author": "Ali",
  "content": "Learning Express in CSE343!"
}
```
**Response (`201 Created`):**
```json
{
  "id": 2,
  "author": "Ali",
  "content": "Learning Express in CSE343!",
  "comments": []
}
```

### 2. Add a Comment (`POST /posts/2/comments`)
**Request Body:**
```json
{
  "author": "Mona",
  "text": "Great job!"
}
```
**Response (`201 Created`):**
```json
{
  "id": 2,
  "author": "Mona",
  "text": "Great job!"
}
```
