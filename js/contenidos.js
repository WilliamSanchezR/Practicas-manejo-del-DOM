
// Cambiar contenidos a elemenetos unicos

const cajaUnica = document.getElementById('caja-unica');
const Titulo2 =document.querySelector('#titulo2');



cajaUnica.innerText="Cambio en el texto #1 con innerText"
cajaUnica.innerHTML="Cambio en el texto #2 con innerHtml"
cajaUnica.textContent="Cambio en el texto #3 con textContent"

Titulo2.innerText="Manipulacion de estilos CSS y clases"



// Cambiar contenidos a elementos multiples

const cajas = document.querySelectorAll(".caja-contenidos");

cajas.forEach((caja, index) => {

    caja.textContent ="caja multiple numero " + index;
    caja.style.color ="red";
    caja.style.fontSize = "40px";
    caja.style.textAlign = "right";
}
);
