import { FaWifi } from 'react-icons/fa';

export default function OfflinePage() {
  return (
    <div className="min-h-screen flex items-center justify-center bg-gray-50 dark:bg-dark-bg px-4">
      <div className="text-center">
        <FaWifi className="text-6xl text-gray-400 mx-auto mb-4" />
        <h1 className="text-3xl font-bold mb-2">You're Offline</h1>
        <p className="text-gray-600 dark:text-gray-400 mb-6">
          Please check your internet connection and try again.
        </p>
        <button
          onClick={() => window.location.reload()}
          className="bg-primary text-white px-6 py-3 rounded-card hover:bg-primary/90"
        >
          Retry
        </button>
      </div>
    </div>
  );
}
