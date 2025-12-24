# Add Tests to Existing Feature

**WHEN THIS FILE IS ATTACHED: Automatically add comprehensive tests to the attached code files. No additional prompt needed.**

@common-lib/AI/guidelines/04-testing.txt

## PRIMARY OBJECTIVE
Add comprehensive tests to existing features following the testing strategy and best practices.

## TESTING WORKFLOW

### 1. ANALYZE THE FEATURE
- [ ] Understand the feature's functionality and business logic
- [ ] Identify critical paths that need testing
- [ ] List all edge cases and error scenarios
- [ ] Determine what types of tests are needed (unit, integration, component)

### 2. CREATE TEST STRUCTURE
- [ ] Create `__tests__` folder in client/ or server/ directory
- [ ] Create `testing/` folder if feature needs shared test utilities
- [ ] Set up test files matching the code structure

### 3. CREATE TEST UTILITIES (if needed)

#### Builder Pattern
- [ ] Create builder classes for test data in `testing/` folder
- [ ] Implement fluent interface for easy test data creation
- [ ] Add preset builders for common scenarios

Example:
```typescript
// features/orders/testing/orderBuilder.ts
import { Order } from '../orderModel';

export class OrderBuilder {
  private order: Order = {
    id: '123',
    userId: 'user-1',
    items: [],
    total: 0,
    status: 'pending',
    createdAt: new Date(),
  };

  withId(id: string): OrderBuilder {
    this.order.id = id;
    return this;
  }

  withUser(userId: string): OrderBuilder {
    this.order.userId = userId;
    return this;
  }

  withItems(items: OrderItem[]): OrderBuilder {
    this.order.items = items;
    this.order.total = items.reduce((sum, item) => sum + (item.price * item.quantity), 0);
    return this;
  }

  withStatus(status: Order['status']): OrderBuilder {
    this.order.status = status;
    return this;
  }

  build(): Order {
    return { ...this.order };
  }

  // Preset builders
  static pending(): Order {
    return new OrderBuilder().build();
  }

  static completed(): Order {
    return new OrderBuilder()
      .withStatus('completed')
      .build();
  }

  static withItems(): Order {
    return new OrderBuilder()
      .withItems([
        { productId: 'prod-1', quantity: 2, price: 10 },
        { productId: 'prod-2', quantity: 1, price: 20 },
      ])
      .build();
  }
}
```

#### Mock Data
- [ ] Create mock files with test data
- [ ] Mock external dependencies (AWS SDK, Supabase, etc.)
- [ ] Create reusable mock functions

Example:
```typescript
// features/orders/testing/orderMocks.ts
import { vi } from 'vitest';

export const mockPrismaClient = {
  order: {
    create: vi.fn(),
    findMany: vi.fn(),
    findUnique: vi.fn(),
    update: vi.fn(),
    delete: vi.fn(),
  },
};

export const mockSesClient = {
  send: vi.fn().mockResolvedValue({ MessageId: 'test-message-id' }),
};

export const mockSupabaseClient = {
  from: vi.fn(() => ({
    select: vi.fn().mockResolvedValue({ data: [], error: null }),
    insert: vi.fn().mockResolvedValue({ data: null, error: null }),
    update: vi.fn().mockResolvedValue({ data: null, error: null }),
    delete: vi.fn().mockResolvedValue({ data: null, error: null }),
  })),
};
```

### 4. WRITE UNIT TESTS

#### Test Services
- [ ] Test data access logic
- [ ] Mock external dependencies
- [ ] Test error scenarios
- [ ] Test edge cases

Example:
```typescript
// features/orders/server/__tests__/orderService.test.ts
import { describe, it, expect, vi, beforeEach } from 'vitest';
import { createOrder, getOrders } from '../orderService';
import { OrderBuilder } from '../../testing/orderBuilder';
import { mockPrismaClient } from '../../testing/orderMocks';

vi.mock('../../../../services/prisma', () => ({
  prisma: mockPrismaClient,
}));

describe('orderService', () => {
  beforeEach(() => {
    vi.clearAllMocks();
  });

  describe('createOrder', () => {
    it('should create order successfully', async () => {
      const orderData = OrderBuilder.pending();
      mockPrismaClient.order.create.mockResolvedValue(orderData);
      
      const result = await createOrder(orderData);
      
      expect(result).toEqual(orderData);
      expect(mockPrismaClient.order.create).toHaveBeenCalledWith({
        data: orderData,
      });
    });

    it('should throw error when database fails', async () => {
      const orderData = OrderBuilder.pending();
      mockPrismaClient.order.create.mockRejectedValue(new Error('DB Error'));
      
      await expect(createOrder(orderData)).rejects.toThrow('Failed to create order');
    });
  });

  describe('getOrders', () => {
    it('should return all orders', async () => {
      const orders = [OrderBuilder.pending(), OrderBuilder.completed()];
      mockPrismaClient.order.findMany.mockResolvedValue(orders);
      
      const result = await getOrders();
      
      expect(result).toEqual(orders);
      expect(mockPrismaClient.order.findMany).toHaveBeenCalled();
    });

    it('should return empty array when no orders', async () => {
      mockPrismaClient.order.findMany.mockResolvedValue([]);
      
      const result = await getOrders();
      
      expect(result).toEqual([]);
    });
  });
});
```

#### Test Handlers
- [ ] Test business logic
- [ ] Test validation
- [ ] Test error handling
- [ ] Test different user scenarios

### 5. WRITE INTEGRATION TESTS

#### Test API Endpoints
- [ ] Test successful requests
- [ ] Test error responses
- [ ] Test authentication/authorization
- [ ] Test validation errors
- [ ] Test edge cases

Example:
```typescript
// features/orders/server/__tests__/orderRoutes.test.ts
import request from 'supertest';
import { describe, it, expect, beforeEach } from 'vitest';
import app from '../../../../server';
import { OrderBuilder } from '../../testing/orderBuilder';

describe('Order API', () => {
  describe('POST /api/orders', () => {
    it('should create a new order', async () => {
      const orderData = OrderBuilder.withItems();
      
      const response = await request(app)
        .post('/api/orders')
        .set('Authorization', 'Bearer valid-token')
        .send(orderData)
        .expect(201);

      expect(response.body.success).toBe(true);
      expect(response.body.data).toHaveProperty('id');
      expect(response.body.data.status).toBe('pending');
    });

    it('should return 400 for invalid data', async () => {
      const response = await request(app)
        .post('/api/orders')
        .set('Authorization', 'Bearer valid-token')
        .send({ invalid: 'data' })
        .expect(400);

      expect(response.body.success).toBe(false);
      expect(response.body.error).toBeDefined();
    });

    it('should return 401 without authentication', async () => {
      const orderData = OrderBuilder.withItems();
      
      const response = await request(app)
        .post('/api/orders')
        .send(orderData)
        .expect(401);

      expect(response.body.success).toBe(false);
    });
  });

  describe('GET /api/orders', () => {
    it('should return all orders for authenticated user', async () => {
      const response = await request(app)
        .get('/api/orders')
        .set('Authorization', 'Bearer valid-token')
        .expect(200);

      expect(response.body.success).toBe(true);
      expect(Array.isArray(response.body.data)).toBe(true);
    });

    it('should return 401 without authentication', async () => {
      await request(app)
        .get('/api/orders')
        .expect(401);
    });
  });

  describe('GET /api/orders/:id', () => {
    it('should return specific order', async () => {
      const response = await request(app)
        .get('/api/orders/123')
        .set('Authorization', 'Bearer valid-token')
        .expect(200);

      expect(response.body.success).toBe(true);
      expect(response.body.data.id).toBe('123');
    });

    it('should return 404 for non-existent order', async () => {
      const response = await request(app)
        .get('/api/orders/non-existent')
        .set('Authorization', 'Bearer valid-token')
        .expect(404);

      expect(response.body.success).toBe(false);
    });
  });
});
```

### 6. WRITE COMPONENT TESTS (if applicable)

#### Test React Components
- [ ] Test rendering
- [ ] Test user interactions
- [ ] Test form submissions
- [ ] Test error states
- [ ] Test loading states

Example:
```typescript
// features/orders/client/__tests__/OrderForm.test.tsx
import { render, screen, fireEvent, waitFor } from '@testing-library/react';
import { describe, it, expect, vi } from 'vitest';
import { OrderForm } from '../OrderForm';
import { OrderBuilder } from '../../testing/orderBuilder';

describe('OrderForm', () => {
  it('should render all form fields', () => {
    render(<OrderForm onSubmit={vi.fn()} />);
    
    expect(screen.getByLabelText(/product/i)).toBeInTheDocument();
    expect(screen.getByLabelText(/quantity/i)).toBeInTheDocument();
    expect(screen.getByRole('button', { name: /submit/i })).toBeInTheDocument();
  });

  it('should call onSubmit with form data', async () => {
    const mockSubmit = vi.fn();
    render(<OrderForm onSubmit={mockSubmit} />);
    
    fireEvent.change(screen.getByLabelText(/product/i), {
      target: { value: 'Test Product' },
    });
    fireEvent.change(screen.getByLabelText(/quantity/i), {
      target: { value: '5' },
    });
    
    fireEvent.click(screen.getByRole('button', { name: /submit/i }));
    
    await waitFor(() => {
      expect(mockSubmit).toHaveBeenCalledWith(
        expect.objectContaining({
          product: 'Test Product',
          quantity: 5,
        })
      );
    });
  });

  it('should show validation errors for invalid input', async () => {
    render(<OrderForm onSubmit={vi.fn()} />);
    
    fireEvent.click(screen.getByRole('button', { name: /submit/i }));
    
    await waitFor(() => {
      expect(screen.getByText(/product is required/i)).toBeInTheDocument();
      expect(screen.getByText(/quantity is required/i)).toBeInTheDocument();
    });
  });

  it('should disable submit button while loading', async () => {
    const mockSubmit = vi.fn().mockImplementation(
      () => new Promise(resolve => setTimeout(resolve, 100))
    );
    render(<OrderForm onSubmit={mockSubmit} />);
    
    fireEvent.change(screen.getByLabelText(/product/i), {
      target: { value: 'Test' },
    });
    fireEvent.click(screen.getByRole('button', { name: /submit/i }));
    
    expect(screen.getByRole('button', { name: /submit/i })).toBeDisabled();
  });
});
```

#### Test Custom Hooks
- [ ] Test hook behavior
- [ ] Test state updates
- [ ] Test side effects
- [ ] Test error handling

Example:
```typescript
// features/orders/client/__tests__/useOrders.test.ts
import { renderHook, waitFor } from '@testing-library/react';
import { describe, it, expect, vi } from 'vitest';
import { useOrders } from '../hooks/useOrders';
import { OrderBuilder } from '../../testing/orderBuilder';

vi.mock('../../../../shared/lib/apiClient', () => ({
  default: {
    get: vi.fn(),
  },
}));

import apiClient from '../../../../shared/lib/apiClient';

describe('useOrders', () => {
  it('should fetch orders on mount', async () => {
    const orders = [OrderBuilder.pending(), OrderBuilder.completed()];
    vi.mocked(apiClient.get).mockResolvedValue(orders);
    
    const { result } = renderHook(() => useOrders());
    
    expect(result.current.loading).toBe(true);
    
    await waitFor(() => {
      expect(result.current.loading).toBe(false);
      expect(result.current.orders).toEqual(orders);
      expect(result.current.error).toBeNull();
    });
  });

  it('should handle fetch errors', async () => {
    const errorMessage = 'Failed to fetch';
    vi.mocked(apiClient.get).mockRejectedValue(new Error(errorMessage));
    
    const { result } = renderHook(() => useOrders());
    
    await waitFor(() => {
      expect(result.current.loading).toBe(false);
      expect(result.current.error).toBe(errorMessage);
      expect(result.current.orders).toEqual([]);
    });
  });
});
```

### 7. TEST COVERAGE CHECKLIST
- [ ] All critical business logic tested
- [ ] All API endpoints tested
- [ ] All error scenarios tested
- [ ] All validation rules tested
- [ ] All edge cases covered
- [ ] Happy path and sad path tested
- [ ] Authentication/authorization tested
- [ ] External service integrations mocked and tested

### 8. FINAL CHECKS
- [ ] All tests pass
- [ ] No console warnings or errors
- [ ] Tests are isolated and can run in any order
- [ ] Mocks are properly cleaned up between tests
- [ ] Test names clearly describe what they test
- [ ] Tests are maintainable and easy to understand

## TESTING BEST PRACTICES

### DO:
✅ Use Builder pattern for test data
✅ Mock external dependencies
✅ Test error scenarios
✅ Test edge cases
✅ Write clear, descriptive test names
✅ Keep tests isolated
✅ Clean up mocks between tests
✅ Test user behavior, not implementation details
✅ Use waitFor for async operations

### DO NOT:
❌ Test implementation details
❌ Write brittle tests that break on refactoring
❌ Forget to clean up mocks
❌ Test third-party libraries
❌ Write tests that depend on other tests
❌ Skip error scenarios
❌ Use real external services in tests
❌ Forget to test authentication/authorization

## TEST NAMING CONVENTION

Use descriptive names that explain:
1. What is being tested
2. Under what conditions
3. What the expected result is

Format: `should [expected result] when [condition]`

Examples:
- ✅ `should create order successfully when valid data provided`
- ✅ `should return 400 when required fields are missing`
- ✅ `should throw ValidationError when email is invalid`
- ❌ `test1`
- ❌ `it works`

## BEGIN TESTING
Analyze the attached code and add comprehensive tests following these guidelines.

