import React from 'react'
import ReactDOM from 'react-dom/client'
import App from './App.jsx'
import './index.css'

// 1. In dono ko import karein
import { QueryClient, QueryClientProvider } from '@tanstack/react-query'

// 2. QueryClient ka instance banayein
const queryClient = new QueryClient()

ReactDOM.createRoot(document.getElementById('root')).render(
  <React.StrictMode>
    {/* 3. Poori App ko Provider ke andar wrap kar den */}
    <QueryClientProvider client={queryClient}>
      <App />
    </QueryClientProvider>
  </React.StrictMode>,
)