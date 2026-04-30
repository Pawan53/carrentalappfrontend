import { useState } from 'react';
import { cancelReservation } from '../services/api';

export default function CancelSection() {
  const [reservationId, setReservationId] = useState('');
  const [isLoading, setIsLoading] = useState(false);
  const [message, setMessage] = useState(null);

  const handleCancel = async () => {
    if (!reservationId) {
      setMessage({ type: 'error', text: 'Reservation ID is required.' });
      return;
    }
    setIsLoading(true);
    setMessage(null);
    try {
      await cancelReservation(reservationId);
      setMessage({ type: 'success', text: `Reservation ${reservationId} cancelled successfully.` });
      setReservationId('');
    } catch (err) {
      setMessage({ type: 'error', text: err.response?.data?.message || 'Cancellation failed.' });
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <div className="bg-white rounded-xl shadow-md p-6">
      <h3 className="text-xl font-semibold text-gray-800 mb-4">🗑️ Cancel Reservation</h3>
      <div className="flex flex-col sm:flex-row gap-4">
        <input
          type="number"
          placeholder="Reservation ID"
          value={reservationId}
          onChange={(e) => setReservationId(e.target.value)}
          className="flex-1 border border-gray-300 rounded-lg px-4 py-2"
        />
        <button
          onClick={handleCancel}
          disabled={isLoading}
          className="bg-red-600 hover:bg-red-700 text-white font-semibold py-2 px-6 rounded-lg transition disabled:opacity-50"
        >
          {isLoading ? 'Cancelling...' : 'Cancel'}
        </button>
      </div>
      {message && (
        <div className={`mt-4 p-3 rounded-lg text-sm ${message.type === 'success' ? 'bg-green-100 text-green-800' : 'bg-red-100 text-red-800'}`}>
          {message.text}
        </div>
      )}
    </div>
  );
}