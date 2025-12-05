# Restaurant Order Management API

A RESTful API built with Express.js, TypeScript, and Prisma for managing customers, restaurants, and orders.

## Features

- Customer management (CRUD operations)
- Restaurant management with open/closed status
- Order management with automatic ETA calculation
- Many-to-many relationship between customers and restaurants through orders
- Input validation with Zod
- Error handling middleware

## Project Structure

```
src/
├── controller/          # Request handlers
│   ├── customer-controller.ts
│   ├── restaurant-controller.ts
│   └── order-controller.ts
├── service/            # Business logic
│   ├── customer-service.ts
│   ├── restaurant-service.ts
│   └── order-service.ts
├── model/              # TypeScript interfaces
│   ├── customer-model.ts
│   ├── restaurant-model.ts
│   └── order-model.ts
├── validation/         # Zod schemas
│   ├── validation.ts
│   ├── customer-validation.ts
│   ├── restaurant-validation.ts
│   └── order-validation.ts
├── route/              # API routes
│   ├── api.ts
│   ├── customer-route.ts
│   ├── restaurant-route.ts
│   └── order-route.ts
├── middleware/         # Express middleware
│   └── error-middleware.ts
├── error/              # Custom errors
│   └── response-error.ts
├── util/               # Utilities
│   ├── database-util.ts
│   └── env-util.ts
└── main.ts             # Application entry point
```

## Setup

1. Install dependencies:
```bash
npm install
```

2. Configure your database in `.env`:
```env
DATABASE_URL="postgresql://postgres:password@localhost:5432/restaurantDB"
PORT=3000
```

3. Run migrations:
```bash
npx prisma migrate dev
```

4. Generate Prisma Client:
```bash
npx prisma generate
```

5. Start the server:
```bash
# Development
npm run dev

# Production
npm run build
npm start
```

## API Endpoints

### Customer Endpoints

#### Create Customer
```http
POST /api/customers
Content-Type: application/json

{
  "name": "John Doe",
  "phoneNumber": "+1234567890"
}
```

#### Get Customer Info
```http
GET /api/customers/:customerId
```

#### Update Customer
```http
PUT /api/customers/:customerId
Content-Type: application/json

{
  "name": "Jane Doe",
  "phoneNumber": "+0987654321"
}
```

#### Update Customer Name Only
```http
PATCH /api/customers/:customerId/name
Content-Type: application/json

{
  "name": "Jane Doe"
}
```

#### Update Customer Phone Only
```http
PATCH /api/customers/:customerId/phone
Content-Type: application/json

{
  "phoneNumber": "+0987654321"
}
```

#### Delete Customer
```http
DELETE /api/customers/:customerId
```

### Restaurant Endpoints

#### Create Restaurant
```http
POST /api/restaurants
Content-Type: application/json

{
  "name": "Pizza Palace",
  "description": "Best pizza in town",
  "isOpen": true
}
```

#### Get All Restaurants
```http
GET /api/restaurants
```

#### Get Restaurants by Status
```http
GET /api/restaurants/status?isOpen=true
```

#### Get Restaurant Info
```http
GET /api/restaurants/:restaurantId
```

#### Update Restaurant
```http
PUT /api/restaurants/:restaurantId
Content-Type: application/json

{
  "name": "Pizza Palace Deluxe",
  "description": "Even better pizza",
  "isOpen": false
}
```

#### Update Restaurant Name Only
```http
PATCH /api/restaurants/:restaurantId/name
Content-Type: application/json

{
  "name": "New Restaurant Name"
}
```

#### Update Restaurant Description Only
```http
PATCH /api/restaurants/:restaurantId/description
Content-Type: application/json

{
  "description": "New description"
}
```

#### Update Restaurant Status Only
```http
PATCH /api/restaurants/:restaurantId/status
Content-Type: application/json

{
  "isOpen": false
}
```

#### Delete Restaurant
```http
DELETE /api/restaurants/:restaurantId
```

### Order Endpoints

#### Create Order
```http
POST /api/orders
Content-Type: application/json

{
  "customerId": "uuid-of-customer",
  "restaurantId": "uuid-of-restaurant",
  "itemCount": 3
}
```

**ETA Calculation:** `(itemCount * 10) + 10 minutes`
- Example: 3 items = 30 minutes (preparation) + 10 minutes (delivery) = 40 minutes

#### Get All Orders
```http
GET /api/orders
```

#### Get Orders by Customer
```http
GET /api/orders/customer/:customerId
```

#### Get Orders by Restaurant
```http
GET /api/orders/restaurant/:restaurantId
```

## Response Format

### Success Response
```json
{
  "data": {
    "id": "uuid",
    "name": "John Doe",
    ...
  }
}
```

### Error Response
```json
{
  "errors": "Error message"
}
```

### Validation Error Response
```json
{
  "errors": [
    {
      "path": "name",
      "message": "Name is required"
    }
  ]
}
```

## Database Schema

### Customer
- `id`: UUID (Primary Key)
- `name`: String
- `phoneNumber`: String
- `createdAt`: DateTime
- `updatedAt`: DateTime

### Restaurant
- `id`: UUID (Primary Key)
- `name`: String
- `description`: String (Optional)
- `isOpen`: Boolean
- `createdAt`: DateTime
- `updatedAt`: DateTime

### Order
- `id`: UUID (Primary Key)
- `customerId`: UUID (Foreign Key)
- `restaurantId`: UUID (Foreign Key)
- `itemCount`: Integer
- `orderedAt`: DateTime
- `estimatedArrivalTime`: DateTime
- `createdAt`: DateTime
- `updatedAt`: DateTime

## Technologies Used

- **Express.js** - Web framework
- **TypeScript** - Type safety
- **Prisma** - ORM
- **PostgreSQL** - Database
- **Zod** - Schema validation
- **Nodemon** - Development server

## License

ISC
