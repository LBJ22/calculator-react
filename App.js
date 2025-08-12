import './App.css';
import { useState } from 'react';

function App() {

  const [state, updateState] = useState({
    history : '',
    currentInput : '',
    firstNumber : null,
    operator : null
  });

  // function for adding commas to a number string if necessary
  const addCommas = (stringNumber) => {

    stringNumber = stringNumber.toString();

    let minus = false;
    if (stringNumber[0] === '-') {
      minus = true;
      stringNumber = stringNumber.slice(1,);
    }

    let firstHalf;
    let secondHalf;
    if (stringNumber.indexOf('.') >= 0) {

      firstHalf = stringNumber.slice(0, stringNumber.indexOf('.'));
      secondHalf = stringNumber.slice(stringNumber.indexOf('.')+1,);

      if (firstHalf.length > 3) {
        let splitsArray = [];
        while (firstHalf.length > 3) {
          splitsArray.unshift(firstHalf.slice(firstHalf.length-3,));
          firstHalf = firstHalf.slice(0,firstHalf.length-3);
        }
        splitsArray.unshift(firstHalf);

        if (minus) {
          return '-' + splitsArray.join(',').concat('.').concat(secondHalf);
        }

        return splitsArray.join(',').concat('.').concat(secondHalf);
      }
    } 
    else if (stringNumber.length > 3) {
      let splitsArray = [];
      while (stringNumber.length > 3) {
        splitsArray.unshift(stringNumber.slice(stringNumber.length-3,));
        stringNumber = stringNumber.slice(0,stringNumber.length-3);
      }
      splitsArray.unshift(stringNumber);

      if (minus) {
        return '-' + splitsArray.join(',');
      }

      return splitsArray.join(',');
    }

    if (minus) {
      return '-' + stringNumber;
    }

    return stringNumber;
  }

  // function for removing commas from a string
  const removeCommas = (stringNumber) => {
    return stringNumber.split(',').join('');
  }

  // update the current input function
  const updateCurrentInput = (e) => {

    if (e.target.id === "0" && state.currentInput === "0") {
      updateState(state);
    } else {

      let stringNumber = removeCommas(state.currentInput + e.target.id);
      let newInput = addCommas(stringNumber);

      updateState({
        ...state,
        currentInput : newInput
      });
    }
  }

  // add decimal function
  const addDecimal = (e) => {
    let regex = /\./;
    if (!regex.test(state.currentInput)) {
      updateState({
        ...state,
        currentInput : state.currentInput + e.target.id
      });
    }
  }

  // flip negative function
  const flipNegative = () => {

    let newHistory = -1 * state.firstNumber;
    newHistory = addCommas(newHistory.toString());

    updateState({
      history : newHistory,
      currentInput : '',
      firstNumber : -1 * state.firstNumber,
      operator : null
    });
  }

  // clear all function
  const clearAll = () => {
    updateState({
      history : '',
      currentInput : '',
      firstNumber : null,
      operator : null
    });
  }

  // add numbers function
  const addNumbers = () => {
    // will only add numbers if current input is not empty
    if (state.currentInput !== '') {

      // if there is nothing in the history yet
      if (state.history === '') {
        updateState({
          history : state.currentInput + ' +',
          currentInput : '',
          firstNumber : parseFloat(removeCommas(state.currentInput)),
          operator : 'ADD'
        });
      }

      // if there is something in the history but no operator
      // this overwrites the current sum to start a new one
      else if (state.operator === null) {
        updateState({
          history : state.currentInput + ' +',
          currentInput : '',
          firstNumber : parseFloat(removeCommas(state.currentInput)),
          operator : 'ADD'
        });
      }

      // else if the current opeator is add
      else if (state.operator === 'ADD') {
        let result = state.firstNumber + parseFloat(removeCommas(state.currentInput));
        updateState({
          history : `${addCommas(result.toString())} +`,
          currentInput : '',
          firstNumber : result,
          operator : 'ADD'
        });
      }

      // else if the current operator is minus
      else if (state.operator === 'MINUS') {
        let result = state.firstNumber - parseFloat(removeCommas(state.currentInput));
        updateState({
          history :  `${addCommas(result.toString())} +`,
          currentInput : '',
          firstNumber : result,
          operator : 'ADD'
        });
      }

      // if the current operator is multuply
      else if (state.operator === 'MULTIPLY') {
        let result = state.firstNumber * parseFloat(removeCommas(state.currentInput));
        updateState({
          history : `${addCommas(result.toString())} +`,
          currentInput : '',
          firstNumber : result,
          operator : 'ADD'
        });
      }

      // if the current operator is divide
      else if (state.operator === 'DIVIDE') {
        let result = state.firstNumber / parseFloat(removeCommas(state.currentInput));
        updateState({
          history : `${addCommas(result.toString())} +`,
          currentInput : '',
          firstNumber : result,
          operator : 'ADD'
        });
      }
      
    } 
    // use the add operator if just clicked equals - using the number stored in history
    else if (state.currentInput === '' && state.firstNumber !== null) {
      updateState({
        history :  `${addCommas(state.firstNumber.toString())} +`,
        currentInput : '',
        firstNumber : state.firstNumber,
        operator : 'ADD'
      });
    }
  }

  // minus numbers function
  const minusNumbers = () => {
    // will only minus numbers if the current input is not empty
    if (state.currentInput !== '') {

      // if there is nothing in the history yet
      if (state.history === '') {
        updateState({
          history : `${state.currentInput} -`,
          currentInput : '',
          firstNumber : parseFloat(removeCommas(state.currentInput)),
          operator : 'MINUS'
        });
      }

      // if there is no operator
      // this overwrites the sum to start a new one
      else if (state.operator === null) {
        updateState({
          history : state.currentInput + ' -',
          currentInput : '',
          firstNumber : parseFloat(removeCommas(state.currentInput)),
          operator : 'MINUS'
        });
      }

      // if the current operator is minus
      else if (state.operator === 'MINUS') {
        let result = state.firstNumber - parseFloat(removeCommas(state.currentInput));
        updateState({
          history : `${addCommas(result.toString())} -`,
          currentInput : '',
          firstNumber : result,
          operator : 'MINUS'
        });
      }

      // if the current operator is add
      else if (state.operator === 'ADD') {
        let result = state.firstNumber + parseFloat(removeCommas(state.currentInput));
        updateState({
          history : `${addCommas(result.toString())} -`,
          currentInput : '',
          firstNumber : result,
          operator : 'MINUS'
        });
      }

      // if the current operator is multuply
      else if (state.operator === 'MULTIPLY') {
        let result = state.firstNumber * parseFloat(removeCommas(state.currentInput));
        updateState({
          history : `${addCommas(result.toString())} -`,
          currentInput : '',
          firstNumber : result,
          operator : 'MINUS'
        });
      }

      // if the current operator is divide
      else if (state.operator === 'DIVIDE') {
        let result = state.firstNumber / parseFloat(removeCommas(state.currentInput));
        updateState({
          history : `${addCommas(result.toString())} -`,
          currentInput : '',
          firstNumber : result,
          operator : 'MINUS'
        });
      }

    } 
    // use the add operator if just clicked equals - using the number stored in history
    else if (state.currentInput === '' && state.firstNumber !== null) {
      updateState({
        history :  `${addCommas(state.firstNumber.toString())} -`,
        currentInput : '',
        firstNumber : state.firstNumber,
        operator : 'MINUS'
      });
    }
  }

  // multiply numbers function
  const multiplyNumbers = () => {
    // will only multiply numbers if the current input is not empty
    if (state.currentInput !== '') {

      // if there is nothing in the history yet
      if (state.history === '') {
        updateState({
          history : `${state.currentInput} *`,
          currentInput : '',
          firstNumber : parseFloat(removeCommas(state.currentInput)),
          operator : 'MULTIPLY'
        });
      }

      // if there is no operator
      // this overwrites the sum to start a new one
      else if (state.operator === null) {
        updateState({
          history : state.currentInput + ' *',
          currentInput : '',
          firstNumber : parseFloat(removeCommas(state.currentInput)),
          operator : 'MULTIPLY'
        });
      }

      // if the current operator is multuply
      else if (state.operator === 'MULTIPLY') {
        let result = state.firstNumber * parseFloat(removeCommas(state.currentInput));
        updateState({
          history : `${addCommas(result.toString())} *`,
          currentInput : '',
          firstNumber : result,
          operator : 'MULTIPLY'
        });
      }

      // if the current operator is minus
      else if (state.operator === 'MINUS') {
        let result = state.firstNumber - parseFloat(removeCommas(state.currentInput));
        updateState({
          history : `${addCommas(result.toString())} *`,
          currentInput : '',
          firstNumber : result,
          operator : 'MULTIPLY'
        });
      }

      // if the current operator is add
      else if (state.operator === 'ADD') {

        let result = state.firstNumber + parseFloat(removeCommas(state.currentInput));
        updateState({
          history : `${addCommas(result.toString())} *`,
          currentInput : '',
          firstNumber : result,
          operator : 'MULTPLY'
        });
      }

      // if the current operator is divide
      else if (state.operator === 'DIVIDE') {
        let result = state.firstNumber / parseFloat(removeCommas(state.currentInput));
        updateState({
          history : `${addCommas(result.toString())} *`,
          currentInput : '',
          firstNumber : result,
          operator : 'MULTIPLY'
        });
      }

    } 
    // use the add operator if just clicked equals - using the number stored in history
    else if (state.currentInput === '' && state.firstNumber !== null) {
      updateState({
        history :  `${addCommas(state.firstNumber.toString())} *`,
        currentInput : '',
        firstNumber : state.firstNumber,
        operator : 'MULTIPLY'
      });
    }
  }

  // divide numbers function
  const divideNumbers = () => {
    // will only divide numbers if the current input is not empty
    if (state.currentInput !== '') {

      // if there is nothing in the history yet
      if (state.history === '') {
        updateState({
          history : `${state.currentInput} /`,
          currentInput : '',
          firstNumber : parseFloat(removeCommas(state.currentInput)),
          operator : 'DIVIDE'
        });
      }

      // if there is no operator
      // this overwrites the sum to start a new one
      else if (state.operator === null) {
        updateState({
          history : state.currentInput + ' /',
          currentInput : '',
          firstNumber : parseFloat(removeCommas(state.currentInput)),
          operator : 'DIVIDE'
        });
      }

      // if the current operator is divide
      else if (state.operator === 'DIVIDE') {
        let result = state.firstNumber / parseFloat(removeCommas(state.currentInput));
        updateState({
          history : `${addCommas(result.toString())} /`,
          currentInput : '',
          firstNumber : result,
          operator : 'DIVIDE'
        });
      }

      // if the current operator is multuply
      else if (state.operator === 'MULTIPLY') {
        let result = state.firstNumber * parseFloat(removeCommas(state.currentInput));
        updateState({
          history : `${addCommas(result.toString())} /`,
          currentInput : '',
          firstNumber : result,
          operator : 'DIVIDE'
        });
      }

      // if the current operator is minus
      else if (state.operator === 'MINUS') {
        let result = state.firstNumber - parseFloat(removeCommas(state.currentInput));
        updateState({
          history : `${addCommas(result.toString())} /`,
          currentInput : '',
          firstNumber : result,
          operator : 'DIVIDE'
        });
      }

      // if the current operator is add
      else if (state.operator === 'ADD') {
        let result = state.firstNumber + parseFloat(removeCommas(state.currentInput));
        updateState({
          history : `${addCommas(result.toString())} /`,
          currentInput : '',
          firstNumber : result,
          operator : 'DIVIDE'
        });
      }
    } 
    // use the add operator if just clicked equals - using the number stored in history
    else if (state.currentInput === '' && state.firstNumber !== null) {
      updateState({
        history :  `${addCommas(state.firstNumber.toString())} /`,
        currentInput : '',
        firstNumber : state.firstNumber,
        operator : 'DIVIDE'
      });
    }
  }


  // handle equals function
  const handleEquals = () => {
    // only evaluate if the current input is not blank
    if (state.currentInput !== '') {
      
      if (state.operator) {

        // if operator is not null then we have a second number
        // need a switch case for the operator
        let result;
        switch (state.operator) {
          case 'ADD':
            result = state.firstNumber + parseFloat(removeCommas(state.currentInput));
            break;
          case 'MINUS':
            result = state.firstNumber - parseFloat(removeCommas(state.currentInput));
            break;
          case 'MULTIPLY':
            result = state.firstNumber * parseFloat(removeCommas(state.currentInput));
            break;
          case 'DIVIDE':
            result = state.firstNumber / parseFloat(removeCommas(state.currentInput));
            break;
          default:
            break;
        } 
        updateState({
          history : `${addCommas(result.toString())}`,
          currentInput : '',
          firstNumber : result,
          operator : null
        });
      } else {
        // if operator is null, we do not have a second number
        updateState({
          history : `${state.currentInput}`,
          currentInput : '',
          firstNumber : parseFloat(removeCommas(state.currentInput)),
          operator : null
        });
      }
    }
  }


  return (
    <div className="App">
      <div className="calculatorContainer">
        <div className="outputContainer">
          <p className="history">{state.history}</p>
          <p className="currentInput">{state.currentInput}</p>
        </div>
        <div className="buttonsContainer">
          <button className="spanTwo" onClick={clearAll} style={{color : '#f38998', fontSize : '28px'}} >C</button>
          <button style={{color : 'rgba(0, 255, 182, 0.7)', fontSize : '28px'}} onClick={flipNegative} > +/- </button>
          <button className="operator" onClick={addNumbers} > + </button>
          <button id="1" onClick={updateCurrentInput} >1</button>
          <button id="2" onClick={updateCurrentInput} >2</button>
          <button id="3" onClick={updateCurrentInput} >3</button>
          <button className="operator" onClick={minusNumbers} > - </button>
          <button id="4" onClick={updateCurrentInput} >4</button>
          <button id="5" onClick={updateCurrentInput} >5</button>
          <button id="6" onClick={updateCurrentInput} >6</button>
          <button className="operator" onClick={multiplyNumbers} > x </button>
          <button id="7" onClick={updateCurrentInput} >7</button>
          <button id="8" onClick={updateCurrentInput} >8</button>
          <button id="9" onClick={updateCurrentInput} >9</button>
          <button className="operator" onClick={divideNumbers} > / </button>
          <button id="." onClick={addDecimal} >.</button>
          <button id ="0" className="bottomLeft" onClick={updateCurrentInput} >0</button>
          <button className="spanTwo bottomRight" onClick={handleEquals} > = </button>
        </div>
      </div>
    </div>
  );
}

export default App;