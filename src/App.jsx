import React, { useState } from 'react';
import TravelForm from './components/TravelForm';
import ItineraryDisplay from './components/ItineraryDisplay';
import Header from './components/Header';

function App() {
  const [formData, setFormData] = useState(null);
  const [showItinerary, setShowItinerary] = useState(false);

  const handleFormSubmit = (data) => {
    setFormData(data);
    setShowItinerary(true);
  };

  const handleBackToForm = () => {
    setShowItinerary(false);
    setFormData(null);
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-50 to-indigo-100">
      <Header />
      <main className="container mx-auto px-4 py-8">
        {!showItinerary ? (
          <TravelForm onSubmit={handleFormSubmit} />
        ) : (
          <ItineraryDisplay 
            data={formData} 
            onBack={handleBackToForm}
          />
        )}
      </main>
    </div>
  );
}

export default App;