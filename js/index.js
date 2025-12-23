// Cuando la página carga, busco el formulario
const formulario = document.getElementById("altaForm");

// si encuentro el form, le pongo el evento
if (formulario) {

  formulario.addEventListener("submit", function (evento) {
    evento.preventDefault(); // para que no se mande a ningun lado

    // agarro todos los valores de los inputs
    let nombreJuguete = document.getElementById("nombre").value;
    let precioJuguete = document.getElementById("precio").value;
    let stockJuguete = document.getElementById("stock").value;
    let categoriaJuguete = document.getElementById("categoria").value;
    let descCorta = document.getElementById("corta").value;
    let descLarga = document.getElementById("larga").value;
    let fotoArchivo = document.getElementById("foto").value;

    // quito espacios al principio y al final (por las dudas)
    nombreJuguete = nombreJuguete.trim();
    precioJuguete = precioJuguete.trim();
    stockJuguete = stockJuguete.trim();
    categoriaJuguete = categoriaJuguete.trim();
    descCorta = descCorta.trim();
    descLarga = descLarga.trim();

    // aca voy a guardar todos los errores que encuentre
    let listaErrores = [];

    // chequeo el nombre
    if (nombreJuguete.length < 3) {
      listaErrores.push("El nombre está muy corto (mínimo 3 letras)");
    }

    // precio
    if (precioJuguete == "" || isNaN(precioJuguete)) {
      listaErrores.push("El precio tiene que ser un número");
    }
    else if (Number(precioJuguete) <= 0) {
      listaErrores.push("El precio no puede ser 0 o negativo");
    }

    // stock (permito 0 porque puede estar agotado)
    if (stockJuguete == "" || isNaN(stockJuguete)) {
      listaErrores.push("El stock tiene que ser un número");
    }

    // categoria
    if (categoriaJuguete.length < 3) {
      listaErrores.push("La categoria está muy corta");
    }

    // descripciones
    if (descCorta.length < 10) {
      listaErrores.push("La descripción corta es muy corta (mín 10 letras)");
    }

    if (descLarga.length < 20) {
      listaErrores.push("La descripción larga tiene que tener más cosas (mín 20)");
    }

    // la foto
    if (fotoArchivo == "") {
      listaErrores.push("Falta elegir una foto del juguete!");
    }

    // ahora veo si hubo errores o no
    if (listaErrores.length > 0) {
      // muestro todos los errores juntos con saltos de linea
      alert("¡Hay errores! :\n\n" + listaErrores.join("\n"));
    }
    else {
      alert("¡Todo bien! El juguete se agregó :)");
      formulario.reset(); // limpio el formulario
    }

  });
}
else {
  // por si no encuentra el form (para debuggeo)
  console.log("No encontré el formulario :(");
  alert("Error raro: no encuentro el formulario en la página");
}