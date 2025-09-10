import {
  ADD_FLAVOR,
  REMOVE_FLAVOR,
  UPDATE_STOCK,
  CREATE_ORDER,
  SET_LOADING,
  SET_ERROR
} from '../actions/iceCreamActions.js';

const initialState = {
  flavors: [],
  orders: [],
  loading: false,
  error: null
};

const iceCreamReducer = (state = initialState, action) => {
  switch (action.type) {
    case ADD_FLAVOR:
      return {
        ...state,
        flavors: [...state.flavors, action.payload]
      };

    case REMOVE_FLAVOR:
      return {
        ...state,
        flavors: state.flavors.filter(flavor => flavor.id !== action.payload)
      };

    case UPDATE_STOCK:
      return {
        ...state,
        flavors: state.flavors.map(flavor =>
          flavor.id === action.payload.flavorId
            ? { ...flavor, stock: Math.max(0, flavor.stock + action.payload.quantity) }
            : flavor
        )
      };

    case CREATE_ORDER:
      return {
        ...state,
        orders: [...state.orders, action.payload]
      };

    case SET_LOADING:
      return {
        ...state,
        loading: action.payload
      };

    case SET_ERROR:
      return {
        ...state,
        error: action.payload
      };

    default:
      return state;
  }
};

export default iceCreamReducer;
