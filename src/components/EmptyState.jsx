import { FaPoll } from 'react-icons/fa';
import { Link } from 'react-router-dom';

const EmptyState = ({ 
  icon: Icon = FaPoll, 
  title = "No polls yet", 
  message = "Create your first poll to get started!",
  actionText = "Create Poll",
  actionLink = "/create"
}) => {
  return (
    <div className="text-center py-16">
      <div className="inline-flex items-center justify-center w-20 h-20 bg-gray-100 rounded-full mb-4">
        <Icon className="text-4xl text-gray-400" />
      </div>
      <h3 className="text-xl font-semibold text-gray-900 mb-2">{title}</h3>
      <p className="text-gray-600 mb-6 max-w-md mx-auto">{message}</p>
      {actionLink && (
        <Link to={actionLink} className="btn-primary inline-block">
          {actionText}
        </Link>
      )}
    </div>
  );
};

export default EmptyState;
