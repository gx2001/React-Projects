
import Header from "./util/components/Header.jsx"
import UserInput from './util/components/UserInput.jsx';
import Results from "./util/components/Results.jsx";
import { useState } from "react";

function App() {


const [userInfoInput , setUserInfoInput] = useState({
    initialInvestment : 10000,
    annualInvestment: 1000,
    expectedReturn  : 1,
    duration : 10
});

let isValidinput = userInfoInput.duration >=1 ;
let isAnnualInvestmentPositive = userInfoInput.annualInvestment > 0;
let isInitialInvestement = userInfoInput.initialInvestment > 0;


function handleChange(inputIdentifier , newValue){
    setUserInfoInput(prevUserInput =>{
        return {
            ...prevUserInput,
            [inputIdentifier] : +newValue
        };
    });
}


  return (
    <>
        <h1 className = "input-group"> <Header></Header> </h1>
        <UserInput 
        onChange = {handleChange} 
        userInput = {userInfoInput}
        />
        {!isAnnualInvestmentPositive && <p>Unexpected Error on Annual Investement</p>}
        {!isInitialInvestement && <p>Unexpected Error on Initial Investement</p>}
        {!isValidinput && <p>This is not Valid duration</p>}
        {(isAnnualInvestmentPositive&&isValidinput&&isInitialInvestement) && <Results inputToComputation = {userInfoInput}></Results>}
    </>
  )
}

export default App
