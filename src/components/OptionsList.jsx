export default function OptionsList({ options, onSelect, selectedVehicle }) {
  if (!options.length) return null;

  return (
    <div className="bg-white rounded-xl shadow-md p-6 mb-8">
      <h3 className="text-xl font-semibold text-gray-800 mb-4">Available Cars</h3>
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
        {options.map((opt, idx) => (
          <div
            key={idx}
            className={`border rounded-lg p-4 transition-all cursor-pointer ${
              selectedVehicle?.vehicleType === opt.vehicleType
                ? 'border-blue-500 bg-blue-50 shadow-md'
                : 'border-gray-200 hover:border-blue-300 hover:shadow-sm'
            }`}
            onClick={() => onSelect(opt)}
          >
            <div className="flex justify-between items-start">
              <div>
                <h4 className="font-bold text-lg text-gray-800">{opt.vehicleType}</h4>
                <p className="text-2xl font-bold text-blue-600 mt-2">${opt.price}</p>
              </div>
              <button
                onClick={(e) => {
                  e.stopPropagation();
                  onSelect(opt);
                }}
                className="bg-blue-500 hover:bg-blue-600 text-white text-sm font-medium py-1 px-3 rounded-full transition"
              >
                Select
              </button>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}