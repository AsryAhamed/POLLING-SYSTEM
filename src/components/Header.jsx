import { Link, useLocation } from 'react-router-dom';
import { FaPoll, FaChartBar, FaPlus } from 'react-icons/fa';

const Header = () => {
  const location = useLocation();

  const navItems = [
    { path: '/', label: 'Polls', icon: FaPoll },
    { path: '/results', label: 'Results', icon: FaChartBar },
    { path: '/create', label: 'Create Poll', icon: FaPlus },
  ];

  return (
    <header className="bg-white shadow-md sticky top-0 z-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between items-center py-4">
          <Link to="/" className="flex items-center space-x-2">
            <FaPoll className="text-primary-600 text-3xl" />
            <h1 className="text-2xl font-bold text-gray-900">
              Poll<span className="text-primary-600">Hub</span>
            </h1>
          </Link>

          <nav className="flex space-x-1">
            {navItems.map(({ path, label, icon: Icon }) => {
              const isActive = location.pathname === path;
              return (
                <Link
                  key={path}
                  to={path}
                  className={`flex items-center space-x-2 px-4 py-2 rounded-lg font-medium transition-colors duration-200 ${
                    isActive
                      ? 'bg-primary-600 text-white'
                      : 'text-gray-700 hover:bg-gray-100'
                  }`}
                >
                  <Icon className="text-lg" />
                  <span className="hidden sm:inline">{label}</span>
                </Link>
              );
            })}
          </nav>
        </div>
      </div>
    </header>
  );
};

export default Header;
