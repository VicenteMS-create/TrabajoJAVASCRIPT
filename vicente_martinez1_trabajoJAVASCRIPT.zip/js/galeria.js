fetch('../data/galeria.json')
  .then(res => res.json())
  .then(data => {

    const contenedor = document.getElementById("contenedor-galeria");

    data.forEach(item => {

        const img = document.createElement("img");
        img.src = item.imagen;

        contenedor.appendChild(img);

    });

  });

