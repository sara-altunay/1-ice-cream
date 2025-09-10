// Action types
export const ADD_FLAVOR = 'ADD_FLAVOR';
export const REMOVE_FLAVOR = 'REMOVE_FLAVOR';
export const UPDATE_STOCK = 'UPDATE_STOCK';
export const CREATE_ORDER = 'CREATE_ORDER';
export const SET_LOADING = 'SET_LOADING';
export const SET_ERROR = 'SET_ERROR';

// Action creators
export const addFlavor = (flavor) => ({
  type: ADD_FLAVOR,
  payload: flavor
});

export const removeFlavor = (flavorId) => ({
  type: REMOVE_FLAVOR,
  payload: flavorId
});

export const updateStock = (flavorId, quantity) => ({
  type: UPDATE_STOCK,
  payload: { flavorId, quantity }
});

export const createOrder = (order) => ({
  type: CREATE_ORDER,
  payload: order
});

export const setLoading = (isLoading) => ({
  type: SET_LOADING,
  payload: isLoading
});

export const setError = (error) => ({
  type: SET_ERROR,
  payload: error
});

// Async action creators (thunks)
export const addFlavorAsync = (flavor) => {
  return async (dispatch) => {
    try {
      dispatch(setLoading(true));
      dispatch(setError(null));
      
      // Simulate API call
      await new Promise(resolve => setTimeout(resolve, 500));
      
      if (!flavor.name || !flavor.price) {
        throw new Error('Flavor name and price are required');
      }
      
      dispatch(addFlavor({
        id: Date.now().toString(),
        name: flavor.name,
        price: flavor.price,
        stock: flavor.stock || 0
      }));
      
    } catch (error) {
      dispatch(setError(error.message));
    } finally {
      dispatch(setLoading(false));
    }
  };
};

export const createOrderAsync = (orderData) => {
  return async (dispatch, getState) => {
    try {
      dispatch(setLoading(true));
      dispatch(setError(null));
      
      const { flavors } = getState().iceCream;
      
      // Validate order
      for (const item of orderData.items) {
        const flavor = flavors.find(f => f.id === item.flavorId);
        if (!flavor) {
          throw new Error(`Flavor with id ${item.flavorId} not found`);
        }
        if (flavor.stock < item.quantity) {
          throw new Error(`Insufficient stock for ${flavor.name}`);
        }
      }
      
      // Simulate API call
      await new Promise(resolve => setTimeout(resolve, 800));
      
      const order = {
        id: Date.now().toString(),
        customerName: orderData.customerName,
        items: orderData.items,
        total: orderData.items.reduce((sum, item) => {
          const flavor = flavors.find(f => f.id === item.flavorId);
          return sum + (flavor.price * item.quantity);
        }, 0),
        createdAt: new Date().toISOString()
      };
      
      dispatch(createOrder(order));
      
      // Update stock for each item
      orderData.items.forEach(item => {
        dispatch(updateStock(item.flavorId, -item.quantity));
      });
      
    } catch (error) {
      dispatch(setError(error.message));
    } finally {
      dispatch(setLoading(false));
    }
  };
};
