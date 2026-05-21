const carrito=document.getElementById('carrito');
const listaProductos=document.getElementById('lista-1');
const listaCarrito=document.querySelector('#lista-carrito tbody');
const vaciarCarritoBtn=document.getElementById('vaciar-carrito');

let articulosCarrito=[];

cargarEventos();

function cargarEventos(){
    listaProductos.addEventListener('click',agregarProducto);
    carrito.addEventListener('click',eliminarProducto);
    vaciarCarritoBtn.addEventListener('click',vaciarCarrito);

    document.addEventListener('DOMContentLoaded',()=>{
        articulosCarrito=JSON.parse(localStorage.getItem('carrito'))||[];
        carritoHTML();
    });
}

function agregarProducto(e){
    e.preventDefault();

    if(e.target.classList.contains('agregar-carrito')){
        const productoSeleccionado=e.target.parentElement.parentElement;
        leerDatosProducto(productoSeleccionado);
    }
}

function leerDatosProducto(producto){

    const infoProducto={
        imagen:producto.querySelector('img').src,
        titulo:producto.querySelector('h3').textContent,
        precio:producto.querySelector('.precio').textContent,
        id:producto.querySelector('a').getAttribute('data-id'),
        cantidad:1
    };

    const existe=articulosCarrito.some(producto=>producto.id===infoProducto.id);

    if(existe){

        const productos=articulosCarrito.map(producto=>{

            if(producto.id===infoProducto.id){
                producto.cantidad++;
            }

            return producto;
        });

        articulosCarrito=[...productos];

    }else{
        articulosCarrito=[...articulosCarrito,infoProducto];
    }

    carritoHTML();
}

function carritoHTML(){

    limpiarHTML();

    articulosCarrito.forEach(producto=>{

        const row=document.createElement('tr');

        row.innerHTML=`
        <td>
            <img src="${producto.imagen}" width="80">
        </td>

        <td>
            ${producto.titulo}
        </td>

        <td>
            ${producto.precio}
        </td>

        <td>
            ${producto.cantidad}
        </td>

        <td>
            <a href="#" class="borrar-elemento" data-id="${producto.id}">
                X
            </a>
        </td>
        `;

        listaCarrito.appendChild(row);
    });

    sincronizarStorage();
}

function eliminarProducto(e){

    if(e.target.classList.contains('borrar-elemento')){

        const productoId=e.target.getAttribute('data-id');

        articulosCarrito=articulosCarrito.filter(producto=>producto.id!==productoId);

        carritoHTML();
    }
}

function vaciarCarrito(e){

    e.preventDefault();

    articulosCarrito=[];

    limpiarHTML();

    sincronizarStorage();
}

function limpiarHTML(){

    while(listaCarrito.firstChild){
        listaCarrito.removeChild(listaCarrito.firstChild);
    }
}

function sincronizarStorage(){
    localStorage.setItem('carrito',JSON.stringify(articulosCarrito));
}