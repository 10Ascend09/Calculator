const Calculator = document.querySelector("#Calculator");
// console.log(Calculator);
function handleClick(element, calculatorState) {
    if(element.dataset.x === undefined) return;
    const reg = /[0-9]/;
    const value = element.dataset.x;
    if (reg.test(value) && value !== undefined) {
        calculatorState.currentValue += value;
        calculate(calculatorState);
        calculatorState.displayedValue += value; 
        updateDsiplay(calculatorState);
        console.log(calculatorState);
            
    } else {
        
        if (calculatorState.currentValue !== "" && calculatorState.operatorPressed === false && value !== "=") {
            //pushes latest value onto calculation list
            calculatorState.storedValues.push(calculatorState.currentValue);
            // resets current value
            calculatorState.currentValue = "";
            // pushes operator onto list
            calculatorState.operationsList.push(value);
            //updates display
            calculatorState.displayedValue += value;
            
            updateDsiplay(calculatorState);
            
            calculatorState.operator = true;
            calculate(calculatorState);
            updateDsiplay(calculatorState);
            console.log(calculatorState);
            // console.log(calculatorState);
        } else if (value === "=") {
        }

    }

}

function calculate(calculatorState) {

    if (calculatorState.storedValues.length === 1 && calculatorState.currentValue === "") {
        calculatorState.calculationSolved = parseInt(calculatorState.storedValues[0]);
    } else if (calculatorState.storedValues.length === 0 && calculatorState.currentValue !== ""){
        calculatorState.calculationSolved = parseInt(calculatorState.currentValue);
    } else if (calculatorState.storedValues.length === 1 && calculatorState.currentValue !== "") {
        calculatorState.calculationSolved = parseInt(calculatorState.storedValues[0]) + parseInt(calculatorState.currentValue);
    } else if (calculatorState.storedValues.length > 1 && calculatorState.operationsList.length === calculatorState.storedValues.length -1) {
        let operationsList = calculatorState.operationsList;
        let valuesList =  calculatorState.storedValues;
        let accumulatedValue = parseInt(valuesList[0]);

        for (let i = 1; i < valuesList.length; i++) {
                if (operationsList[i-1] === "+") {
            accumulatedValue += parseInt(valuesList[i]);
        } else if (operationsList[i-1] === "-") {
            accumulatedValue -= parseInt(valuesList[i]);
        } else if (operationsList[i-1] === "*") {
            accumulatedValue = accumulatedValue * parseInt(valuesList[i]);
        } else if (operationsList[i-1] === "/") {
            accumulatedValue = accumulatedValue / parseInt(valuesList[i]);
        }
    }
    calculatorState.calculationSolved = accumulatedValue + parseInt(calculatorState.currentValue);
    

    }
    
}

function updateDsiplay(calculatorState) {
    const digitDisplay = document.querySelector(".digitsDisplay div");
    if (calculatorState.storedValues.length === "0"){}
    digitDisplay.innerText = calculatorState.displayedValue;
}

Calculator.addEventListener("click",(e)=> {
    let targetButton = e.target;
    handleClick(targetButton, calculatorState);
})

const calculatorState = {
    operatorPressed: false,
    storedValues: [],
    operationsList: [],
    calculationSolved: 0,
    currentValue: "",
    displayedValue: "",
}