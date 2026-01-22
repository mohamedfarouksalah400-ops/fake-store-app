import { useEffect } from 'react';

const CustomAlert = ({ message, onClose }) => {
  useEffect(() => {
    document.body.style.overflow = 'hidden';
    return () => {
      document.body.style.overflow = 'unset';
    };
  }, []);

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-black bg-opacity-50">
      <div className="bg-white rounded-lg shadow-xl max-w-md w-full mx-4">
        <div className="p-6">
          <div className="mb-4">
            <p className="text-gray-900 text-base">{message}</p>
          </div>
          <div className="flex justify-end">
            <button
              onClick={onClose}
              className="bg-blue-600 text-white px-6 py-2 rounded hover:bg-blue-700 transition-colors font-medium border border-blue-700"
            >
              OK
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};

export default CustomAlert;

