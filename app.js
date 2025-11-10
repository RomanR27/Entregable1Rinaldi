// === Simulador de E-commerce ===

// Constantes y variables iniciales
const productos = [
{ id: 1, nombre: "Botines", precio: 150000 },
{ id: 2, nombre: "Ojotas", precio: 65000 },
{ id: 3, nombre: "Botas", precio: 120000 },
{ id: 4, nombre: "Zapatillas", precio: 100000 },
{ id: 5, nombre: "Crocs", precio: 80000 },
{ id: 6, nombre: "Tacos", precio: 160000},
{ id: 7, nombre: "Sandalias", precio: 50000}
];

let clientes = [];
let carrito = [];
let total = 0;

// === Funciones principales ===

// Función 1: Mostrar lista de productos
function mostrarProductos() {
  console.log("=== Productos Disponibles ===");
  productos.forEach((prod) => {
    console.log(`${prod.id} - ${prod.nombre} ($${prod.precio})`);
  });
}

// Función 2: Agregar producto al carrito
function agregarAlCarrito() {
  let idSeleccionado = parseInt(prompt("Ingresa el ID del producto que deseas agregar:"));
  let producto = productos.find((p) => p.id === idSeleccionado);

  if (producto) {
    carrito.push(producto);
    total += producto.precio;
    alert(`${producto.nombre} fue agregado al carrito.`);
  } else {
    alert("❌ Producto no encontrado. Intenta nuevamente, gracias.");
  }
}

// Función 3: Mostrar resumen del carrito
function mostrarCarrito() {
  if (carrito.length === 0) {
    alert("Tu carrito está vacío.");
    return;
  }

  console.log("=== Tu Carrito ===");
  carrito.forEach((item, i) => {
    console.log(`${i + 1}. ${item.nombre} - $${item.precio}`);
  });
  console.log(`Total: $${total}`);
  alert(`Tenes ${carrito.length} producto/s en tu carrito.\nTotal: $${total}`);
}

// Función 4: Confirmar compra
function confirmarCompra() {
  if (carrito.length === 0) {
    alert("No hay productos en el carrito para comprar.");
    return;
  }

  let confirmar = confirm(`¿Queres terminar la compra por $${total}?`);

  if (confirmar) {
    alert("✅ ¡Gracias por tu compra!");
    console.log("Compra realizada con éxito. Total pagado: $" + total);
    carrito = [];
    total = 0;
  } else {
    alert("🛒 Tu compra fue cancelada.");
  }
}

// Función 5: Registrar nombre del cliente
function registrarCliente() {
  let nombre = prompt("Por favor, ingresa tu nombre para empezar:");
  if (nombre) {
    clientes.push(nombre);
    alert(`¡Bienvenido/a, ${nombre}!`);
  } else {
    alert("No ingresaste un nombre, continuaremos como invitado/a.");
  }
}

// === Flujo principal del simulador ===
alert("Bienvenido/a al simulador de E-commerce de Zapatería 👟");
registrarCliente();

let continuar = true;

while (continuar) {
  mostrarProductos();
  agregarAlCarrito();

  let seguir = confirm("¿Deseas agregar otro producto?");
  if (!seguir) {
    mostrarCarrito();
    confirmarCompra();
    continuar = confirm("¿Deseas iniciar una nueva compra?");
  }
}

alert("Gracias por usar mi simulador E-commerce de Zapatería 👟.");
