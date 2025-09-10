import { createStore, combineReducers, applyMiddleware } from 'redux';
import iceCreamReducer from './reducers/iceCreamReducer.js';

// Simple thunk middleware implementation
const thunkMiddleware = store => next => action => {
  if (typeof action === 'function') {
    return action(store.dispatch, store.getState);
  }
  return next(action);
};

// Combine reducers
const rootReducer = combineReducers({
  iceCream: iceCreamReducer
});

// Create store with middleware
const store = createStore(
  rootReducer,
  applyMiddleware(thunkMiddleware)
);

export default store;
