import { useState } from 'react';
import BookingForm from './components/BookingForm';
import OptionsList from './components/OptionsList';
import ReserveSection from './components/ReserveSection';
import ModifySection from './components/ModifySection';
import CancelSection from './components/CancelSection';
import { getOptions } from './services/api';

function App() {
  const [options, setOptions] = useState([]);
  const [selectedVehicle, setSelectedVehicle] = useState(null);
  const [bookingFormData, setBookingFormData] = useState({ days: 3, dailyMileage: 100, licenseYears: 3 });
  const [isLoadingOptions, setIsLoadingOptions] = useState(false);
  const [error, setError] = useState(null);
  const [lastReservation, setLastReservation] = useState(null); // to show ID after reserve

  const fetchOptions = async (form) => {
    setIsLoadingOptions(true);
    setError(null);
    setBookingFormData(form); // store for reservation
    try {
      const res = await getOptions(form);
      const data = res.data?.data || res.data || [];
      setOptions(data);
      setSelectedVehicle(null);
    } catch (err) {
      setError('Failed to fetch options. Is the backend running?');
      setOptions([]);
    } finally {
      setIsLoadingOptions(false);
    }
  };

  const handleReserveSuccess = (booking) => {
    setLastReservation(booking);
    // Optionally clear selected and refresh options?
  };

  return (
    <div className="min-h-screen bg-gray-50 py-8 px-4 sm:px-6 lg:px-8">
      <div className="max-w-7xl mx-auto">
        <header className="mb-8 text-center">
          <h1 className="text-4xl font-extrabold text-gray-900">Car Rental Service</h1>
          <p className="text-gray-600 mt-2">Find, reserve, modify, or cancel your rental</p>
        </header>

        <BookingForm onSearch={fetchOptions} isLoading={isLoadingOptions} />

        {error && (
          <div className="bg-red-100 border border-red-400 text-red-700 px-4 py-3 rounded mb-6">
            {error}
          </div>
        )}

        {isLoadingOptions && (
          <div className="flex justify-center my-8">
            <div className="animate-spin rounded-full h-10 w-10 border-b-2 border-blue-600"></div>
          </div>
        )}

        <OptionsList options={options} onSelect={setSelectedVehicle} selectedVehicle={selectedVehicle} />

        <ReserveSection
          bookingForm={bookingFormData}
          selectedVehicle={selectedVehicle}
          onReserveSuccess={handleReserveSuccess}
        />

        {lastReservation && (
          <div className="bg-blue-100 border border-blue-300 text-blue-800 p-4 rounded-lg mb-8">
            Last reservation ID: <strong>{lastReservation.id}</strong> – you can use this ID to modify or cancel.
          </div>
        )}

        <ModifySection />
        <CancelSection />
      </div>
    </div>
  );
}

export default App;