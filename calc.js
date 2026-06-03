// Estado global da calculadora
const calculatorState= {
  currentInput: '0', //numero que esta sendo digitado ou exibido no display principal
    previosInput: '', // numero anterior armazenado para a operação
    operation: null, // O operador selecionado (+. -. *. /)
    expression: '', // expressão completa exibida na linha superior
    shouldResetScreen: false // Indica se o próximo digito deve limpar o display (apos o operador de igual)
}

// Armazena referências do DOM
const displayExpressao=document.getElementById('display-expressao');
const displayValor=document.getElementById('displau-valor');
const teclas=document.getSelectorAll('.tecla');

/**
 *  Atualiza o display visual com base no estado interno
*/
function updateDisplay() {
  if(calculatorState.currentInput==='Erro' || calculatorState.currentInput==='Infinity' || calculatorState.currentInput==='NaN'

  ) {
    displayValor.textContent='Erro';
  }

  else {
    //For para exebição com vírgula decimal
    displayValor.textContent=calculatorState.currentInput.replace(/\./g, ',');
  }

  // Atualiza a expressão exibida na parte superior do display
  displayExpressao.textContent=calculatorState.expression;
}

/**
 * Adiciona um novo digito ao display princiapal
 * @param {string} digit - o digito numérico (0-9) ou o ponto decimal (.)
 */
function addDigit(digit) {
  if (calculatorState.shouldResetScreen) {
    if (digit==='.') {
      calculatorState.currentInput='0';
    }

    else {
      calculatorState.currentInput=digit;
    }

    calculatorState.shouldResetScreen=false;
    updateDisplay();
    return;
  }

  //tratando decimal
  if (digit==='.') {

    //Impede multiplos decimais no mesmo número
    if(calculatorState.currentInput.includes('.')) {
      return
    }

    if (calculatorState.currentInput==='' || calculatorState.currentInput==='Erro') {
      calculatorState.currentInput='0.';
    }

    else {
      calculatorState.currentInput+='.'
    }
  }

  else {
    if (calculatorState.currentInput==='0' || calculatorState.currentInput==='Erro') {
      calculatorState.currentInput=digit;
    }

    else {
      calculatorState.currentInput+=digit;
    }
  }

  updateDisplay();
}

/**
 * 
 * @param {string} op - O operador digitado (+, -, *, /)
 */
function setOperation(op) {

  // Configura o operador de multiplicaçaõ para cálculo interno no Javascript
  if (op==='x' || op==='X') {
    op='*'
  }

  // Se já houver um operador e o usuário quiser apenas mudá-lo, antes de digitar o próximo número
  if (calculatorState.operation && calculatorState.shouldResetScreen) {
    calculatorState.operation=op;
    updateExpressionText(op);
    return;
  }

  // Se já temos um operando anterior e um operador pendente, fazemos o cáculo interemediário
  if (calculatorState, operation && calculatorState.previosInput !=='') {
    calculateIntermediary();
  }

  calculatorState.previosInput=calculatorState.currentInput;
  calculatorState.operation=op;
  updateExpressionText(op);
  calculatorState.shouldResetScreen=true;
  updateDisplay();
}