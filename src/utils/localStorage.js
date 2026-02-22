// Local Storage utility functions for managing polls and votes

const POLLS_KEY = 'polls';
const VOTES_KEY = 'votes';

// Get all polls from localStorage
export const getPolls = () => {
  try {
    const polls = localStorage.getItem(POLLS_KEY);
    return polls ? JSON.parse(polls) : [];
  } catch (error) {
    console.error('Error getting polls:', error);
    return [];
  }
};

// Save polls to localStorage
export const savePolls = (polls) => {
  try {
    localStorage.setItem(POLLS_KEY, JSON.stringify(polls));
  } catch (error) {
    console.error('Error saving polls:', error);
  }
};

// Add a new poll
export const addPoll = (poll) => {
  const polls = getPolls();
  const newPoll = {
    id: Date.now().toString(),
    createdAt: new Date().toISOString(),
    votes: poll.options.map(() => 0),
    totalVotes: 0,
    ...poll
  };
  polls.unshift(newPoll);
  savePolls(polls);
  return newPoll;
};

// Get votes from localStorage
export const getVotes = () => {
  try {
    const votes = localStorage.getItem(VOTES_KEY);
    return votes ? JSON.parse(votes) : {};
  } catch (error) {
    console.error('Error getting votes:', error);
    return {};
  }
};

// Check if user has voted on a poll
export const hasVoted = (pollId) => {
  const votes = getVotes();
  return votes[pollId] !== undefined;
};

// Record a vote
export const recordVote = (pollId, optionIndex) => {
  // Record user's vote
  const votes = getVotes();
  votes[pollId] = optionIndex;
  localStorage.setItem(VOTES_KEY, JSON.stringify(votes));

  // Update poll vote count
  const polls = getPolls();
  const pollIndex = polls.findIndex(p => p.id === pollId);
  
  if (pollIndex !== -1) {
    polls[pollIndex].votes[optionIndex]++;
    polls[pollIndex].totalVotes++;
    savePolls(polls);
    return polls[pollIndex];
  }
  
  return null;
};

// Get user's vote for a poll
export const getUserVote = (pollId) => {
  const votes = getVotes();
  return votes[pollId];
};

// Delete a poll
export const deletePoll = (pollId) => {
  const polls = getPolls();
  const updatedPolls = polls.filter(p => p.id !== pollId);
  savePolls(updatedPolls);
};

// Generate sample polls for demo
export const generateSamplePolls = () => {
  const samplePolls = [
    {
      question: "What's your favorite programming language?",
      description: "Help us understand what languages developers prefer in 2024",
      options: ["JavaScript", "Python", "Java", "TypeScript", "Go"]
    },
    {
      question: "Best time for daily standup meetings?",
      description: "Let's find the optimal time for our team meetings",
      options: ["9:00 AM", "10:00 AM", "2:00 PM", "4:00 PM"]
    },
    {
      question: "Which framework should we use for the next project?",
      description: "",
      options: ["React", "Vue", "Angular", "Svelte"]
    }
  ];

  const existingPolls = getPolls();
  if (existingPolls.length === 0) {
    samplePolls.forEach(poll => addPoll(poll));
  }
};
