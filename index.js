const d = new Date();

const year = d.getFullYear();

let product = document.getElementById('birthy');

let feedback = document.getElementById('feedback');

let yourage = document.getElementById('check');

yourage.addEventListener('click', e=>{

let newage = year - Number(product.value);

feedback.innerText = "YOU ARE"+  " " + newage + " "  + " YEARS OLD";

// console.log(newage);

});

