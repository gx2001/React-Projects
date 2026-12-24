import {useState} from 'react';
import Input from './Input.jsx'
import {isEmail,isNotEmpty,hasMinLength} from '../util/validation.js';

export default function Login() {
  
  const [enteredInputs , setEnteredInputs ] = useState({
    email: '',
    password: ''
  })

  const [didEdit,setDidEdit] = useState ({
    email: false,
    password: false
  })

  const emaiIsInvalvid = didEdit.email && !isEmail(enteredInputs.email) && !isNotEmpty(enteredInputs.email);
  const passwordIsInvalid = didEdit.password && isNotEmpty(enteredInputs.password) && !hasMinLength(enteredInputs.password,6);
  function handleSubmit(event){
    console.log('Sumbition Button Clicked !');
    event.preventDefault();
    console.log('Submission Button Clicked: ' + enteredInputs.email + " " + enteredInputs.password);
  }



  function handleInputChange(identifier , event){
    setEnteredInputs(prevValues =>({
      ...prevValues,
      [identifier]:event.target.value
    }))

    setDidEdit(()=>({
        ...didEdit,
        [identifier]:false
    }))
  }

  function handleInputBlur(identifier){
    setDidEdit(
        prevEdit =>({
            ...prevEdit,
            [identifier]:true
        })
    )
  }
  
  return (
    <form onSubmit = {handleSubmit}>
      <h2>Login</h2>
      <div className="control-row">
         <Input 
          label ='email' 
          id = 'email' 
          name='email'
          onBlur = {() => handleInputBlur('email')}
          onChange={(event) => handleInputChange('email',event)} 
          value = {enteredInputs.email}
          error = {emaiIsInvalvid && 'Email is invalid, please enter a valid email address'}   
        />   
        <Input 
          label ='password' 
          id = 'password' 
          name='password'
          onBlur = {() => handleInputBlur('password')}
          onChange={(event) => handleInputChange('password',event)} 
          value = {enteredInputs.password}
          error = {passwordIsInvalid && 'Password your password must be 6 characters'}
        />   
      </div>

      <p className="form-actions">
        <button className="button button-flat">Reset</button>
        <button className="button">Login</button>
      </p>
    </form>
  );
}
