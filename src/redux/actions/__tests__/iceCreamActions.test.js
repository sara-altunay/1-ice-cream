import configureMockStore from 'redux-mock-store';
import thunk from 'redux-thunk';
import {
  addFlavor,
  removeFlavor,
  updateStock,
  createOrder,
  setLoading,
  setError,
  addFlavorAsync,
  createOrderAsync,
  ADD_FLAVOR,
  REMOVE_FLAVOR,
  UPDATE_STOCK,
  CREATE_ORDER,
  SET_LOADING,
  SET_ERROR
} from '../iceCreamActions';

const middlewares = [thunk];
const mockStore = configureMockStore(middlewares);

describe('Ice Cream Actions', () => {
  describe('Synchronous Actions', () => {
    test('addFlavor should create ADD_FLAVOR action', () => {
      const flavor = { id: '1', name: 'Vanilla', price: 5.99, stock: 10 };
      const expectedAction = {
        type: ADD_FLAVOR,
        payload: flavor
      };
      expect(addFlavor(flavor)).toEqual(expectedAction);
    });

    test('removeFlavor should create REMOVE_FLAVOR action', () => {
      const flavorId = '1';
      const expectedAction = {
        type: REMOVE_FLAVOR,
        payload: flavorId
      };
      expect(removeFlavor(flavorId)).toEqual(expectedAction);
    });

    test('updateStock should create UPDATE_STOCK action', () => {
      const flavorId = '1';
      const quantity = 5;
      const expectedAction = {
        type: UPDATE_STOCK,
        payload: { flavorId, quantity }
      };
      expect(updateStock(flavorId, quantity)).toEqual(expectedAction);
    });

    test('createOrder should create CREATE_ORDER action', () => {
      const order = { id: '1', customerName: 'John Doe', items: [] };
      const expectedAction = {
        type: CREATE_ORDER,
        payload: order
      };
      expect(createOrder(order)).toEqual(expectedAction);
    });

    test('setLoading should create SET_LOADING action', () => {
      const expectedAction = {
        type: SET_LOADING,
        payload: true
      };
      expect(setLoading(true)).toEqual(expectedAction);
    });

    test('setError should create SET_ERROR action', () => {
      const error = 'Something went wrong';
      const expectedAction = {
        type: SET_ERROR,
        payload: error
      };
      expect(setError(error)).toEqual(expectedAction);
    });
  });

  describe('Async Actions', () => {
    afterEach(() => {
      jest.clearAllMocks();
    });

    test('addFlavorAsync should dispatch correct actions on success', async () => {
      const store = mockStore({});
      const flavor = { name: 'Chocolate', price: 6.99, stock: 15 };

      await store.dispatch(addFlavorAsync(flavor));

      const actions = store.getActions();
      expect(actions[0]).toEqual({ type: SET_LOADING, payload: true });
      expect(actions[1]).toEqual({ type: SET_ERROR, payload: null });
      expect(actions[2].type).toBe(ADD_FLAVOR);
      expect(actions[2].payload.name).toBe('Chocolate');
      expect(actions[3]).toEqual({ type: SET_LOADING, payload: false });
    });

    test('addFlavorAsync should dispatch error action on failure', async () => {
      const store = mockStore({});
      const invalidFlavor = { price: 6.99 }; // missing name

      await store.dispatch(addFlavorAsync(invalidFlavor));

      const actions = store.getActions();
      expect(actions[0]).toEqual({ type: SET_LOADING, payload: true });
      expect(actions[1]).toEqual({ type: SET_ERROR, payload: null });
      expect(actions[2].type).toBe(SET_ERROR);
      expect(actions[2].payload).toBe('Flavor name and price are required');
      expect(actions[3]).toEqual({ type: SET_LOADING, payload: false });
    });

    test('createOrderAsync should dispatch correct actions on success', async () => {
      const initialState = {
        iceCream: {
          flavors: [
            { id: '1', name: 'Vanilla', price: 5.99, stock: 10 },
            { id: '2', name: 'Chocolate', price: 6.99, stock: 8 }
          ]
        }
      };
      const store = mockStore(initialState);
      
      const orderData = {
        customerName: 'Jane Doe',
        items: [
          { flavorId: '1', quantity: 2 },
          { flavorId: '2', quantity: 1 }
        ]
      };

      await store.dispatch(createOrderAsync(orderData));

      const actions = store.getActions();
      expect(actions[0]).toEqual({ type: SET_LOADING, payload: true });
      expect(actions[1]).toEqual({ type: SET_ERROR, payload: null });
      expect(actions[2].type).toBe(CREATE_ORDER);
      expect(actions[2].payload.customerName).toBe('Jane Doe');
      expect(actions[3].type).toBe(UPDATE_STOCK);
      expect(actions[4].type).toBe(UPDATE_STOCK);
      expect(actions[5]).toEqual({ type: SET_LOADING, payload: false });
    });

    test('createOrderAsync should dispatch error action when flavor not found', async () => {
      const initialState = {
        iceCream: {
          flavors: [
            { id: '1', name: 'Vanilla', price: 5.99, stock: 10 }
          ]
        }
      };
      const store = mockStore(initialState);
      
      const orderData = {
        customerName: 'Jane Doe',
        items: [
          { flavorId: '999', quantity: 2 } // non-existent flavor
        ]
      };

      await store.dispatch(createOrderAsync(orderData));

      const actions = store.getActions();
      expect(actions[2].type).toBe(SET_ERROR);
      expect(actions[2].payload).toBe('Flavor with id 999 not found');
    });

    test('createOrderAsync should dispatch error action when insufficient stock', async () => {
      const initialState = {
        iceCream: {
          flavors: [
            { id: '1', name: 'Vanilla', price: 5.99, stock: 1 }
          ]
        }
      };
      const store = mockStore(initialState);
      
      const orderData = {
        customerName: 'Jane Doe',
        items: [
          { flavorId: '1', quantity: 5 } // more than available stock
        ]
      };

      await store.dispatch(createOrderAsync(orderData));

      const actions = store.getActions();
      expect(actions[2].type).toBe(SET_ERROR);
      expect(actions[2].payload).toBe('Insufficient stock for Vanilla');
    });
  });
});
