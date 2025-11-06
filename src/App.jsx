// Importing the CSS file for styling
import './App.css';
// Importing React so we can use JSX
import React from 'react';
// Importing the main app component that handles form and posts
import FakeApiApp from './components/FakeApiApp';

//Author: Jaskirat
//Description: LAB-4 

// This is the main App component that gets rendered first
// This is the root component of the app
function App() {
  return (
    // Applying the "App" class for layout and background styling
    <div className="App">
       {/* Rendering the FakeApiApp component */}
      <FakeApiApp />
    </div>
  );
}

// Exporting this component so it can be used in main.jsx
export default App;