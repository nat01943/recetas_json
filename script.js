let recetas = JSON.parse(localStorage.getItem("recetas")) || [

{
id: 1,
nombre: "Hamburguesa",
categoria: "Comida rápida",
tiempo: 20,
imagen: "imagenes/hamburguesa.png"
},

{
id: 2,
nombre: "Pizza",
categoria: "Italiana",
tiempo: 30,
imagen: "imagenes/pizza.png"
},

{
id: 3,
nombre: "Pastel de Chocolate",
categoria: "Postres",
tiempo: 50,
imagen: "imagenes/pastel.png"
},

{
id: 4,
nombre: "Frappé de Fresa",
categoria: "Bebidas",
tiempo: 10,
imagen: "imagenes/frappe.png"
},

{
id: 5,
nombre: "Ensalada César",
categoria: "Comida saludable",
tiempo: 15,
imagen: "imagenes/ensalada.png"
},

{
id: 6,
nombre: "Tacos al Pastor",
categoria: "Platillos típicos",
tiempo: 25,
imagen: "imagenes/tacos.png"
},

{
id: 7,
nombre: "Sushi",
categoria: "Restaurantes favoritos",
tiempo: 40,
imagen: "imagenes/sushi.png"
},

{
id: 8,
nombre: "Limonada",
categoria: "Bebidas",
tiempo: 5,
imagen: "imagenes/limonada.png"
},

{
id: 9,
nombre: "Hot Cakes",
categoria: "Postres",
tiempo: 18,
imagen: "imagenes/hotcakes.png"
},

{
id: 10,
nombre: "Pollo Asado",
categoria: "Comida saludable",
tiempo: 35,
imagen: "imagenes/pollo.png"
},

{
id: 11,
nombre: "Boneless",
categoria: "Restaurantes favoritos",
tiempo: 25,
imagen: "imagenes/boneless.png"
},

{
id: 12,
nombre: "Lasaña",
categoria: "Restaurantes favoritos",
tiempo: 45,
imagen: "imagenes/lasaña.png"
},

{
id: 13,
nombre: "Tamales",
categoria: "Platillos típicos",
tiempo: 90,
imagen: "imagenes/tamales.png"
},

{
id: 14,
nombre: "Pozole",
categoria: "Platillos típicos",
tiempo: 60,
imagen: "imagenes/pozole.png"
}

];

// Mostrar recetas
function mostrarRecetas(){
let contenedor =
document.getElementById("contenedor");
contenedor.innerHTML = "";
recetas.forEach(receta => {
    
contenedor.innerHTML += `
<div class="card">
<h2>${receta.nombre}</h2>
<p>
<strong>Categoría:</strong>
${receta.categoria}
</p>
<p>
<strong>Tiempo:</strong>
${receta.tiempo} minutos
</p>
<img src="${receta.imagen}">
<br><br>
<button onclick="editarReceta(${receta.id})">
Editar
</button>
<button onclick="eliminarReceta(${receta.id})">
Eliminar
</button>
</div>
`;
});
}
mostrarRecetas();

// Agregar recetas
function agregarReceta(){
let nombre =
document.getElementById("nombre").value;
let categoria =
document.getElementById("categoria").value;
let tiempo =
document.getElementById("tiempo").value;
let imagen =
document.getElementById("imagen").value;
let nueva = {
        
id: recetas.length + 1,
nombre: nombre,
categoria: categoria,
tiempo: tiempo,
imagen: imagen
};
recetas.push(nueva);
guardarDatos();
mostrarRecetas();
limpiarFormulario();
}

// Guardar información
function guardarDatos(){
localStorage.setItem(
"recetas",
JSON.stringify(recetas)
);
}

// Limpiar formulario
function limpiarFormulario(){
document.getElementById("nombre").value = "";
document.getElementById("categoria").value = "";
document.getElementById("tiempo").value = "";
document.getElementById("imagen").value = "";
}

// Eliminar
function eliminarReceta(id){
    recetas = recetas.filter(
    receta => receta.id != id
    );
    
    guardarDatos();
    mostrarRecetas();
    }

// Buscar recetas
function buscarReceta(){
let texto =
document.getElementById("buscar")
.value
.toLowerCase();
let categoria =
document.getElementById("filtroCategoria")
.value;
let resultado = recetas.filter(receta => {
let coincideNombre =
receta.nombre.toLowerCase().includes(texto);
let coincideCategoria =
categoria === "" ||
receta.categoria === categoria;
return coincideNombre && coincideCategoria;
});
mostrarBusqueda(resultado);
}

// Mostrar busqueda 
function mostrarBusqueda(lista){
    let contenedor =
    document.getElementById("contenedor");
    contenedor.innerHTML = "";
    lista.forEach(receta => {
    contenedor.innerHTML += `
    <div class="card">
    <h2>${receta.nombre}</h2>
    <p>${receta.categoria}</p>
    <img src="${receta.imagen}">
    </div>
    
    `;
    });
    }

// Editar recetas
function editarReceta(id){
    let receta = recetas.find(r => r.id == id);
    let nuevoNombre =
    prompt("Nuevo nombre", receta.nombre);
    let nuevaCategoria =
    prompt("Nueva categoría", receta.categoria);
    let nuevoTiempo =
    prompt("Nuevo tiempo", receta.tiempo);
    receta.nombre = nuevoNombre;
    receta.categoria = nuevaCategoria;
    receta.tiempo = nuevoTiempo;
    guardarDatos();
    mostrarRecetas();
    }