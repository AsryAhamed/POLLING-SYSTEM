import { useState, useEffect } from 'react';
import { FaFilter, FaSort } from 'react-icons/fa';
import PollCard from '../components/PollCard';
import EmptyState from '../components/EmptyState';
import { usePolls } from '../hooks/usePolls';

const Polls = () => {
  const { polls, vote, checkIfVoted, getVote, loading } = usePolls();
  const [filteredPolls, setFilteredPolls] = useState([]);
  const [sortBy, setSortBy] = useState('recent');
  const [filterBy, setFilterBy] = useState('all');

  useEffect(() => {
    let result = [...polls];

    // Apply filter
    if (filterBy === 'voted') {
      result = result.filter(poll => checkIfVoted(poll.id));
    } else if (filterBy === 'not-voted') {
      result = result.filter(poll => !checkIfVoted(poll.id));
    }

    // Apply sort
    if (sortBy === 'recent') {
      result.sort((a, b) => new Date(b.createdAt) - new Date(a.createdAt));
    } else if (sortBy === 'popular') {
      result.sort((a, b) => b.totalVotes - a.totalVotes);
    } else if (sortBy === 'oldest') {
      result.sort((a, b) => new Date(a.createdAt) - new Date(b.createdAt));
    }

    setFilteredPolls(result);
  }, [polls, sortBy, filterBy, checkIfVoted]);

  if (loading) {
    return (
      <div className="flex items-center justify-center min-h-[60vh]">
        <div className="text-center">
          <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-primary-600 mx-auto mb-4"></div>
          <p className="text-gray-600">Loading polls...</p>
        </div>
      </div>
    );
  }

  return (
    <div className="max-w-4xl mx-auto px-4 py-8">
      {/* Page Header */}
      <div className="mb-8">
        <h2 className="text-3xl font-bold text-gray-900 mb-2">Active Polls</h2>
        <p className="text-gray-600">Vote on polls and see what others think!</p>
      </div>

      {polls.length > 0 && (
        <div className="mb-6 flex flex-col sm:flex-row gap-4">
          {/* Filter */}
          <div className="flex-1">
            <label className="block text-sm font-medium text-gray-700 mb-2 flex items-center">
              <FaFilter className="mr-2" />
              Filter
            </label>
            <select
              value={filterBy}
              onChange={(e) => setFilterBy(e.target.value)}
              className="input-field"
            >
              <option value="all">All Polls</option>
              <option value="not-voted">Not Voted</option>
              <option value="voted">Already Voted</option>
            </select>
          </div>

          {/* Sort */}
          <div className="flex-1">
            <label className="block text-sm font-medium text-gray-700 mb-2 flex items-center">
              <FaSort className="mr-2" />
              Sort By
            </label>
            <select
              value={sortBy}
              onChange={(e) => setSortBy(e.target.value)}
              className="input-field"
            >
              <option value="recent">Most Recent</option>
              <option value="popular">Most Popular</option>
              <option value="oldest">Oldest First</option>
            </select>
          </div>
        </div>
      )}

      {/* Polls List */}
      {filteredPolls.length > 0 ? (
        <div className="space-y-6">
          {filteredPolls.map(poll => (
            <PollCard
              key={poll.id}
              poll={poll}
              onVote={vote}
              hasVoted={checkIfVoted(poll.id)}
              userVote={getVote(poll.id)}
            />
          ))}
        </div>
      ) : polls.length === 0 ? (
        <EmptyState />
      ) : (
        <EmptyState
          title="No polls found"
          message={`No polls match the current filter: ${filterBy === 'voted' ? 'Already Voted' : 'Not Voted'}`}
          actionText="Clear Filter"
          actionLink={null}
        />
      )}
    </div>
  );
};

export default Polls;
