(function(){
  const display = document.getElementById('display');
  let current = '';
  let previous = null;
  let operator = null;
  let justEvaluated = false;

  function updateDisplay(v){
    display.textContent = v === '' ? '0' : v;
  }

  function inputDigit(d){
    if(justEvaluated){ current = d; justEvaluated = false; return; }
    if(current === '0' && d === '0') return;
    current = (current === '0') ? d : current + d;
  }

  function inputDot(){
    if(justEvaluated){ current = '0.'; justEvaluated = false; return; }
    if(!current) current = '0.';
    else if(!current.includes('.')) current += '.';
  }

  function clearAll(){ current=''; previous=null; operator=null; justEvaluated=false; }
  function backspace(){ if(justEvaluated){ clearAll(); return; } current = current.slice(0,-1); }
  function negate(){ if(!current) return; if(current.startsWith('-')) current = current.slice(1); else current = '-' + current; }
  function percent(){ if(!current) return; current = String(parseFloat(current)/100); }

  function applyOperator(nextOp){
    if(operator && previous != null && current !== ''){
      previous = String(evaluate(previous, operator, current));
    } else if(current !== ''){
      previous = current;
    }
    operator = nextOp;
    current = '';
  }

  function evaluate(a, op, b){
    const x = parseFloat(a);
    const y = parseFloat(b);
    if(isNaN(x) || isNaN(y)) return 0;
    switch(op){
      case 'add': return x + y;
      case 'subtract': return x - y;
      case 'multiply': return x * y;
      case 'divide': return y === 0 ? 'Erro' : x / y;
    }
    return 0;
  }

  function equals(){
    if(operator && previous != null && current !== ''){
      const res = evaluate(previous, operator, current);
      current = String(res);
      previous = null;
      operator = null;
      justEvaluated = true;
    }
  }

  document.querySelector('.buttons').addEventListener('click', e =>{
    if(!e.target.matches('button')) return;
    const action = e.target.dataset.action;
    const val = e.target.textContent;
    if(!action){ // digit
      inputDigit(val);
    } else {
      switch(action){
        case 'dot': inputDot(); break;
        case 'clear': clearAll(); break;
        case 'back': backspace(); break;
        case 'neg': negate(); break;
        case 'percent': percent(); break;
        case 'add': case 'subtract': case 'multiply': case 'divide': applyOperator(action); break;
        case 'equals': equals(); break;
      }
    }
    updateDisplay(current || previous || '0');
  });

  // teclado
  window.addEventListener('keydown', e =>{
    if(e.key >= '0' && e.key <= '9'){ inputDigit(e.key); }
    else if(e.key === '.' ) inputDot();
    else if(e.key === 'Backspace') backspace();
    else if(e.key === 'Escape') clearAll();
    else if(e.key === '+' ) applyOperator('add');
    else if(e.key === '-' ) applyOperator('subtract');
    else if(e.key === '*' ) applyOperator('multiply');
    else if(e.key === '/') applyOperator('divide');
    else if(e.key === 'Enter' || e.key === '=') { e.preventDefault(); equals(); }
    updateDisplay(current || previous || '0');
  });

  updateDisplay('0');
})();
