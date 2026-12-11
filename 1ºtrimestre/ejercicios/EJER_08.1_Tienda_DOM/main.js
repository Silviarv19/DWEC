// main.js — CONECTA la página con el servicio y la vista.
// Cada evento sigue tres pasos:
// 1. Leer los datos de la página.
// 2. Llamar a la función del servicio.
// 3. Actualizar la vista.

import { CATEGORIAS, productos } from './productos.js';

import {
  añadirProducto,
  eliminarProducto,
  cambiarOferta,
  buscarPorNombre,
  filtrarPorCategoria,
  ordenarProductos,
  valorAlmacen,
  validarProducto
} from './servicio-productos.js';

import * as vista from './vista.js';

// --- ELEMENTOS DE LA PÁGINA ---
// Seleccionamos los elementos HTML que vamos a utilizar.

const formulario = document.querySelector('#formulario');
const campoNombre = document.querySelector('#nombre');
const campoCategoria = document.querySelector('#categoria');
const campoPrecio = document.querySelector('#precio');
const campoStock = document.querySelector('#stock');
const campoOferta = document.querySelector('#oferta');
const listaErrores = document.querySelector('#errores');

const buscador = document.querySelector('#buscador');
const filtroCategoria = document.querySelector('#filtro-categoria');
const orden = document.querySelector('#orden');

const resumen = document.querySelector('#resumen');
const cuerpoTabla = document.querySelector('#tabla-productos');

// --- ESTADO DE LA APLICACIÓN ---
// El inventario guarda los productos actuales.
// No modificamos directamente el array original.
let inventario = productos;

// --- ACTUALIZAR LA VISTA ---
// Busca, filtra y ordena los productos antes de mostrarlos.
function actualizarVista() {
  // Primero buscamos por nombre.
  let lista = buscarPorNombre(inventario, buscador.value);

  // Después filtramos por categoría.
  // Si está seleccionada "todas", no hace falta filtrar.
  if (filtroCategoria.value !== 'todas') {
    lista = filtrarPorCategoria(lista, filtroCategoria.value);
  }

  // Ordenamos según el criterio seleccionado.
  lista = ordenarProductos(lista, orden.value);

  // Pintamos la tabla y el resumen.
  vista.pintarTabla(lista, cuerpoTabla);
  vista.pintarResumen(
    lista.length,
    inventario.length,
    valorAlmacen(inventario),
    resumen
  );
}

// --- ARRANQUE DE LA APLICACIÓN ---
// Rellenamos los desplegables y mostramos los productos iniciales.
vista.rellenarSelect(campoCategoria, CATEGORIAS);
vista.rellenarSelect(filtroCategoria, CATEGORIAS);
actualizarVista();

// --- EJERCICIO 1: BUSCAR POR NOMBRE ---
// Cada vez que escribimos, se actualiza la tabla.
buscador.addEventListener('input', actualizarVista);

// --- EJERCICIO 2: FILTRAR POR CATEGORÍA ---
// Cuando cambiamos la categoría, se actualiza la tabla.
filtroCategoria.addEventListener('change', actualizarVista);

// --- EJERCICIO 3: ORDENAR PRODUCTOS ---
// Cuando cambiamos el criterio de orden, se actualiza la tabla.
orden.addEventListener('change', actualizarVista);

// --- EJERCICIO 4: BORRAR Y CAMBIAR OFERTA ---
// Utilizamos un único evento click en toda la tabla.
// Esto se llama delegación de eventos.
cuerpoTabla.addEventListener('click', (evento) => {
  // Comprobamos si hemos pulsado un botón.
  const boton = evento.target.closest('button');

  // Si no hemos pulsado un botón, salimos.
  if (!boton) return;

  // Leemos la acción y el id del botón.
  const accion = boton.dataset.accion;
  const id = boton.dataset.id;

  // Si la acción es borrar, eliminamos el producto.
  if (accion === 'borrar') {
    inventario = eliminarProducto(inventario, id);
  }

  // Si la acción es oferta, cambiamos su estado.
  else if (accion === 'oferta') {
    inventario = cambiarOferta(inventario, id);
  }

  // Volvemos a pintar la tabla y el resumen.
  actualizarVista();
});

// --- EJERCICIO 5: AGREGAR UN PRODUCTO ---
// Escuchamos el envío del formulario.
formulario.addEventListener('submit', (evento) => {
  // Evitamos que la página se recargue.
  evento.preventDefault();

  // Leemos los datos introducidos en el formulario.
  const nuevoProducto = {
    id: Math.max(0, ...inventario.map((producto) => producto.id)) + 1,
    nombre: campoNombre.value.trim(),
    categoria: campoCategoria.value,
    precio: Number(campoPrecio.value),
    stock: Number(campoStock.value),
    enOferta: campoOferta.checked
  };

  // Comprobamos si los datos son correctos.
  const errores = validarProducto(nuevoProducto);

  // Mostramos los errores en la página.
  vista.pintarErrores(errores, listaErrores);

  // Si hay errores, no añadimos el producto.
  if (errores.length > 0) {
    return;
  }

  // Añadimos el producto al inventario.
  inventario = añadirProducto(inventario, nuevoProducto);

  // Limpiamos el formulario.
  formulario.reset();

  // Volvemos a actualizar la vista.
  actualizarVista();
});