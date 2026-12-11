// main.js
// =====================================================================
// Conecta los botones con el servicio y con la vista. Cada ejercicio:
//   1. Lee los datos de la página (inputs, selects).
//   2. Llama a la función del servicio.
//   3. Inserta lo que devuelve con las funciones de la vista.
// =====================================================================

import { productos, CATEGORIAS } from './productos.js';

import {
  valorAlmacen,
  precioMedio,
  productoMasCaro,
  contarPorCategoria,
  productosAgotados,
  productosEnOferta,
  obtenerProductoPorId,
  buscarProductos,
  filtrarPorCategoria,
  ordenarProductos,
  resumenTienda,
  validarProducto,
  agregarProducto,
  eliminarProducto,
  venderProducto,
  reponerStock,
  aplicarDescuento,
  cambiarOferta
} from './servicio-productos.js';

import {
  formatearPrecio,
  crearElemento,
  mostrarLista,
  mostrarPares,
  mostrarTablaPares,
  rellenarSelect,
  marcarResultado,
  pintarTabla,
  filaDe,
  ponerInsignia,
  mostrarMensaje
} from './vista.js';
// El estado de la tienda. Empieza con los productos originales y, cada vez
// que una función del servicio devuelva una lista nueva, la guardaremos aquí.
let inventario = productos;

// Atajo para no repetir document.getElementById(...)
const $ = (id) => document.getElementById(id);

// =====================================================================
// PARTE 1 · MOSTRAR LO QUE DEVUELVEN LAS FUNCIONES
// =====================================================================

// Ejercicio 1 · RESUELTO COMO MODELO
// addEventListener('click', función) ejecuta la función cada vez que se pulsa el botón
$('btn-valor').addEventListener('click', () => {
  const valor = valorAlmacen(inventario);                // 2. llamar al servicio
  $('salida-valor').textContent = formatearPrecio(valor); // 3. insertar lo que devuelve
});

// Ejercicio 2
$('btn-media').addEventListener('click', () => {
  const media = precioMedio(inventario);
  $('salida-media').textContent = formatearPrecio(media);
});

// Ejercicio 3
$('btn-caro').addEventListener('click', () => {
  const producto = productoMasCaro(inventario);

  $('salida-caro').textContent = producto
    ? textoProducto(producto)
    : 'No hay productos';
});

// Ejercicio 4
$('btn-categorias').addEventListener('click', () => {
  const categorias = contarPorCategoria(inventario);

  const textos = Object.entries(categorias).map(
    ([categoria, cantidad]) => `${categoria}: ${cantidad}`
  );

  mostrarLista($('lista-categorias'), textos);
});

// Ejercicio 5
$('btn-agotados').addEventListener('click', () => {
  const agotados = productosAgotados(inventario);

  const nombres = agotados.map(producto => producto.nombre);

  mostrarLista(
    $('lista-agotados'),
    nombres,
    'No hay productos agotados'
  );
});

// Ejercicio 6
$('btn-ofertas').addEventListener('click', () => {
  const ofertas = productosEnOferta(inventario);

  const textos = ofertas.map(textoProducto);

  mostrarLista($('lista-ofertas'), textos);
});

// Ejercicio 7
$('btn-ficha').addEventListener('click', () => {
  const id = $('id-ficha').value;

  const producto = obtenerProductoPorId(inventario, id);

  if (!producto) {
    mostrarPares($('ficha'), [
      ['Error', `No existe ningún producto con id ${id}`]
    ]);
    return;
  }

  const pares = [
    ['Nombre', producto.nombre],
    ['Categoría', producto.categoria],
    ['Precio', formatearPrecio(producto.precio)],
    ['Stock', `${producto.stock} uds.`],
    ['En oferta', producto.enOferta ? 'Sí' : 'No']
  ];

  mostrarPares($('ficha'), pares);
});

// Ejercicio 8
$('btn-buscar').addEventListener('click', () => {
  const texto = $('texto-busqueda').value;

  const resultados = buscarProductos(inventario, texto);

  const textos = resultados.map(textoProducto);

  mostrarLista($('lista-busqueda'), textos);
});

// Ejercicio 9
const selectCategoria = $('select-categoria');

const opcionTodas = crearElemento('option', 'Todas');
opcionTodas.value = 'todas';
selectCategoria.append(opcionTodas);

rellenarSelect(selectCategoria, CATEGORIAS);

$('btn-filtrar').addEventListener('click', () => {
  const categoria = selectCategoria.value;

  const resultados = categoria === 'todas'
    ? inventario
    : filtrarPorCategoria(inventario, categoria);

  mostrarLista(
    $('lista-filtrada'),
    resultados.map(textoProducto)
  );
});

// Ejercicio 10
document.querySelectorAll('.btn-ordenar').forEach(boton => {
  boton.addEventListener('click', () => {
    const campo = boton.dataset.campo;

    const ordenados = ordenarProductos(
      inventario,
      campo
    );

    const textos = ordenados.map(producto => {
      if (campo === 'stock') {
        return `${producto.nombre} (${producto.stock} uds.)`;
      }

      return textoProducto(producto);
    });

    mostrarLista($('lista-ordenada'), textos);
  });
});

// Ejercicio 11
$('btn-resumen').addEventListener('click', () => {
  const resumen = resumenTienda(inventario);

  const traducciones = {
    total: 'Productos',
    unidadesStock: 'Unidades en stock',
    agotados: 'Agotados',
    enOferta: 'En oferta',
    valorAlmacen: 'Valor del almacén',
    precioMedio: 'Precio medio'
  };

  const pares = Object.entries(resumen).map(([clave, valor]) => {
    let resultado = valor;

    if (clave === 'valorAlmacen' || clave === 'precioMedio') {
      resultado = formatearPrecio(valor);
    }

    return [
      traducciones[clave] || clave,
      resultado
    ];
  });

  mostrarTablaPares(
    $('tabla-resumen').querySelector('tbody'),
    pares
  );
});

// Ejercicio 12
rellenarSelect($('alta-categoria'), CATEGORIAS);

$('btn-alta').addEventListener('click', () => {
  const datos = {
    nombre: $('alta-nombre').value.trim(),
    categoria: $('alta-categoria').value,
    precio: Number($('alta-precio').value),
    stock: Number($('alta-stock').value)
  };

  const errores = validarProducto(datos);

  const salida = $('salida-alta');

  if (errores.length > 0) {
    salida.replaceChildren();

    errores.forEach(error => {
      const li = crearElemento('li', error);
      li.classList.add('invalido');
      salida.append(li);
    });

    return;
  }

  inventario = agregarProducto(inventario, datos);

  const nuevoProducto = inventario[inventario.length - 1];

  salida.textContent =
    `Alta correcta: ${nuevoProducto.nombre} con id ${nuevoProducto.id}`;

  marcarResultado(salida, true);

  pintarTabla(inventario);
});


// =====================================================================
// PARTE 2 · MODIFICAR LA TABLA DEL ALMACÉN
// =====================================================================

// Ejercicio 13
pintarTabla(inventario);

// Ejercicio 14
$('btn-marcar-agotados').addEventListener('click', () => {
  marcarAgotados();
});


// Ejercicio 15
$('btn-insignias').addEventListener('click', () => {
  const ofertas = productosEnOferta(inventario);

  ofertas.forEach(producto => {
    ponerInsignia(producto.id, true);
  });
});

// Ejercicio 16

$('btn-eliminar').addEventListener('click', () => {
  const id = $('id-eliminar').value;

  const producto = inventario.find(
    p => String(p.id) === String(id)
  );

  if (!producto) {
    mostrarMensaje(
      `No existe ningún producto con id ${id}`,
      false
    );
    return;
  }

  inventario = eliminarProducto(inventario, id);

  const fila = filaDe(id);

  if (fila) {
    fila.remove();
  }

  mostrarMensaje(`Retirado: ${producto.nombre}`);
});

// Ejercicio 17
function modificarStock(funcionServicio, operacion) {
  const id = $('id-stock').value;
  const cantidad = Number($('cantidad-stock').value);

  const producto = inventario.find(
    p => String(p.id) === String(id)
  );

  if (!producto) {
    mostrarMensaje(`No existe ningún producto con id ${id}`, false);
    return;
  }

  if (!Number.isInteger(cantidad) || cantidad <= 0) {
    mostrarMensaje('Introduce una cantidad válida', false);
    return;
  }

  const nuevoInventario = funcionServicio(
    inventario,
    id,
    cantidad
  );

  if (nuevoInventario === inventario) {
    if (operacion === 'vender') {
      mostrarMensaje(
        `No se pueden vender ${cantidad} uds. de ${producto.nombre} (stock: ${producto.stock})`,
        false
      );
    } else {
      mostrarMensaje('No se ha podido reponer el stock', false);
    }

    return;
  }

  inventario = nuevoInventario;

  const productoActualizado = inventario.find(
    p => String(p.id) === String(id)
  );

  const fila = filaDe(id);

  fila.querySelector('.celda-stock').textContent =
    productoActualizado.stock;

  marcarAgotados();

  mostrarMensaje(
    `${productoActualizado.nombre}: ahora hay ${productoActualizado.stock} uds.`
  );
}

$('btn-vender').addEventListener('click', () => {
  modificarStock(venderProducto, 'vender');
});

$('btn-reponer').addEventListener('click', () => {
  modificarStock(reponerStock, 'reponer');
});

// Ejercicio 18
rellenarSelect($('descuento-categoria'), CATEGORIAS);

$('btn-descuento').addEventListener('click', () => {
  const categoria = $('descuento-categoria').value;
  const porcentaje = Number($('descuento-porcentaje').value);

  const nuevoInventario = aplicarDescuento(
    inventario,
    categoria,
    porcentaje
  );

  if (nuevoInventario === inventario) {
    mostrarMensaje(
      'El porcentaje debe estar entre 1 y 100',
      false
    );
    return;
  }

  inventario = nuevoInventario;

  inventario
    .filter(producto => producto.categoria === categoria)
    .forEach(producto => {
      const fila = filaDe(producto.id);

      if (fila) {
        const celda = fila.querySelector('.celda-precio');

        celda.textContent = formatearPrecio(producto.precio);
        celda.classList.add('rebajado');
      }
    });

  mostrarMensaje(`Descuento del ${porcentaje}% aplicado a ${categoria}`);
});

// Ejercicio 19
$('btn-cambiar-oferta').addEventListener('click', () => {
  const id = $('id-oferta').value;

  const productoAnterior = inventario.find(
    p => String(p.id) === String(id)
  );

  if (!productoAnterior) {
    mostrarMensaje(`No existe ningún producto con id ${id}`, false);
    return;
  }

  inventario = cambiarOferta(inventario, id);

  const productoActualizado = inventario.find(
    p => String(p.id) === String(id)
  );

  ponerInsignia(id, productoActualizado.enOferta);

  mostrarMensaje(
    productoActualizado.enOferta
      ? `${productoActualizado.nombre} está en oferta`
      : `${productoActualizado.nombre} ya no está en oferta`
  );
});


// Ejercicio 20
$('btn-ordenar-tabla').addEventListener('click', () => {
  const campo = $('orden-campo').value;
  const descendente = $('orden-descendente').checked;

  const ordenados = ordenarProductos(
    inventario,
    campo,
    descendente
  );

  const cuerpo = $('tabla-productos').querySelector('tbody');

  ordenados.forEach(producto => {
    const fila = filaDe(producto.id);

    if (fila) {
      cuerpo.append(fila);
    }
  });
});

// Ejercicio 21
$('btn-destacar').addEventListener('click', () => {
  const filas = document.querySelectorAll(
    '#tabla-productos tbody tr'
  );

  filas.forEach(fila => {
    fila.style.backgroundColor = '';
    fila.style.fontWeight = '';
  });

  const producto = productoMasCaro(inventario);

  if (!producto) {
    mostrarMensaje('No hay productos', false);
    return;
  }

  const fila = filaDe(producto.id);

  fila.style.backgroundColor = '#fff3c4';
  fila.style.fontWeight = 'bold';

  mostrarMensaje(
    `El más caro es ${producto.nombre} · ${formatearPrecio(producto.precio)}`
  );
});


// Ejercicio 22
$('btn-restaurar').addEventListener('click', () => {
  inventario = productos;

  pintarTabla(inventario);

  mostrarMensaje(
    'Tabla restaurada con los productos originales'
  );
});