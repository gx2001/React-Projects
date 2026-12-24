import React, { useEffect, useState } from 'react'; 


export default function ProgressBar({timer , children}){
    const [remainingTime , setRemainingTime] = useState(timer);


    useEffect(()=> {
    console.log('INTERVAL');
    const interval = setInterval(()=>{setRemainingTime((prevTime) => prevTime-10)},10);
    return ()=>{clearInterval(interval)}
    },[])

    useEffect(()=>{
    console.log("Timer set here now");
    const timer = setTimeout(() => onConfirm() , 3000);

    return () =>{clearTimeout(timer)}
    },[onConfirm])
    return <progress value = {remainingTime} max = {TIMER}/>

}