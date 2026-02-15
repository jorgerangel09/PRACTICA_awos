const boton = document.getElementById('btnCargar');
const lista = document.getElementById('listaProductos');

boton.addEventListener('click', async () => {
    try {
        const respuesta = await fetch('http://localhost:4000/apiproductos');

        const datos = await respuesta.json();

        lista.innerHTML = "";

        datos.forEach(producto => {
            const li = document.createElement('li');
            const stockClase = producto.stock < 5 ? 'stock-bajo' : '';
            li.innerHTML = `${producto.nombre} - $${producto.precio} - Stock: <span class="${stockClase}">${producto.stock}</span>`;
            lista.appendChild(li);
        });
    }catch (error){
        console.error("Error al cargar:", error);
        alert("No se pudo conectar a la API");
    }
});