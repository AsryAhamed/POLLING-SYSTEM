import { useState, useEffect } from 'react';
import { getPolls, addPoll, recordVote, hasVoted, getUserVote } from '../utils/localStorage';

export const usePolls = () => {
  const [polls, setPolls] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    loadPolls();
  }, []);

  const loadPolls = () => {
    setLoading(true);
    const loadedPolls = getPolls();
    setPolls(loadedPolls);
    setLoading(false);
  };

  const createPoll = (pollData) => {
    const newPoll = addPoll(pollData);
    setPolls(prev => [newPoll, ...prev]);
    return newPoll;
  };

  const vote = (pollId, optionIndex) => {
    const updatedPoll = recordVote(pollId, optionIndex);
    if (updatedPoll) {
      setPolls(prev => prev.map(p => p.id === pollId ? updatedPoll : p));
      return true;
    }
    return false;
  };

  const checkIfVoted = (pollId) => {
    return hasVoted(pollId);
  };

  const getVote = (pollId) => {
    return getUserVote(pollId);
  };

  return {
    polls,
    loading,
    createPoll,
    vote,
    checkIfVoted,
    getVote,
    refreshPolls: loadPolls
  };
};
