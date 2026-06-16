import { useReducer } from 'react';

const QUESTIONS = [
  {
    id: 1,
    question: 'What is the capital of Australia?',
    options: ['Sydney', 'Canberra', 'Melbourne', 'Perth'],
    answer: 'Canberra',
  },
  {
    id: 2,
    question: 'Which planet is known as the Red Planet?',
    options: ['Venus', 'Mars', 'Jupiter', 'Saturn'],
    answer: 'Mars',
  },
  {
    id: 3,
    question: 'Which Hook is best suited to manage complex state transitions?',
    options: ['useState', 'useEffect', 'useContext', 'useReducer'],
    answer: 'useReducer',
  },
];

const initialState = {
  currentQuestion: 0,
  selectedOption: '',
  score: 0,
  showScore: false,
};

function quizReducer(state, action) {
  switch (action.type) {
    case 'SELECT_OPTION':
      return {
        ...state,
        selectedOption: action.payload,
      };
    case 'NEXT_QUESTION': {
      const currentQ = QUESTIONS[state.currentQuestion];
      const isCorrect = state.selectedOption === currentQ.answer;
      const nextScore = isCorrect ? state.score + 1 : state.score;
      const isEnd = state.currentQuestion + 1 >= QUESTIONS.length;

      return {
        ...state,
        score: nextScore,
        currentQuestion: isEnd ? state.currentQuestion : state.currentQuestion + 1,
        selectedOption: '', // Reset choice for next question
        showScore: isEnd,
      };
    }
    case 'RESTART_QUIZ':
      return initialState;
    default:
      throw new Error(`Unhandled action type: ${action.type}`);
  }
}

export default function QuizApp() {
  const [state, dispatch] = useReducer(quizReducer, initialState);
  const { currentQuestion, selectedOption, score, showScore } = state;

  const handleSelectOption = (option) => {
    dispatch({ type: 'SELECT_OPTION', payload: option });
  };

  const handleNext = () => {
    if (!selectedOption) return;
    dispatch({ type: 'NEXT_QUESTION' });
  };

  const handleRestart = () => {
    dispatch({ type: 'RESTART_QUIZ' });
  };

  if (showScore) {
    const passed = score >= QUESTIONS.length / 2;
    return (
      <div className="card-content quiz-result-container">
        <div className="quiz-result-header">
          <span className="quiz-result-emoji">{passed ? '🎉' : '📚'}</span>
          <h3>Quiz Completed!</h3>
        </div>
        
        <div className="quiz-score-box">
          <span className="quiz-score-label">Your Score:</span>
          <span className="quiz-score-value">{score} / {QUESTIONS.length}</span>
        </div>

        <p className="quiz-result-feedback">
          {passed 
            ? 'Excellent work! You have a solid grasp of basic general knowledge and React hooks.' 
            : 'Keep studying! Try again to improve your score.'}
        </p>

        <button className="btn btn-primary" onClick={handleRestart}>
          Restart Quiz
        </button>
      </div>
    );
  }

  const currentQ = QUESTIONS[currentQuestion];

  return (
    <div className="card-content quiz-card-layout">
      <div className="quiz-progress-bar">
        <div 
          className="quiz-progress-fill" 
          style={{ width: `${((currentQuestion) / QUESTIONS.length) * 100}%` }}
        ></div>
      </div>

      <div className="quiz-header">
        <span className="quiz-q-num">Question {currentQuestion + 1} of {QUESTIONS.length}</span>
        <h3 className="quiz-q-text">{currentQ.question}</h3>
      </div>

      <div className="quiz-options-list">
        {currentQ.options.map((option) => {
          const isSelected = selectedOption === option;
          return (
            <button
              key={option}
              className={`quiz-option-btn ${isSelected ? 'selected' : ''}`}
              onClick={() => handleSelectOption(option)}
            >
              <span className="option-indicator">{isSelected ? '●' : '○'}</span>
              <span className="option-text">{option}</span>
            </button>
          );
        })}
      </div>

      <div className="quiz-footer">
        <button
          className="btn btn-primary"
          onClick={handleNext}
          disabled={!selectedOption}
          style={{ width: '100%' }}
        >
          {currentQuestion === QUESTIONS.length - 1 ? 'Submit & View Results' : 'Next Question →'}
        </button>
      </div>
    </div>
  );
}
