import QuestionTime from "./QuestionTime.jsx";
import Answers from "./Answers.jsx";
import {useState} from 'react';
import QUESTIONS from '../questions.js';


export default function Question({
    questionIndex, 
    onSelectAnswer, 
    onSkip
}) {
    // First, validate if question exists
    if (questionIndex >= QUESTIONS.length) {
        return null; // Return nothing if question doesn't exist
    }
    
    const [answer, setAnswer] = useState({
        selectedAnswer: null,  // Initialize as null, not the question object
        isCorrect: null
    });
    let timer = 10000;

    if(answer.selectedAnswer){
        timer = 1000;
    }
    if (answer.isCorrect !==null){
        timer = 2000;
    }

    function handleSelectAnswer(answer) {
        setAnswer({
            selectedAnswer: answer,
            isCorrect: answer === QUESTIONS[questionIndex].answers[0] // Fix: use questionIndex, not 0
        });
        
        setTimeout(() => {
            onSelectAnswer(answer);
        }, 2000);
    }

    let answerState = "";

    if (answer.selectedAnswer && answer.isCorrect !== null) {
        answerState = answer.isCorrect ? 'correct' : 'incorrect';
    }else if(answer.selectedAnswer){
        answerState = 'answerd';
    }
    
    return (
        <>
        <div id="question">
            <QuestionTime 
                key = {timer}
                timeout={timer} 
                onTimeout={answer === '' ? onSkip : null}
                mode = {answerState}
            />
            <div id="question">
                <h2>{QUESTIONS[questionIndex].text}</h2>
                <Answers 
                    answers={QUESTIONS[questionIndex].answers} 
                    selectedAnswer={answer.selectedAnswer}
                    answerState={answerState}
                    onSelect={handleSelectAnswer}
                />
            </div>
        </div>
        </>
    );
}