import { useState, useEffect } from 'react';
import { FaChartBar, FaSort } from 'react-icons/fa';
import PollResults from '../components/PollResults';
import EmptyState from '../components/EmptyState';
import { usePolls } from '../hooks/usePolls';

const Results = () => {
  const { polls, loading } = usePolls();
  const [sortedPolls, setSortedPolls] = useState([]);
  const [sortBy, setSortBy] = useState('recent');

  useEffect(() => {
    let result = [...polls];

    if (sortBy === 'recent') {
      result.sort((a, b) => new Date(b.createdAt) - new Date(a.createdAt));
    } else if (sortBy === 'popular') {
      result.sort((a, b) => b.totalVotes - a.totalVotes);
    } else if (sortBy === 'oldest') {
      result.sort((a, b) => new Date(a.createdAt) - new Date(b.createdAt));
    }

    setSortedPolls(result);
  }, [polls, sortBy]);

  if (loading) {
    return (
      <div className="flex items-center justify-center min-h-[60vh]">
        <div className="text-center">
          <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-primary-600 mx-auto mb-4"></div>
          <p className="text-gray-600">Loading results...</p>
        </div>
      </div>
    );
  }

  return (
    <div className="max-w-4xl mx-auto px-4 py-8">
      {/* Page Header */}
      <div className="mb-8">
        <h2 className="text-3xl font-bold text-gray-900 mb-2">Poll Results</h2>
        <p className="text-gray-600">View detailed results and statistics for all polls</p>
      </div>

      {/* Stats Summary */}
      {polls.length > 0 && (
        <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 mb-8">
          <div className="bg-white rounded-xl shadow-md p-6">
            <div className="text-sm text-gray-600 mb-1">Total Polls</div>
            <div className="text-3xl font-bold text-primary-600">{polls.length}</div>
          </div>
          
          <div className="bg-white rounded-xl shadow-md p-6">
            <div className="text-sm text-gray-600 mb-1">Total Votes</div>
            <div className="text-3xl font-bold text-green-600">
              {polls.reduce((sum, poll) => sum + poll.totalVotes, 0)}
            </div>
          </div>
          
          <div className="bg-white rounded-xl shadow-md p-6">
            <div className="text-sm text-gray-600 mb-1">Avg Votes per Poll</div>
            <div className="text-3xl font-bold text-blue-600">
              {polls.length > 0 
                ? Math.round(polls.reduce((sum, poll) => sum + poll.totalVotes, 0) / polls.length)
                : 0
              }
            </div>
          </div>
        </div>
      )}

      {polls.length > 0 && (
        <div className="mb-6">
          <label className="block text-sm font-medium text-gray-700 mb-2 flex items-center">
            <FaSort className="mr-2" />
            Sort By
          </label>
          <select
            value={sortBy}
            onChange={(e) => setSortBy(e.target.value)}
            className="input-field max-w-xs"
          >
            <option value="recent">Most Recent</option>
            <option value="popular">Most Popular</option>
            <option value="oldest">Oldest First</option>
          </select>
        </div>
      )}

      {/* Results List */}
      {sortedPolls.length > 0 ? (
        <div className="space-y-6">
          {sortedPolls.map(poll => (
            <PollResults key={poll.id} poll={poll} />
          ))}
        </div>
      ) : (
        <EmptyState
          icon={FaChartBar}
          title="No results yet"
          message="Create and vote on polls to see results here!"
        />
      )}
    </div>
  );
};

export default Results;
