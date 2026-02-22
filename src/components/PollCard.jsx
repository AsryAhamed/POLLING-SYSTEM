import { useState } from 'react';
import { FaCheckCircle, FaClock, FaUsers } from 'react-icons/fa';

const PollCard = ({ poll, onVote, hasVoted, userVote }) => {
  const [selectedOption, setSelectedOption] = useState(null);
  const [isVoting, setIsVoting] = useState(false);
  const [showSuccess, setShowSuccess] = useState(false);

  const handleVote = async () => {
    if (selectedOption === null || hasVoted) return;

    setIsVoting(true);
    await new Promise(resolve => setTimeout(resolve, 500)); // Simulate async operation
    
    onVote(poll.id, selectedOption);
    setShowSuccess(true);
    setIsVoting(false);

    setTimeout(() => setShowSuccess(false), 3000);
  };

  const formatDate = (dateString) => {
    const date = new Date(dateString);
    return date.toLocaleDateString('en-US', { 
      month: 'short', 
      day: 'numeric', 
      year: 'numeric' 
    });
  };

  const calculatePercentage = (votes) => {
    if (poll.totalVotes === 0) return 0;
    return Math.round((votes / poll.totalVotes) * 100);
  };

  return (
    <div className="card">
      {/* Success Message */}
      {showSuccess && (
        <div className="mb-4 p-3 bg-green-50 border border-green-200 rounded-lg flex items-center space-x-2 animate-fade-in">
          <FaCheckCircle className="text-green-600 text-xl" />
          <span className="text-green-800 font-medium">Thanks for voting!</span>
        </div>
      )}

      {/* Poll Header */}
      <div className="mb-4">
        <h3 className="text-xl font-bold text-gray-900 mb-2">{poll.question}</h3>
        {poll.description && (
          <p className="text-gray-600 text-sm">{poll.description}</p>
        )}
      </div>

      {/* Poll Metadata */}
      <div className="flex items-center space-x-4 mb-4 text-sm text-gray-500">
        <div className="flex items-center space-x-1">
          <FaClock className="text-gray-400" />
          <span>{formatDate(poll.createdAt)}</span>
        </div>
        <div className="flex items-center space-x-1">
          <FaUsers className="text-gray-400" />
          <span>{poll.totalVotes} {poll.totalVotes === 1 ? 'vote' : 'votes'}</span>
        </div>
      </div>

      {/* Options */}
      <div className="space-y-3 mb-4">
        {poll.options.map((option, index) => {
          const votes = poll.votes[index];
          const percentage = calculatePercentage(votes);
          const isSelected = selectedOption === index;
          const isUserVote = hasVoted && userVote === index;

          return (
            <div key={index} className="relative">
              <button
                onClick={() => !hasVoted && setSelectedOption(index)}
                disabled={hasVoted}
                className={`w-full text-left p-4 rounded-lg border-2 transition-all duration-200 ${
                  hasVoted
                    ? 'cursor-default'
                    : 'cursor-pointer hover:border-primary-400'
                } ${
                  isSelected && !hasVoted
                    ? 'border-primary-600 bg-primary-50'
                    : isUserVote
                    ? 'border-green-500 bg-green-50'
                    : 'border-gray-200'
                }`}
              >
                <div className="flex justify-between items-center mb-2">
                  <span className={`font-medium ${isUserVote ? 'text-green-700' : 'text-gray-900'}`}>
                    {option}
                    {isUserVote && ' ✓'}
                  </span>
                  {hasVoted && (
                    <span className="text-sm font-semibold text-gray-700">
                      {percentage}%
                    </span>
                  )}
                </div>

                {/* Progress Bar */}
                {hasVoted && (
                  <div className="w-full bg-gray-200 rounded-full h-2 overflow-hidden">
                    <div
                      className={`progress-bar ${isUserVote ? 'bg-green-500' : ''}`}
                      style={{ width: `${percentage}%` }}
                    />
                  </div>
                )}

                {hasVoted && (
                  <div className="text-xs text-gray-500 mt-1">
                    {votes} {votes === 1 ? 'vote' : 'votes'}
                  </div>
                )}
              </button>
            </div>
          );
        })}
      </div>

      {/* Vote Button */}
      {!hasVoted && (
        <button
          onClick={handleVote}
          disabled={selectedOption === null || isVoting}
          className="btn-primary w-full"
        >
          {isVoting ? (
            <span className="flex items-center justify-center">
              <svg className="animate-spin h-5 w-5 mr-2" viewBox="0 0 24 24">
                <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4" fill="none" />
                <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z" />
              </svg>
              Voting...
            </span>
          ) : (
            'Submit Vote'
          )}
        </button>
      )}

      {hasVoted && (
        <div className="text-center py-2 text-sm text-gray-600">
          You've already voted on this poll
        </div>
      )}
    </div>
  );
};

export default PollCard;
