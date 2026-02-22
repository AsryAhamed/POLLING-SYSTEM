import { FaTrophy, FaUsers, FaClock } from 'react-icons/fa';

const PollResults = ({ poll }) => {
  const formatDate = (dateString) => {
    const date = new Date(dateString);
    return date.toLocaleDateString('en-US', { 
      month: 'long', 
      day: 'numeric', 
      year: 'numeric',
      hour: '2-digit',
      minute: '2-digit'
    });
  };

  const calculatePercentage = (votes) => {
    if (poll.totalVotes === 0) return 0;
    return Math.round((votes / poll.totalVotes) * 100);
  };

  // Sort options by votes to find winners
  const sortedOptions = poll.options
    .map((option, index) => ({
      option,
      votes: poll.votes[index],
      percentage: calculatePercentage(poll.votes[index]),
      index
    }))
    .sort((a, b) => b.votes - a.votes);

  const maxVotes = sortedOptions[0]?.votes || 0;

  return (
    <div className="card">
      {/* Poll Header */}
      <div className="mb-6">
        <h3 className="text-2xl font-bold text-gray-900 mb-2">{poll.question}</h3>
        {poll.description && (
          <p className="text-gray-600">{poll.description}</p>
        )}
      </div>

      {/* Poll Stats */}
      <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 mb-6">
        <div className="bg-primary-50 rounded-lg p-4">
          <div className="flex items-center space-x-2 mb-1">
            <FaUsers className="text-primary-600" />
            <span className="text-sm text-gray-600">Total Votes</span>
          </div>
          <div className="text-2xl font-bold text-primary-600">{poll.totalVotes}</div>
        </div>
        
        <div className="bg-gray-50 rounded-lg p-4">
          <div className="flex items-center space-x-2 mb-1">
            <FaClock className="text-gray-600" />
            <span className="text-sm text-gray-600">Created</span>
          </div>
          <div className="text-sm font-medium text-gray-700">{formatDate(poll.createdAt)}</div>
        </div>
      </div>

      {/* Results */}
      <div className="space-y-4">
        <h4 className="font-semibold text-gray-900 mb-3">Results Breakdown</h4>
        {sortedOptions.map(({ option, votes, percentage, index }, rank) => {
          const isWinner = votes === maxVotes && votes > 0;
          
          return (
            <div key={index} className="relative">
              <div className="flex justify-between items-center mb-2">
                <div className="flex items-center space-x-2">
                  {isWinner && rank === 0 && (
                    <FaTrophy className="text-yellow-500" />
                  )}
                  <span className={`font-medium ${isWinner ? 'text-primary-600' : 'text-gray-900'}`}>
                    {option}
                  </span>
                </div>
                <div className="flex items-center space-x-3">
                  <span className="text-sm text-gray-600">
                    {votes} {votes === 1 ? 'vote' : 'votes'}
                  </span>
                  <span className="font-bold text-gray-900 min-w-[3rem] text-right">
                    {percentage}%
                  </span>
                </div>
              </div>

              {/* Progress Bar */}
              <div className="w-full bg-gray-200 rounded-full h-3 overflow-hidden">
                <div
                  className={`h-full rounded-full transition-all duration-500 ${
                    isWinner ? 'bg-gradient-to-r from-primary-500 to-primary-600' : 'bg-primary-400'
                  }`}
                  style={{ width: `${percentage}%` }}
                />
              </div>
            </div>
          );
        })}
      </div>

      {/* No votes message */}
      {poll.totalVotes === 0 && (
        <div className="text-center py-8 text-gray-500">
          <FaUsers className="mx-auto text-4xl mb-2 text-gray-300" />
          <p>No votes yet. Be the first to vote!</p>
        </div>
      )}
    </div>
  );
};

export default PollResults;
