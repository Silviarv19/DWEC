import { productos } from './productos.js';

import {
    añadirProducto,
    modificarProducto,
    eliminarProducto,
    aumentarStock,
    reducirStock,
    validarStock,
    ponerEnOferta,
    quitarDeOferta,
    consultarProducto,
    buscarPorNombre,
    filtrarPorCategoria,
    filtrarEnOferta,
    filtrarAgotados,
    ordenarPorNombre,
    ordenarPorPrecio
} from './servicio-productos.js';

console.log(añadirProducto(productos, {id: 9, nombre: "jadhgj", categoria: 'Accesorios', precio: 12, stock: 5, enOferta: true}))
// console.log(modificarProducto(productos, 9, categoria = 'Audio'))
console.log(eliminarProducto(productos, 9))