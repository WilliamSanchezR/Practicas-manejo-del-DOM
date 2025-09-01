// manipulacion de estilos de un elemento unico

    const caja = document.getElementById('estilo-unico');

        caja.style.background="#04ff19ff";
        caja.style.textAlign="center";
        caja.style.color="#f50000ff";
        caja.style.fontSize="30px";

// Manipulacion de estilos a multiples elementos teniendo en cuenta su contenedor padre

    const cajasEstilos = document.querySelectorAll('#atributos .caja'); 

    cajasEstilos.forEach((caja, index)=> {

        caja.style.border="2px dashed blue"; 
    });

// Manipulacion de clases

    caja.classList.add("active");