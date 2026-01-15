# Project Structure Guide

This document explains the refactored project structure that supports both frontend components and backend services/logic.

## Folder Structure

```
src/
├── app/
│   ├── api/                          # Backend API routes (Next.js)
│   │   ├── auth/                     # Authentication endpoints
│   │   │   ├── signin/
│   │   │   ├── signup/
│   │   │   └── signout/
│   │   ├── users/                    # User management endpoints
│   │   ├── products/                 # Product management endpoints
│   │   └── orders/                   # Order management endpoints
│   ├── (admin)/                      # Admin pages
│   ├── (full-width-pages)/           # Full width layout pages
│   ├── globals.css
│   ├── layout.tsx
│   └── not-found.tsx
│
├── components/                       # Reusable UI components
│   ├── auth/                         # Authentication components
│   ├── charts/                       # Chart components
│   ├── form/                         # Form components
│   ├── header/                       # Header components
│   ├── tables/                       # Table components
│   └── ui/                           # Basic UI components
│
├── services/                         # Business logic layer
│   ├── auth.service.ts               # Authentication logic
│   ├── user.service.ts               # User operations
│   ├── product.service.ts            # Product operations
│   ├── order.service.ts              # Order operations
│   └── index.ts                      # Service exports
│
├── types/                            # TypeScript type definitions
│   └── index.ts                      # All type definitions
│
├── lib/                              # Utility functions and helpers
│   ├── api-client.ts                 # HTTP client for API calls
│   ├── validators.ts                 # Form validation functions
│   ├── utils.ts                      # String formatting and utilities
│   ├── helpers.ts                    # General helper functions
│   └── index.ts                      # Lib exports
│
├── config/                           # Configuration files
│   ├── constants.ts                  # Application constants
│   ├── env.ts                        # Environment variables
│   └── index.ts                      # Config exports
│
├── context/                          # React Context providers
│   ├── SidebarContext.tsx
│   └── ThemeContext.tsx
│
├── hooks/                            # Custom React hooks
│   ├── useGoBack.ts
│   └── useModal.ts
│
└── layout/                           # Layout components
    ├── AppHeader.tsx
    ├── AppSidebar.tsx
    └── Backdrop.tsx
```

## Key Features

### 1. **Services Layer** (`src/services/`)
Centralized business logic and API communication:
- `auth.service.ts`: Sign in, sign up, token management
- `user.service.ts`: User CRUD operations
- `product.service.ts`: Product management
- `order.service.ts`: Order operations

**Usage Example:**
```typescript
import { authService } from '@/services';

const response = await authService.signIn({ email, password });
```

### 2. **Type Definitions** (`src/types/`)
Shared TypeScript interfaces:
- User types
- Auth types
- API response types
- Entity types (Product, Order, etc.)

**Usage Example:**
```typescript
import { User, LoginCredentials } from '@/types';
```

### 3. **Utility Libraries** (`src/lib/`)

#### API Client (`api-client.ts`)
HTTP client with automatic token handling:
```typescript
import { apiClient } from '@/lib/api-client';

const response = await apiClient.get<User>('/users/123');
```

#### Validators (`validators.ts`)
Form validation functions:
```typescript
import { validateEmail, validateSignUpForm } from '@/lib/validators';

const errors = validateSignUpForm(email, password, confirm, name);
```

#### Utils (`utils.ts`)
String formatting and utilities:
```typescript
import { formatCurrency, truncate, formatDate } from '@/lib/utils';

formatCurrency(100, 'USD'); // $100.00
truncate('Hello World', 8); // Hello...
```

#### Helpers (`helpers.ts`)
Common utility functions:
```typescript
import { debounce, groupBy, removeDuplicates } from '@/lib/helpers';

const debouncedSearch = debounce(handleSearch, 300);
```

### 4. **Configuration** (`src/config/`)

#### Constants (`constants.ts`)
Application-wide constants:
```typescript
import { API_BASE_URL, DEFAULT_LIMIT } from '@/config/constants';
```

#### Environment (`env.ts`)
Environment variables and logger:
```typescript
import { env, logger } from '@/config/env';

logger.log('Debug message');
```

### 5. **API Routes** (`src/app/api/`)
Next.js API routes organized by feature:

- `POST /api/auth/signin` - Sign in user
- `POST /api/auth/signup` - Create account
- `POST /api/auth/signout` - Sign out
- `GET /api/users` - List users
- `POST /api/users` - Create user
- `GET /api/products` - List products
- `POST /api/products` - Create product
- `GET /api/orders` - List orders
- `POST /api/orders` - Create order

## Usage Examples

### Using Services in Components

```typescript
'use client';

import { useState } from 'react';
import { authService } from '@/services';
import { LoginCredentials } from '@/types';

export default function LoginForm() {
  const [loading, setLoading] = useState(false);

  const handleSubmit = async (credentials: LoginCredentials) => {
    setLoading(true);
    const result = await authService.signIn(credentials);
    
    if (result.success) {
      // Redirect to dashboard
    } else {
      // Show error
    }
    
    setLoading(false);
  };

  return (/* form JSX */);
}
```

### Using Validators

```typescript
import { validateSignInForm } from '@/lib/validators';

const errors = validateSignInForm(email, password);
if (errors.length > 0) {
  // Show validation errors
}
```

### Using Helpers

```typescript
import { formatCurrency, debounce } from '@/lib/helpers';
import { truncate } from '@/lib/utils';

const handleSearch = debounce((query) => {
  // Perform search
}, 300);

const displayPrice = formatCurrency(product.price);
const displayName = truncate(product.name, 30);
```

## Architecture Benefits

1. **Separation of Concerns**: UI components separate from business logic
2. **Reusability**: Services and utilities can be used across components
3. **Type Safety**: Shared types ensure consistency across the app
4. **Maintainability**: Centralized logic is easier to update and test
5. **Scalability**: Easy to add new services, API routes, and utilities
6. **API Abstraction**: Changes to API structure only affect the API client

## Next Steps

1. **Connect to Database**: Implement actual database queries in API routes
2. **Add Authentication Middleware**: Protect API routes with auth checks
3. **Implement Error Handling**: Add global error handling and logging
4. **Add Testing**: Create unit tests for services and utilities
5. **Environment Variables**: Set up `.env.local` with API URL and other configs

## Environment Variables

Create a `.env.local` file:

```env
NEXT_PUBLIC_API_URL=http://localhost:3000/api
NEXT_PUBLIC_APP_NAME=Admin Dashboard
NEXT_PUBLIC_APP_VERSION=1.0.0
NEXT_PUBLIC_ENABLE_LOGGING=true
```

## Notes

- All API responses follow the `ApiResponse<T>` type structure
- Services handle API communication and error management
- Components remain focused on UI and user interaction
- Type definitions ensure consistency across frontend and backend
- The structure supports both REST API and potential GraphQL additions
