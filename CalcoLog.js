const items = [
  document.querySelector('.item'),
  document.querySelector('.item2'),
  document.querySelector('.item3'),
  document.querySelector('.item4'),
  document.querySelector('.item5'),
  document.querySelector('.item6'),
  document.querySelector('.item7'),
  document.querySelector('.item8'),
  document.querySelector('.item9'),
  document.querySelector('.item10'),
  document.querySelector('.item11'),
  document.querySelector('.item12'),
  document.querySelector('.item13'),
  document.querySelector('.item14'),
  document.querySelector('.item15'),
  document.querySelector('.item16'),
  document.querySelector('.item17'),
  document.querySelector('.item18'),
  document.querySelector('.item19'),
];

const resultAff = document.querySelector('.result-aff');
let valeurEcran = '';

function ecranDaffichage(value) {
  resultAff.textContent = value || '0';
}

function calculateExpression(expr) {
  try {
    return eval(expr);
  } catch {
    return 'Error';
  }
}

items.forEach(item => {
  if (!item) return; 
  item.addEventListener('click', () => {
    item.classList.add('active');
setTimeout(() => item.classList.remove('active'), 150);

    const valueButton = item.textContent.trim();

    switch(valueButton) {
      case 'AC':
         valeurEcran = '';
        ecranDaffichage(valeurEcran);
        break;

      case '+/_':
        if(valeurEcran) {
          if(valeurEcran.startsWith('-')) {
            valeurEcran = valeurEcran.slice(1);
          } else {
            valeurEcran = '-' + valeurEcran;
          }
          ecranDaffichage(valeurEcran);
        }
        break;

      case '=':
        if(valeurEcran) {
          let result = calculateExpression(valeurEcran);
          valeurEcran = result.toString();
          ecranDaffichage(valeurEcran);
        }
        break;

      case '%':
        if(valeurEcran) {
          let result = parseFloat(valeurEcran) / 100;
          valeurEcran = result.toString();
          ecranDaffichage(valeurEcran);
        }
        break;

      default:
      
        const operators = ['+', '-', '*', '/'];
        const lastChar = valeurEcran.slice(-1);
        if(operators.includes(valueButton)) {
          if(valeurEcran === '' && valueButton !== '-') return;
          if(operators.includes(lastChar)) {
            valeurEcran = valeurEcran.slice(0, -1) + valueButton;
            ecranDaffichage(valeurEcran);
            return;
          }
        }
        valeurEcran += valueButton;
        ecranDaffichage(valeurEcran);
        break;
    }
  });
});