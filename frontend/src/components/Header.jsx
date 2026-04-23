// frontend/src/components/Header.jsx
import { Link } from 'react-router-dom';

export default function Header() {
  return (
    <nav className="bg-gray-100 p-4 shadow-md">
      <div className="container mx-auto flex items-center gap-6">
        <span className="text-blue-600 font-bold text-xl mr-4">📚 LMS</span>
        <Link to="/" className="font-semibold hover:text-blue-600 transition-colors">Home</Link>
        <Link to="/courses" className="font-semibold hover:text-blue-600 transition-colors">Courses</Link>
      </div>
    </nav>
  );
}
