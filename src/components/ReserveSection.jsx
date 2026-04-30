import { useState } from 'react';
import { reserveCar } from '../services/api';

export default function ReserveSection({ bookingForm, selectedVehicle, onReserveSuccess }) {
  const [isReserving, setIsReserving] = useState(false);
  const [message, setMessage] = useState(null);

  const handleReserve = async () => {
    if (!selectedVehicle) {
      setMessage({ type: 'error', text: 'Please select a vehicle first.' });
      return;
    }
    setIsReserving(true);
    setMessage(null);
    try {
      const payload = {
        vehicleType: selectedVehicle.vehicleType,
        days: bookingForm.days,
        dailyMileage: bookingForm.dailyMileage,
        licenseYears: bookingForm.licenseYears,
      };
      const res = await reserveCar(payload);
      onReserveSuccess(res.data.data); // pass the created booking with id
      setMessage({ type: 'success', text: `Reservation confirmed! ID: ${res.data.data.id}` });
    } catch (err) {
      setMessage({ type: 'error', text: err.response?.data?.message || 'Reservation failed.' });
    } finally {
      setIsReserving(false);
    }
  };

  if (!selectedVehicle) return null;

  return (
    <div className="bg-white rounded-xl shadow-md p-6 mb-8">
      <h3 className="text-xl font-semibold text-gray-800 mb-2">📝 Confirm Reservation</h3>
      <div className="flex flex-wrap items-center justify-between gap-4">
        <div>
          <p className="text-lg font-medium text-gray-700">{selectedVehicle.vehicleType}</p>
          <p className="text-sm text-gray-500">Total price: ${selectedVehicle.price}</p>
        </div>
        <button
          onClick={handleReserve}
          disabled={isReserving}
          className="bg-green-600 hover:bg-green-700 text-white font-semibold py-2 px-6 rounded-lg transition disabled:opacity-50"
        >
          {isReserving ? 'Processing...' : 'Confirm Reservation'}
        </button>
      </div>
      {message && (
        <div
          className={`mt-4 p-3 rounded-lg text-sm ${
            message.type === 'success' ? 'bg-green-100 text-green-800' : 'bg-red-100 text-red-800'
          }`}
        >
          {message.text}
        </div>
      )}
    </div>
  );
}