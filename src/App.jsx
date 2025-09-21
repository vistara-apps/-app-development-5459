import React from 'react'
import { Routes, Route } from 'react-router-dom'
import AppLayout from './components/AppLayout'
import Dashboard from './pages/Dashboard'
import Analytics from './pages/Analytics'
import Benchmarking from './pages/Benchmarking'
import Opportunities from './pages/Opportunities'
import Actions from './pages/Actions'
import Connections from './pages/Connections'

function App() {
  return (
    <AppLayout>
      <Routes>
        <Route path="/" element={<Dashboard />} />
        <Route path="/analytics" element={<Analytics />} />
        <Route path="/benchmarking" element={<Benchmarking />} />
        <Route path="/opportunities" element={<Opportunities />} />
        <Route path="/actions" element={<Actions />} />
        <Route path="/connections" element={<Connections />} />
      </Routes>
    </AppLayout>
  )
}

export default App