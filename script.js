const Calculator = document.querySelector("#Calculator");
// console.log(Calculator);
function handleClick(element, calculatorState) {
    if(element.dataset.x === undefined) return;
    const regNumbers = /[0-9]/;
    const regOperations = RegExp("[\+-/\*]");
    const value = element.dataset.x;
    //checks if a number
    if (regNumbers.test(value)) {
        if (calculatorState.operatorPressed === true) {
            calculatorState.operatorPressed = false;
        }
        calculatorState.currentValue += value;

    } else if (regOperations.test(value)) {
        
        if (calculatorState.currentValue.length === 0) {
            
        } else if (calculatorState.currentValue.length > 0 && calculatorState.operatorPressed === false){

            calculatorState.operatorPressed = true;
            calculate(calculatorState);
            calculatorState.currentValue += value;
        }

    } else if (value === "clear") {
        calculatorState.currentValue = "";
        calculatorState.calculationSolved = undefined;
        if (calculatorState.operationsList !== undefined) {
            calculatorState.operationsList = undefined;
        }
        if (calculatorState.storedValues !== undefined) {
            calculatorState.storedValues = undefined;
        }
    } else if (value === "=" && calculatorState.operatorPressed === false) {
        calculate(calculatorState);
    }

    updateDsiplay(calculatorState);
}

function manageOperation(calculatorState) {
    if (calculatorState) {
        
    }
}


function calculate(calculatorState) {
    console.log(calculatorState);
    const regOperations = RegExp("[\+-/\*]")
    const regNumbers = /[0-9]/;
    calculatorState.storedValues = calculatorState.currentValue.split(regOperations);
    if (1) {
        calculatorState.operationsList = calculatorState.currentValue.split(/[0-9]+/);
        calculatorState.operationsList.pop();
        calculatorState.operationsList.shift();
    }
    let operationsList = calculatorState.operationsList;
    let valuesList =  calculatorState.storedValues;
    let accumulatedValue = parseInt(valuesList[0]);
    if (valuesList.length === 1) {
        return 0;
    }
    for (let i = 1; i < valuesList.length; i++) {

        
        if (operationsList[i-1] === "+") {
            accumulatedValue += parseInt(valuesList[i]);
            
        } else if (operationsList[i-1] === "-") {
            accumulatedValue = accumulatedValue - parseInt(valuesList[i]);
        } else if (operationsList[i-1] === "*") {
            accumulatedValue = accumulatedValue * parseInt(valuesList[i]);
        } else if (operationsList[i-1] === "/") {
            accumulatedValue = accumulatedValue / parseInt(valuesList[i]);
        }
    }
    calculatorState.calculationSolved = accumulatedValue;
    
    calculatorState.currentValue = calculatorState.calculationSolved.toString();

    console.log("wartości",calculatorState.storedValues);
    console.log("operacje",calculatorState.operationsList);

    calculatorState.operationsList = undefined;
    calculatorState.storedValues = undefined;
    
}

function updateDsiplay(calculatorState) {
    const digitDisplay = document.querySelector(".digitsDisplay div");
    calculatorState.displayedValue = calculatorState.currentValue;

    digitDisplay.innerText = calculatorState.displayedValue;
}

Calculator.addEventListener("click",(e)=> {
    let targetButton = e.target;
    handleClick(targetButton, calculatorState);
})

const calculatorState = {
    operatorPressed: false,
    storedValues: undefined,
    operationsList: undefined,
    calculationSolved: undefined,
    currentValue: "",
    displayedValue: "",
}
// document.addEventListener("keypress", (e)=> {
//     console.log(e.key);
    
//     if (RegExp("[0-9]").test(e.key)) {
//         calculatorState.currentValue += e.key;
//         updateDsiplay(calculatorState);
//     } else if (RegExp("[\+-/\*]").test(e.key)) {
//         if (calculatorState.currentValue.length === 0) {
            
//         } else if (calculatorState.currentValue.length > 0 && calculatorState.operatorPressed === false){

//             calculatorState.operatorPressed = true;
//             calculate(calculatorState);
//             calculatorState.currentValue += e.key;
//         }
//     } else if (e.key = "=") {
//         calculate(calculatorState);1
//     }
// })
