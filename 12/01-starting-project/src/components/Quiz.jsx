import { useState, useCallback } from 'react';
import QUESTIONS from '../questions.js';
import quizCompleteImg from '../assets/quiz-complete.png';
import Question from './Question.jsx';
import Summary from './Summary.jsx';

export default function Quiz() {
    const [userAnswers, setUserAnswers] = useState([]);
    
    // Calculate if quiz is finished based on userAnswers length
    const activeQuestionIndex = userAnswers.length;
    const quizIsFinished = activeQuestionIndex === QUESTIONS.length;

    const handleSelectAnswer = useCallback(function handleSelectAnswer(selectedAnswer) {
        setUserAnswers((prevAnswers) => {
            return [...prevAnswers, selectedAnswer];
        });
    }, []);

    const handleSkipAnswer = useCallback(() => handleSelectAnswer(null), [handleSelectAnswer]);

    // Show summary if quiz is finished
    if (quizIsFinished) {
        return (
            <Summary userAnswers = {userAnswers}></Summary>
        );
    }

    // Only render Question component if we have a valid questionIndex
    return (
        <div id="quiz">
            {activeQuestionIndex < QUESTIONS.length && (
                <Question 
                    key={activeQuestionIndex}
                    questionIndex={activeQuestionIndex}
                    onSelectAnswer={handleSelectAnswer}
                    onSkip={handleSkipAnswer}
                />
            )}
        </div>
    );
}