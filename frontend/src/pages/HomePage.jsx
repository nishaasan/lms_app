// frontend/src/pages/HomePage.jsx
import { useState, useEffect } from 'react';
import axios from 'axios';

export default function HomePage() {
  const [message, setMessage] = useState('Loading...');
  const [status, setStatus] = useState('loading'); // 'loading' | 'success' | 'error'

  useEffect(() => {
    const fetchData = async () => {
      try {
        const response = await axios.get('http://localhost:5000/');
        setMessage(response.data.message || response.data);
        setStatus('success');
      } catch (error) {
        console.error('Error fetching data:', error);
        setMessage('Could not connect to backend. Is it running on port 5000?');
        setStatus('error');
      }
    };

    fetchData();
  }, []);

  return (
    <div className="py-8">
      <h1 className="text-3xl font-bold text-blue-600 mb-4">Welcome to the LMS</h1>
      <p className="text-gray-600 mb-6">
        A Learning Management System built with the MERN stack.
      </p>

      <div className={`p-4 rounded-lg border-2 inline-block ${
        status === 'success' ? 'bg-green-50 border-green-300' :
        status === 'error' ? 'bg-red-50 border-red-300' :
        'bg-yellow-50 border-yellow-300'
      }`}>
        <p className="font-semibold text-gray-700">Backend Status:</p>
        <p className={`mt-1 ${
          status === 'success' ? 'text-green-700' :
          status === 'error' ? 'text-red-700' :
          'text-yellow-700'
        }`}>
          {status === 'success' ? '✅ ' : status === 'error' ? '❌ ' : '⏳ '}
          {message}
        </p>
      </div>
    </div>
  );
}
