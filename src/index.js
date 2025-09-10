import store from './redux/store.js';
import { 
  addFlavorAsync, 
  createOrderAsync, 
  updateStock 
} from './redux/actions/iceCreamActions.js';

// Demo Ice Cream Shop Application
console.log('🍦 Ice Cream Shop Redux Demo Starting...\n');

// Display current state
const logState = () => {
  const state = store.getState();
  console.log('Current State:', JSON.stringify(state, null, 2));
  console.log('-------------------\n');
};

// Subscribe to store changes
store.subscribe(() => {
  console.log('State Updated!');
  logState();
});

// Demo the application
async function runDemo() {
  console.log('Initial State:');
  logState();

  console.log('Adding flavors...');
  
  // Add some flavors
  await store.dispatch(addFlavorAsync({
    name: 'Vanilla Bean',
    price: 5.99,
    stock: 20
  }));

  await store.dispatch(addFlavorAsync({
    name: 'Chocolate Fudge',
    price: 6.99,
    stock: 15
  }));

  await store.dispatch(addFlavorAsync({
    name: 'Strawberry Swirl',
    price: 6.49,
    stock: 12
  }));

  console.log('Creating an order...');
  
  // Create an order
  const state = store.getState();
  const flavors = state.iceCream.flavors;
  
  if (flavors.length >= 2) {
    await store.dispatch(createOrderAsync({
      customerName: 'Alice Johnson',
      items: [
        { flavorId: flavors[0].id, quantity: 2 },
        { flavorId: flavors[1].id, quantity: 1 }
      ]
    }));
  }

  console.log('Restocking flavors...');
  
  // Restock some flavors
  if (flavors.length > 0) {
    store.dispatch(updateStock(flavors[0].id, 10));
  }

  console.log('Demo completed! 🎉');
  
  // Final state summary
  const finalState = store.getState();
  console.log('\n📊 Final Summary:');
  console.log(`Total Flavors: ${finalState.iceCream.flavors.length}`);
  console.log(`Total Orders: ${finalState.iceCream.orders.length}`);
  console.log(`Total Revenue: $${finalState.iceCream.orders.reduce((sum, order) => sum + order.total, 0).toFixed(2)}`);
}

// Run the demo
runDemo().catch(console.error);
