import ReactDOM from 'react-dom/client'
import '@/styles/index.css'
import App from '@/App.tsx'
import React from 'react'

const root = document.getElementById("root")!;

// Create the application using root defined in index.html
ReactDOM.createRoot(root).render(
  <React.StrictMode>
    <App />
  </React.StrictMode>
);

