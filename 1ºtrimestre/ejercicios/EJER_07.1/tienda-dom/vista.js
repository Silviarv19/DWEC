// vista.js
// =====================================================================
// FUNCIONES DE LA VISTA
// Solo saben pintar en la página: no calculan nada sobre los productos
// (eso lo hace el servicio) y ninguna usa la variable inventario.
//
// Las firmas ya están escritas. Programa cada función cuando la necesites
// en main.js. Puedes añadir más si lo ves útil.
// =====================================================================

/**
 * Da formato de euros a un número: 4435.73 → "4435,73 €".
 * (Se entrega hecha: toLocaleString con estilo 'currency' pone la coma
 * decimal, dos decimales y el símbolo del euro.)
 * @param {number} numero
 * @returns {string}
 */
export const formatearPrecio = (numero) =>
  numero.toLocaleString('es-ES', { style: 'currency', currency: 'EUR' });

/**
 * Crea un elemento con un texto dentro, sin insertarlo en la página.
 * @param {string} etiqueta  'li', 'td', 'option', 'span'…
 * @param {string|number} texto
 * @returns {HTMLElement}
 */
export const crearElemento = (etiqueta, texto) => {
  const elemento = document.createElement(etiqueta);
  elemento.textContent = texto;
  return elemento;
};

/**
 * Sustituye el contenido de una lista (<ul> u <ol>) por un <li> por cada texto.
 * Si no hay textos, muestra un único <li> con el mensaje de vacío.
 * @param {HTMLElement} lista
 * @param {string[]} textos
 * @param {string} [mensajeVacio='Sin resultados']
 */
export const mostrarLista = (
  lista,
  textos,
  mensajeVacio = 'Sin resultados'
) => {
  lista.replaceChildren();

  if (!textos || textos.length === 0) {
    lista.append(crearElemento('li', mensajeVacio));
    return;
  }

  textos.forEach(texto => {
    lista.append(crearElemento('li', texto));
  });
};

/**
 * Rellena un <dl> con parejas [término, definición]: un <dt> y un <dd> por pareja.
 * @param {HTMLElement} dl
 * @param {Array<[string, string]>} pares
 */
export const mostrarPares = (dl, pares) => {
  dl.replaceChildren();

  pares.forEach(([termino, definicion]) => {
    dl.append(
      crearElemento('dt', termino),
      crearElemento('dd', definicion)
    );
  });
};


/**
 * Rellena el <tbody> de una tabla de dos columnas con parejas [clave, valor].
 * @param {HTMLTableSectionElement} cuerpo
 * @param {Array<[string, string|number]>} pares
 */
export const mostrarTablaPares = (cuerpo, pares) => {
  cuerpo.replaceChildren();

  pares.forEach(([clave, valor]) => {
    const fila = cuerpo.insertRow();

    fila.insertCell().textContent = clave;
    fila.insertCell().textContent = valor;
  });
};

/**
 * Añade a un <select> una <option> por cada valor (texto y value iguales).
 * @param {HTMLSelectElement} select
 * @param {string[]} valores
 */
export const rellenarSelect = (select, valores) => {
  select.replaceChildren();

  valores.forEach(valor => {
    const opcion = crearElemento('option', valor);
    opcion.value = valor;
    select.append(opcion);
  });
};

/**
 * Marca un elemento como correcto (clase .valido) o como error (clase .invalido).
 * @param {HTMLElement} elemento
 * @param {boolean} esCorrecto
 */
export const marcarResultado = (elemento, esCorrecto) => {
  elemento.classList.remove('valido', 'invalido');

  elemento.classList.add(
    esCorrecto ? 'valido' : 'invalido'
  );
};
// =====================================================================
// TABLA DEL ALMACÉN (parte 2)
// =====================================================================

/**
 * Crea la fila <tr> de un producto, con:
 *   - el atributo data-id="<id del producto>"
 *   - cinco <td>: id, nombre, categoría, precio con formato y stock
 *   - las clases celda-nombre, celda-precio y celda-stock en sus celdas
 * @param {Object} producto
 * @returns {HTMLTableRowElement}
 */
export const crearFila = (producto) => {
  const fila = document.createElement('tr');

  fila.dataset.id = producto.id;

  const celdaId = crearElemento('td', producto.id);

  const celdaNombre = crearElemento('td', producto.nombre);
  celdaNombre.classList.add('celda-nombre');

  const celdaCategoria = crearElemento(
    'td',
    producto.categoria
  );

  const celdaPrecio = crearElemento(
    'td',
    formatearPrecio(producto.precio)
  );
  celdaPrecio.classList.add('celda-precio');

  const celdaStock = crearElemento('td', producto.stock);
  celdaStock.classList.add('celda-stock');

  fila.append(
    celdaId,
    celdaNombre,
    celdaCategoria,
    celdaPrecio,
    celdaStock
  );

  return fila;
};


/**
 * Sustituye todas las filas del <tbody> de #tabla-productos por las de los productos recibidos.
 * @param {Object[]} productos
 */
export const pintarTabla = (productos) => {
  const cuerpo = document.querySelector(
    '#tabla-productos tbody'
  );

  cuerpo.replaceChildren();

  productos.forEach(producto => {
    cuerpo.append(crearFila(producto));
  });
};


/**
 * Devuelve la fila de un producto o null si no está en la tabla.
 * Pista: selector de atributo  tr[data-id="3"]
 * @param {number|string} id
 * @returns {HTMLTableRowElement|null}
 */
export const filaDe = (id) => {
  return document.querySelector(
    `#tabla-productos tbody tr[data-id="${id}"]`
  );
};

/**
 * Pone o quita la insignia <span class="insignia">Oferta</span>
 * en la celda del nombre de un producto. Nunca debe quedar duplicada.
 * @param {number|string} id
 * @param {boolean} enOferta
 */
export const ponerInsignia = (id, enOferta) => {
  const fila = filaDe(id);

  if (!fila) return;

  const celda = fila.querySelector('.celda-nombre');
  const insigniaExistente = celda.querySelector('.insignia');

  if (enOferta && !insigniaExistente) {
    const insignia = crearElemento('span', 'Oferta');
    insignia.classList.add('insignia');
    celda.append(insignia);
  }

  if (!enOferta && insigniaExistente) {
    insigniaExistente.remove();
  }
};


/**
 * Escribe un mensaje en #mensaje-tabla y lo marca como correcto o como error.
 * @param {string} texto
 * @param {boolean} [esCorrecto=true]
 */
export const mostrarMensaje = (
  texto,
  esCorrecto = true
) => {
  const mensaje = document.getElementById('mensaje-tabla');

  mensaje.textContent = texto;

  mensaje.classList.remove('valido', 'invalido');

  mensaje.classList.add(
    esCorrecto ? 'valido' : 'invalido'
  );
};
