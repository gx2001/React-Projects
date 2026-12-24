import { useState, useRef } from "react";
import ResultModal from "./ResultModal.jsx";

export default function TimerChallenge({ title, targetTime }) {
    const timer = useRef();
    const dialog = useRef();

    const [timeRemaining, setTimeRemaining] = useState(targetTime * 1000);
    const [timeStarted, setTimeStarted] = useState(false); 

    const timerIsActive = timeStarted && timeRemaining > 0;

    function handleReset() {
        setTimeRemaining(targetTime * 1000);
    }

    function handleStart() {
        if (timer.current) clearInterval(timer.current);
        setTimeStarted(true);

        timer.current = setInterval(() => {
            setTimeRemaining(prevTime => {
                const newTime = prevTime - 10;
                if (newTime <= 0) {
                    clearInterval(timer.current);
                    setTimeStarted(false);
                    dialog.current.open();
                    return 0;
                }
                return newTime;
            });
        }, 10);
    }

    function handleStop() {
        clearInterval(timer.current);
        setTimeStarted(false);
        dialog.current.open();
    }

    return (
        <>
            <section className="challenge">
                <ResultModal 
                    ref={dialog} 
                    targetTime={targetTime} 
                    remainingTime={timeRemaining} 
                    onReset={handleReset}
                />

                <h2>{title}</h2>
                <p className="challenge-time">
                    {targetTime} second{targetTime > 1 ? "s" : ""}
                </p>
                <p>
                    <button onClick={timerIsActive ? handleStop : handleStart}>
                        {timerIsActive ? "Stop" : "Start"} Challenge!
                    </button>
                </p>
                <p className={timeStarted ? "active" : undefined}>
                    {timerIsActive ? "Time is running" : "Time is stopped"}
                </p>
            </section>
        </>
    );
}