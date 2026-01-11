var son = +(prompt("Sonni kiriting:"));
var daraja = +(prompt("Darajani kiriting:"));

var natija = 1;

for (let i = 1; i <= daraja; i++) {
  natija *= son;
}

alert("Natija: " + natija);

var raqam = +prompt('Sonni kiriting') 

if (raqam % 2 === 0) {
  alert("Son juft");
} else {
  alert("Son toq");
}