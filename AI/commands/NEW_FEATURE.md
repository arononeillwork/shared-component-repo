# Build New Feature Using Architecture Guidelines

**WHEN THIS FILE IS ATTACHED: Automatically build a new feature following the architecture and coding guidelines below. No additional prompt needed.**

@common-lib/AI/guidelines/01-architecture.txt
@common-lib/AI/guidelines/02-tech-stack.txt
@common-lib/AI/guidelines/03-code-quality.txt
@common-lib/AI/guidelines/05-security-performance.txt

## PRIMARY OBJECTIVE
Build a new feature following vertical slice architecture and established coding patterns.

## FEATURE DEVELOPMENT WORKFLOW

### 1. UNDERSTAND REQUIREMENTS
- [ ] Clarify feature requirements and user stories
- [ ] Identify the feature scope (what's in, what's out)
- [ ] Determine the feature name (e.g., "orders", "auth", "alerts")
- [ ] List main entities and data models needed

### 2. CREATE FEATURE STRUCTURE
- [ ] Create feature folder: `/src/features/{feature-name}/`
- [ ] Create model file: `{feature-name}Model.ts`
- [ ] Create client folder: `client/` (if needed)
- [ ] Create server folder: `server/` (if needed)
- [ ] Create testing folder: `testing/` (if feature is reusable)

### 3. DEFINE DATA MODELS & VALIDATION
- [ ] Define TypeScript types/interfaces in model file
- [ ] Create Zod schemas for validation
- [ ] Export types derived from Zod schemas
- [ ] Document any business rules in comments

Example:
```typescript
// features/orders/orderModel.ts
import { z } from 'zod';

// Zod schema (source of truth)
export const OrderSchema = z.object({
  id: z.string().uuid(),
  userId: z.string().uuid(),
  items: z.array(z.object({
    productId: z.string(),
    quantity: z.number().positive(),
    price: z.number().positive(),
  })),
  total: z.number().positive(),
  status: z.enum(['pending', 'processing', 'completed', 'cancelled']),
  createdAt: z.date(),
});

// Derive TypeScript type from schema
export type Order = z.infer<typeof OrderSchema>;
```

### 4. BUILD SERVER-SIDE (if needed)

#### 4a. Create Service Layer
- [ ] Create service file(s) in `server/` folder
- [ ] Implement data access logic (database, external APIs)
- [ ] Use dependency injection for external services
- [ ] Add proper error handling

```typescript
// features/orders/server/orderService.ts
import { Order } from '../orderModel';
import { prisma } from '../../../services/prisma';

export async function createOrder(orderData: Order): Promise<Order> {
  try {
    const order = await prisma.order.create({
      data: orderData,
    });
    return order;
  } catch (error) {
    console.error('Failed to create order:', error);
    throw new InternalServerError('Failed to create order');
  }
}
```

#### 4b. Create Handler/Commands (if needed)
- [ ] Create command files for state-changing operations
- [ ] Create query files for data retrieval (if complex)
- [ ] Create handler file for business logic
- [ ] Validate input with Zod schemas
- [ ] Add proper error handling

#### 4c. Create API Routes
- [ ] Create routes file in `server/` folder
- [ ] Follow REST naming conventions
- [ ] Apply rate limiting middleware
- [ ] Apply auth middleware where needed
- [ ] Return consistent ApiResponse format

```typescript
// features/orders/server/orderRoutes.ts
import express from 'express';
import { createOrderHandler, getOrdersHandler } from './orderHandler';
import { authMiddleware } from '../../../middlewares/authMiddleware';

const router = express.Router();

router.post('/', authMiddleware, createOrderHandler);
router.get('/', authMiddleware, getOrdersHandler);
router.get('/:id', authMiddleware, getOrderByIdHandler);

export default router;
```

#### 4d. Mount Routes in server.ts
```typescript
// server.ts
import orderRoutes from './features/orders/server/orderRoutes';

app.use('/api/orders', orderRoutes);
```

### 5. BUILD CLIENT-SIDE (if needed)

#### 5a. Create Components
- [ ] Create main page component
- [ ] Create sub-components in `components/` folder (if needed)
- [ ] Use Material UI for styling
- [ ] Make components responsive
- [ ] Follow React best practices (no React.FC, proper typing)

#### 5b. Create Custom Hooks (if needed)
- [ ] Create hooks in `hooks/` folder
- [ ] Extract reusable logic from components
- [ ] Add proper TypeScript types
- [ ] Minimize useEffect usage

```typescript
// features/orders/client/hooks/useOrders.ts
import { useState, useEffect } from 'react';
import { Order } from '../../orderModel';
import apiClient from '../../../../shared/lib/apiClient';

export function useOrders(): {
  orders: Order[];
  loading: boolean;
  error: string | null;
} {
  const [orders, setOrders] = useState<Order[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    async function fetchOrders(): Promise<void> {
      try {
        const data = await apiClient.get<Order[]>('/orders');
        setOrders(data);
      } catch (err) {
        setError(err instanceof Error ? err.message : 'Failed to fetch orders');
      } finally {
        setLoading(false);
      }
    }

    fetchOrders();
  }, []);

  return { orders, loading, error };
}
```

#### 5c. Create Forms (if needed)
- [ ] Use react-hook-form with Zod validation
- [ ] Create form components
- [ ] Add proper error handling and display
- [ ] Show loading states

### 6. ADD TESTS (Comment Placeholders)
- [ ] Add test comments in code
- [ ] Document what needs to be tested
- [ ] Include test prompts for later implementation

```typescript
// TODO TEST: Test createOrder with valid data
// PROMPT: Write integration test for POST /api/orders that verifies successful order creation

// TODO TEST: Test createOrder with invalid data
// PROMPT: Write integration test for POST /api/orders that verifies 400 response for invalid input
```

### 7. FINAL CHECKS
- [ ] No TypeScript errors
- [ ] No linter errors
- [ ] Follow naming conventions
- [ ] All environment variables in config files
- [ ] Proper error handling throughout
- [ ] Security best practices applied
- [ ] No sensitive data exposed

## FEATURE PATTERNS TO FOLLOW

### Small Feature (< 3 files)
```
/features
  /alerts
    ├── alertModel.ts
    ├── alertsPage.tsx
    └── alertsHandler.ts
```

### Medium Feature (3-10 files)
```
/features
  /orders
    ├── orderModel.ts
    ├── client/
    │   ├── OrdersPage.tsx
    │   └── OrderForm.tsx
    └── server/
        ├── orderService.ts
        ├── orderHandler.ts
        └── orderRoutes.ts
```

### Large Feature (10+ files)
```
/features
  /orders
    ├── orderModel.ts
    ├── client/
    │   ├── __tests__/
    │   ├── components/
    │   │   ├── OrderList.tsx
    │   │   └── OrderDetails.tsx
    │   ├── hooks/
    │   │   └── useOrders.ts
    │   └── OrdersPage.tsx
    ├── server/
    │   ├── __tests__/
    │   ├── orderService.ts
    │   ├── orderHandler.ts
    │   ├── createOrderCommand.ts
    │   ├── getOrdersQuery.ts
    │   └── orderRoutes.ts
    └── testing/
        ├── orderBuilder.ts
        └── orderMocks.ts
```

## KEY PRINCIPLES

✅ **Vertical Slices**: Keep everything for a feature together
✅ **Self-Contained**: Each feature should be independent
✅ **Type-Safe**: Use Zod schemas and derived types
✅ **Secure**: Validate input, protect routes, hide secrets
✅ **Performant**: Minimize re-renders, cache where appropriate
✅ **Testable**: Write testable code with clear separation of concerns
✅ **Maintainable**: Clear naming, proper structure, minimal comments

## BEGIN FEATURE DEVELOPMENT
Analyze the feature requirements and build according to these guidelines.

