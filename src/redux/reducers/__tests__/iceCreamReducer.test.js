import iceCreamReducer from '../iceCreamReducer';
import {
  ADD_FLAVOR,
  REMOVE_FLAVOR,
  UPDATE_STOCK,
  CREATE_ORDER,
  SET_LOADING,
  SET_ERROR
} from '../../actions/iceCreamActions';

describe('iceCreamReducer', () => {
  const initialState = {
    flavors: [],
    orders: [],
    loading: false,
    error: null
  };

  test('should return the initial state', () => {
    expect(iceCreamReducer(undefined, {})).toEqual(initialState);
  });

  test('should handle ADD_FLAVOR', () => {
    const flavor = { id: '1', name: 'Vanilla', price: 5.99, stock: 10 };
    const action = { type: ADD_FLAVOR, payload: flavor };
    
    const expectedState = {
      ...initialState,
      flavors: [flavor]
    };
    
    expect(iceCreamReducer(initialState, action)).toEqual(expectedState);
  });

  test('should handle ADD_FLAVOR with existing flavors', () => {
    const existingState = {
      ...initialState,
      flavors: [{ id: '1', name: 'Vanilla', price: 5.99, stock: 10 }]
    };
    
    const newFlavor = { id: '2', name: 'Chocolate', price: 6.99, stock: 8 };
    const action = { type: ADD_FLAVOR, payload: newFlavor };
    
    const expectedState = {
      ...existingState,
      flavors: [...existingState.flavors, newFlavor]
    };
    
    expect(iceCreamReducer(existingState, action)).toEqual(expectedState);
  });

  test('should handle REMOVE_FLAVOR', () => {
    const existingState = {
      ...initialState,
      flavors: [
        { id: '1', name: 'Vanilla', price: 5.99, stock: 10 },
        { id: '2', name: 'Chocolate', price: 6.99, stock: 8 }
      ]
    };
    
    const action = { type: REMOVE_FLAVOR, payload: '1' };
    
    const expectedState = {
      ...existingState,
      flavors: [{ id: '2', name: 'Chocolate', price: 6.99, stock: 8 }]
    };
    
    expect(iceCreamReducer(existingState, action)).toEqual(expectedState);
  });

  test('should handle REMOVE_FLAVOR with non-existent id', () => {
    const existingState = {
      ...initialState,
      flavors: [{ id: '1', name: 'Vanilla', price: 5.99, stock: 10 }]
    };
    
    const action = { type: REMOVE_FLAVOR, payload: '999' };
    
    expect(iceCreamReducer(existingState, action)).toEqual(existingState);
  });

  test('should handle UPDATE_STOCK with positive quantity', () => {
    const existingState = {
      ...initialState,
      flavors: [{ id: '1', name: 'Vanilla', price: 5.99, stock: 10 }]
    };
    
    const action = { type: UPDATE_STOCK, payload: { flavorId: '1', quantity: 5 } };
    
    const expectedState = {
      ...existingState,
      flavors: [{ id: '1', name: 'Vanilla', price: 5.99, stock: 15 }]
    };
    
    expect(iceCreamReducer(existingState, action)).toEqual(expectedState);
  });

  test('should handle UPDATE_STOCK with negative quantity', () => {
    const existingState = {
      ...initialState,
      flavors: [{ id: '1', name: 'Vanilla', price: 5.99, stock: 10 }]
    };
    
    const action = { type: UPDATE_STOCK, payload: { flavorId: '1', quantity: -3 } };
    
    const expectedState = {
      ...existingState,
      flavors: [{ id: '1', name: 'Vanilla', price: 5.99, stock: 7 }]
    };
    
    expect(iceCreamReducer(existingState, action)).toEqual(expectedState);
  });

  test('should handle UPDATE_STOCK preventing negative stock', () => {
    const existingState = {
      ...initialState,
      flavors: [{ id: '1', name: 'Vanilla', price: 5.99, stock: 3 }]
    };
    
    const action = { type: UPDATE_STOCK, payload: { flavorId: '1', quantity: -10 } };
    
    const expectedState = {
      ...existingState,
      flavors: [{ id: '1', name: 'Vanilla', price: 5.99, stock: 0 }]
    };
    
    expect(iceCreamReducer(existingState, action)).toEqual(expectedState);
  });

  test('should handle UPDATE_STOCK with non-existent flavor', () => {
    const existingState = {
      ...initialState,
      flavors: [{ id: '1', name: 'Vanilla', price: 5.99, stock: 10 }]
    };
    
    const action = { type: UPDATE_STOCK, payload: { flavorId: '999', quantity: 5 } };
    
    expect(iceCreamReducer(existingState, action)).toEqual(existingState);
  });

  test('should handle CREATE_ORDER', () => {
    const order = {
      id: '1',
      customerName: 'John Doe',
      items: [{ flavorId: '1', quantity: 2 }],
      total: 11.98
    };
    
    const action = { type: CREATE_ORDER, payload: order };
    
    const expectedState = {
      ...initialState,
      orders: [order]
    };
    
    expect(iceCreamReducer(initialState, action)).toEqual(expectedState);
  });

  test('should handle CREATE_ORDER with existing orders', () => {
    const existingOrder = {
      id: '1',
      customerName: 'Jane Doe',
      items: [{ flavorId: '2', quantity: 1 }],
      total: 6.99
    };
    
    const existingState = {
      ...initialState,
      orders: [existingOrder]
    };
    
    const newOrder = {
      id: '2',
      customerName: 'John Doe',
      items: [{ flavorId: '1', quantity: 2 }],
      total: 11.98
    };
    
    const action = { type: CREATE_ORDER, payload: newOrder };
    
    const expectedState = {
      ...existingState,
      orders: [existingOrder, newOrder]
    };
    
    expect(iceCreamReducer(existingState, action)).toEqual(expectedState);
  });

  test('should handle SET_LOADING', () => {
    const action = { type: SET_LOADING, payload: true };
    
    const expectedState = {
      ...initialState,
      loading: true
    };
    
    expect(iceCreamReducer(initialState, action)).toEqual(expectedState);
  });

  test('should handle SET_ERROR', () => {
    const error = 'Something went wrong';
    const action = { type: SET_ERROR, payload: error };
    
    const expectedState = {
      ...initialState,
      error: error
    };
    
    expect(iceCreamReducer(initialState, action)).toEqual(expectedState);
  });

  test('should handle SET_ERROR with null to clear error', () => {
    const existingState = {
      ...initialState,
      error: 'Previous error'
    };
    
    const action = { type: SET_ERROR, payload: null };
    
    const expectedState = {
      ...existingState,
      error: null
    };
    
    expect(iceCreamReducer(existingState, action)).toEqual(expectedState);
  });

  test('should return current state for unknown action', () => {
    const unknownAction = { type: 'UNKNOWN_ACTION', payload: 'test' };
    
    expect(iceCreamReducer(initialState, unknownAction)).toEqual(initialState);
  });
});
