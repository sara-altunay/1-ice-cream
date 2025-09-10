import { createStore, applyMiddleware } from 'redux';
import thunk from 'redux-thunk';
import iceCreamReducer from '../redux/reducers/iceCreamReducer';

/**
 * Creates a mock Redux store for testing
 * @param {Object} initialState - Initial state for the store
 * @returns {Object} Redux store
 */
export const createMockStore = (initialState = {}) => {
  const rootReducer = (state = {}, action) => ({
    iceCream: iceCreamReducer(state.iceCream, action)
  });

  return createStore(
    rootReducer,
    initialState,
    applyMiddleware(thunk)
  );
};

/**
 * Helper function to create mock flavor data
 * @param {Object} overrides - Properties to override default values
 * @returns {Object} Mock flavor object
 */
export const createMockFlavor = (overrides = {}) => ({
  id: '1',
  name: 'Vanilla',
  price: 5.99,
  stock: 10,
  ...overrides
});

/**
 * Helper function to create mock order data
 * @param {Object} overrides - Properties to override default values
 * @returns {Object} Mock order object
 */
export const createMockOrder = (overrides = {}) => ({
  id: '1',
  customerName: 'John Doe',
  items: [
    { flavorId: '1', quantity: 2 }
  ],
  total: 11.98,
  createdAt: new Date().toISOString(),
  ...overrides
});

/**
 * Helper function to create initial state for tests
 * @param {Object} overrides - Properties to override default state
 * @returns {Object} Initial state object
 */
export const createInitialState = (overrides = {}) => ({
  iceCream: {
    flavors: [],
    orders: [],
    loading: false,
    error: null,
    ...overrides
  }
});

/**
 * Mock async function that resolves after a delay
 * @param {*} value - Value to resolve with
 * @param {number} delay - Delay in milliseconds
 * @returns {Promise} Promise that resolves with the value
 */
export const mockAsyncResolve = (value, delay = 100) => {
  return new Promise(resolve => {
    setTimeout(() => resolve(value), delay);
  });
};

/**
 * Mock async function that rejects after a delay
 * @param {*} error - Error to reject with
 * @param {number} delay - Delay in milliseconds
 * @returns {Promise} Promise that rejects with the error
 */
export const mockAsyncReject = (error, delay = 100) => {
  return new Promise((resolve, reject) => {
    setTimeout(() => reject(error), delay);
  });
};

/**
 * Helper to wait for async operations in tests
 * @param {number} ms - Milliseconds to wait
 * @returns {Promise} Promise that resolves after the delay
 */
export const waitFor = (ms = 0) => {
  return new Promise(resolve => setTimeout(resolve, ms));
};
