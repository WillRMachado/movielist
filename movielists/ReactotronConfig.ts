// Extend the Console interface to include tron
declare global {
  interface Console {
    tron: any;
  }
}

// Simple Reactotron configuration
let reactotron: any = null;

if (__DEV__) {
  const Reactotron = require('reactotron-react-native').default;
  
  reactotron = Reactotron
    .configure({
      name: 'MovieList App',
    })
    .useReactNative()
    .connect();

  // Clear the Reactotron logs on app start
  reactotron.clear();

  // Add console.tron for easy access
  console.tron = reactotron;
}

export { reactotron };
