import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { FaPlus, FaTrash, FaCheck } from 'react-icons/fa';
import { usePolls } from '../hooks/usePolls';

const CreatePoll = () => {
  const navigate = useNavigate();
  const { createPoll } = usePolls();
  
  const [question, setQuestion] = useState('');
  const [description, setDescription] = useState('');
  const [options, setOptions] = useState(['', '']);
  const [errors, setErrors] = useState({});
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [showSuccess, setShowSuccess] = useState(false);

  const addOption = () => {
    if (options.length < 10) {
      setOptions([...options, '']);
    }
  };

  const removeOption = (index) => {
    if (options.length > 2) {
      setOptions(options.filter((_, i) => i !== index));
    }
  };

  const updateOption = (index, value) => {
    const newOptions = [...options];
    newOptions[index] = value;
    setOptions(newOptions);
  };

  const validate = () => {
    const newErrors = {};

    if (!question.trim()) {
      newErrors.question = 'Question is required';
    }

    const filledOptions = options.filter(opt => opt.trim() !== '');
    if (filledOptions.length < 2) {
      newErrors.options = 'At least 2 options are required';
    }

    const uniqueOptions = new Set(filledOptions.map(opt => opt.trim().toLowerCase()));
    if (uniqueOptions.size !== filledOptions.length) {
      newErrors.options = 'Options must be unique';
    }

    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    if (!validate()) {
      return;
    }

    setIsSubmitting(true);

    // Simulate async operation
    await new Promise(resolve => setTimeout(resolve, 500));

    const filledOptions = options.filter(opt => opt.trim() !== '');
    
    const pollData = {
      question: question.trim(),
      description: description.trim(),
      options: filledOptions.map(opt => opt.trim())
    };

    createPoll(pollData);

    setShowSuccess(true);
    setIsSubmitting(false);

    // Reset form
    setQuestion('');
    setDescription('');
    setOptions(['', '']);
    setErrors({});

    // Navigate to polls page after short delay
    setTimeout(() => {
      navigate('/');
    }, 1500);
  };

  return (
    <div className="max-w-2xl mx-auto px-4 py-8">
      {/* Success Message */}
      {showSuccess && (
        <div className="mb-6 p-4 bg-green-50 border border-green-200 rounded-lg flex items-center space-x-3 animate-fade-in">
          <FaCheck className="text-green-600 text-xl" />
          <div>
            <p className="text-green-800 font-medium">Poll created successfully!</p>
            <p className="text-green-700 text-sm">Redirecting to polls page...</p>
          </div>
        </div>
      )}

      {/* Page Header */}
      <div className="mb-8">
        <h2 className="text-3xl font-bold text-gray-900 mb-2">Create New Poll</h2>
        <p className="text-gray-600">Create a poll and get instant feedback from your audience</p>
      </div>

      <form onSubmit={handleSubmit} className="card">
        {/* Question */}
        <div className="mb-6">
          <label htmlFor="question" className="block text-sm font-medium text-gray-700 mb-2">
            Poll Question <span className="text-red-500">*</span>
          </label>
          <input
            type="text"
            id="question"
            value={question}
            onChange={(e) => setQuestion(e.target.value)}
            placeholder="What would you like to ask?"
            className={`input-field ${errors.question ? 'border-red-500 ring-red-500' : ''}`}
            maxLength={200}
          />
          {errors.question && (
            <p className="mt-1 text-sm text-red-600">{errors.question}</p>
          )}
          <p className="mt-1 text-xs text-gray-500">{question.length}/200 characters</p>
        </div>

        {/* Description */}
        <div className="mb-6">
          <label htmlFor="description" className="block text-sm font-medium text-gray-700 mb-2">
            Description (Optional)
          </label>
          <textarea
            id="description"
            value={description}
            onChange={(e) => setDescription(e.target.value)}
            placeholder="Add more context to your poll..."
            rows={3}
            className="input-field resize-none"
            maxLength={500}
          />
          <p className="mt-1 text-xs text-gray-500">{description.length}/500 characters</p>
        </div>

        {/* Options */}
        <div className="mb-6">
          <label className="block text-sm font-medium text-gray-700 mb-2">
            Answer Options <span className="text-red-500">*</span>
          </label>
          
          <div className="space-y-3">
            {options.map((option, index) => (
              <div key={index} className="flex items-center space-x-2">
                <div className="flex-shrink-0 w-8 h-8 bg-gray-100 rounded-full flex items-center justify-center font-medium text-gray-600">
                  {index + 1}
                </div>
                <input
                  type="text"
                  value={option}
                  onChange={(e) => updateOption(index, e.target.value)}
                  placeholder={`Option ${index + 1}`}
                  className="input-field flex-1"
                  maxLength={100}
                />
                {options.length > 2 && (
                  <button
                    type="button"
                    onClick={() => removeOption(index)}
                    className="flex-shrink-0 p-2 text-red-600 hover:bg-red-50 rounded-lg transition-colors duration-200"
                    title="Remove option"
                  >
                    <FaTrash />
                  </button>
                )}
              </div>
            ))}
          </div>

          {errors.options && (
            <p className="mt-2 text-sm text-red-600">{errors.options}</p>
          )}

          {options.length < 10 && (
            <button
              type="button"
              onClick={addOption}
              className="mt-3 flex items-center space-x-2 text-primary-600 hover:text-primary-700 font-medium transition-colors duration-200"
            >
              <FaPlus />
              <span>Add Option</span>
            </button>
          )}
          
          <p className="mt-2 text-xs text-gray-500">
            Add 2-10 options for your poll
          </p>
        </div>

        {/* Submit Buttons */}
        <div className="flex gap-3">
          <button
            type="submit"
            disabled={isSubmitting}
            className="btn-primary flex-1"
          >
            {isSubmitting ? (
              <span className="flex items-center justify-center">
                <svg className="animate-spin h-5 w-5 mr-2" viewBox="0 0 24 24">
                  <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4" fill="none" />
                  <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z" />
                </svg>
                Creating Poll...
              </span>
            ) : (
              <span className="flex items-center justify-center">
                <FaPlus className="mr-2" />
                Create Poll
              </span>
            )}
          </button>
          
          <button
            type="button"
            onClick={() => navigate('/')}
            className="btn-secondary"
          >
            Cancel
          </button>
        </div>
      </form>

      {/* Tips */}
      <div className="mt-8 p-4 bg-blue-50 rounded-lg border border-blue-200">
        <h3 className="font-semibold text-blue-900 mb-2">Tips for creating great polls:</h3>
        <ul className="text-sm text-blue-800 space-y-1 list-disc list-inside">
          <li>Keep your question clear and concise</li>
          <li>Provide distinct, non-overlapping options</li>
          <li>Consider adding a description for context</li>
          <li>Limit options to make voting easier (2-6 is ideal)</li>
        </ul>
      </div>
    </div>
  );
};

export default CreatePoll;
