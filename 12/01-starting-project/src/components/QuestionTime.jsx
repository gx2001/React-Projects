import {useState ,useEffect} from 'react';


export default function QuestionTime({timeout , onTimeout , mode}){
    const [remainingTime , setRemainingTime] = useState(timeout);

    useEffect(() => {
        console.log('Setting up timeout ');
        const timeoutId = setTimeout(onTimeout, timeout);
        return () => clearTimeout(timeoutId);
    }, [timeout, onTimeout]);

    useEffect(() => {
        console.log('Setting up interval');
        const intervalId = setInterval(() => {
            setRemainingTime(prevRemainingTime => prevRemainingTime - 100);
        }, 100);
        return () => clearInterval(intervalId);
    }, []);
    
    return <progress id="question-time" max={timeout} value={remainingTime} className ={mode} />;
}