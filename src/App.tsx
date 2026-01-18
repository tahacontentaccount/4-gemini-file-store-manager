import React from 'react';
import { BrowserRouter, Routes, Route, Navigate } from 'react-router-dom';
import { StoreList } from './components/StoreList';
import { StoreDetail } from './components/StoreDetail';
import { ChatInterface } from './components/ChatInterface';
import { ErrorBanner } from './components/ErrorBanner';
import { LoadingSpinner } from './components/LoadingSpinner';
import { useApp } from './context/AppContext';

function App() {
  const { loading } = useApp();

  return (
    <BrowserRouter>
      <div className="App">
        <ErrorBanner />
        {loading && <LoadingSpinner />}
        <Routes>
          <Route path="/" element={<Navigate to="/stores" replace />} />
          <Route path="/stores" element={<StoreList />} />
          <Route path="/stores/:storeId" element={<StoreDetail />} />
          <Route path="/stores/:storeId/chat" element={<ChatInterface />} />
          <Route path="*" element={<Navigate to="/stores" replace />} />
        </Routes>
      </div>
    </BrowserRouter>
  );
}

export default App;
