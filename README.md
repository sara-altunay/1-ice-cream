# Ice Cream Shop - Redux & Jest Testing Setup

A JavaScript project demonstrating Redux state management with comprehensive Jest unit testing and Tailwind CSS styling.

## 🚀 Quick Start

### Install Dependencies
```bash
npm install
```

### Run Tests
```bash
# Run all tests
npm test

# Run tests in watch mode
npm run test:watch

# Run tests with coverage report
npm run test:coverage

# Run tests with verbose output
npm run test:verbose
```

### Build CSS
```bash
npm run build-css
```

## 📁 Project Structure

```
src/
├── redux/
│   ├── actions/
│   │   ├── iceCreamActions.js
│   │   └── __tests__/
│   │       └── iceCreamActions.test.js
│   ├── reducers/
│   │   ├── iceCreamReducer.js
│   │   └── __tests__/
│   │       └── iceCreamReducer.test.js
│   └── store.js
├── utils/
│   └── testUtils.js
├── input.css
└── setupTests.js
```

## 🧪 Testing Features

### Redux Actions Testing
- Synchronous action creators
- Async action creators (thunks)
- Error handling scenarios
- Mock store testing

### Redux Reducers Testing
- State mutations
- Edge cases
- Immutability verification
- Initial state handling

### Test Utilities
- Mock store creation
- Mock data generators
- Async testing helpers
- Custom matchers

## 🎨 Tailwind CSS Integration

Custom ice cream themed components and utilities:
- `.ice-cream-card` - Card component styling
- `.flavor-button` - Flavor selection buttons
- Custom color palette for different flavors
- Responsive design utilities

## 📊 Coverage Reports

Jest is configured to generate coverage reports in multiple formats:
- Terminal output
- HTML report (coverage/lcov-report/index.html)
- LCOV format for CI/CD integration

Coverage thresholds are set to 70% for:
- Branches
- Functions
- Lines
- Statements

## 🔧 Configuration Files

- `jest.config.js` - Jest testing configuration
- `tailwind.config.js` - Tailwind CSS configuration
- `.babelrc` - Babel transpilation settings
- `package.json` - Dependencies and scripts

## 🏪 Ice Cream Shop Features

### Redux State Management
- **Flavors**: Add, remove, update stock
- **Orders**: Create orders with validation
- **Loading States**: Async operation handling
- **Error Handling**: Comprehensive error management

### Available Actions
- `addFlavor(flavor)` - Add new ice cream flavor
- `removeFlavor(flavorId)` - Remove existing flavor
- `updateStock(flavorId, quantity)` - Update flavor stock
- `createOrder(order)` - Create customer order
- `addFlavorAsync(flavor)` - Async flavor addition
- `createOrderAsync(orderData)` - Async order creation

## 🧪 Example Test Commands

```bash
# Run specific test file
npm test iceCreamActions.test.js

# Run tests matching pattern
npm test -- --testNamePattern="should handle ADD_FLAVOR"

# Run tests with coverage for specific files
npm test -- --collectCoverageFrom="src/redux/**/*.js"

# Debug tests
npm test -- --verbose --no-coverage
```

## 📝 Writing New Tests

Use the provided test utilities in `src/utils/testUtils.js`:

```javascript
import { createMockStore, createMockFlavor } from '../utils/testUtils';

test('example test', () => {
  const store = createMockStore();
  const flavor = createMockFlavor({ name: 'Chocolate' });
  // Your test logic here
});
```

## 🚀 Next Steps

1. Install dependencies: `npm install`
2. Run tests to verify setup: `npm test`
3. Start building your ice cream shop features!
4. Add more test cases as you develop new functionality

Happy testing! 🍦
# 1-ice-cream
