/**
 * Añadir productos nuevos
 *@param {Object[]} productos
 *@param {Object} producto
 *@returns {Object[]} Lista de productos actualizada
 */
export const añadirProducto = (productos, producto) => {
    console.log(productos)
    return [...productos, producto]
};

/**
 * Modifica los datos de un producto existente.
 *@param {Object[]} productos
 *@param {number} id
 *@param {Object} nuevosDatos
 *@returns {Object[]} Lista de productos actualizada
 */
export const modificarProducto = (productos, id, nuevosDatos) => {
    return productos.map((producto) => producto.id === id ? { ...producto, ...nuevosDatos } : producto)
};

/**
 * Elimina un producto de la lista.
 *@param {Object[]} productos
 *@param {number} id
 *@returns {Object[]} Lista de productos actualizada
 */
export const eliminarProducto = (productos, id) => {
    return productos.filter((producto) => producto.id != id)
};

/**
 * Aumenta el stock de un producto.
 *@param {Object[]} productos
 *@param {number} id
 *@param {number} cantidad
 *@returns {Object[]} Lista de productos actualizada
 */
export const aumentarStock = (productos, id, cantidad) => {
    return productos.map((producto) => producto.id == id ? { ...producto, stock: producto.stock + cantidad } : producto)
};

/**
 * Reduce el stock de un producto.
 *@param {Object[]} productos
 *@param {number} id
 *@param {number} cantidad
 *@returns {Object[]} Lista de productos actualizada
 */
export const reducirStock = (productos, id, cantidad) => {
    return productos.map((producto) => producto.id == id ? { ...producto, stock: producto.stock - cantidad } : producto)
};

/**
 * Comprueba que el stock de un producto no sea negativo.
 *@param {Object[]} productos
 *@param {number} id
 *@returns {boolean} Si el stock es válido
 */
export const validarStock = (productos, id) => {
    return (productos.find((producto) => producto.id == id) ?? null)?.stock >= 0
};

/**
 * Pone un producto en oferta.
 *@param {Object[]} productos
 *@param {number} id
 *@returns {Object[]} Lista de productos actualizada
 */
export const ponerEnOferta = (productos, id) => {
    return productos.map((producto) => producto.id === id ? { ...producto, enOferta: true } : producto)
};

/**
 * Quita un producto de las ofertas.
 *@param {Object[]} productos
 *@param {number} id
 *@returns {Object[]} Lista de productos actualizada
 */
export const quitarDeOferta = (productos, id) => {
    return productos.map((producto) => producto.id === id ? { ...producto, enOferta: false } : producto)
};

/**
 * Consulta la ficha de un producto concreto.
 *@param {Object[]} productos
 *@param {number} id
 *@returns {Object|null} Producto encontrado o null
 */
export const consultarProducto = (productos, id) => {
    return productos.find((producto) => producto.id == id) ?? null
};

/**
 * Busca productos por su nombre.
 *@param {Object[]} productos
 *@param {string} nombre
 *@returns {Object[]} Productos encontrados
 */
export const buscarPorNombre = (productos, nombre) => {
    return productos.filter((producto) => producto.nombre.toLowerCase().includes(nombre.toLowerCase()))
};

/**
 * Filtra los productos por categoría.
 *@param {Object[]} productos
 *@param {string} categoria
 *@returns {Object[]} Productos de la categoría indicada
 */
export const filtrarPorCategoria = (productos, categoria) => {
    if (categoria === 'todas') {
        return [...productos];
    }

    return productos.filter((producto) =>
        producto.categoria.toLowerCase() === categoria.toLowerCase()
    );
};


/**
 * Muestra únicamente los productos que están en oferta.
 *@param {Object[]} productos
 *@returns {Object[]} Productos en oferta
 */
export const filtrarEnOferta = (productos) => {
    return productos.filter((producto) => producto.enOferta) //solo devuelve enOferta = true
};

/**
 * Muestra únicamente los productos agotados.
 *@param {Object[]} productos
 *@returns {Object[]} Productos sin stock
 */
export const filtrarAgotados = (productos) => {
    return productos.filter((producto) => producto.stock === 0)
};

/**
 * Ordena los productos alfabéticamente por nombre.
 *@param {Object[]} productos
 *@returns {Object[]} Productos ordenados por nombre
 */
export const ordenarPorNombre = (productos) => {
    return [...productos].sort((a, b) => a.nombre.localeCompare(b.nombre))
};

/**
 * Ordena los productos por precio.
 *@param {Object[]} productos
 *@returns {Object[]} Productos ordenados por precio
 */
export const ordenarPorPrecio = (productos) => {
    return [...productos].sort((a, b) => a.precio - b.precio)
};

export const cambiarOferta = (productos, id) => {
    return productos.map((producto) =>
        producto.id == id
            ? { ...producto, enOferta: !producto.enOferta }
            : producto
    );
};

export const ordenarProductos = (productos, criterio) => {

    if (criterio === 'nombre') {
        return ordenarPorNombre(productos);
    }

    if (criterio === 'precio') {
        return ordenarPorPrecio(productos);
    }

    if (criterio === 'stock') {
        return [...productos].sort((a, b) => a.stock - b.stock);
    }

    return [...productos];
};

export const valorAlmacen = (productos) => {
    return productos.reduce((total, producto) =>
        total + producto.precio * producto.stock, 0
    );
};

export const validarProducto = (producto) => {
    const errores = [];

    if (!producto.nombre.trim()) errores.push('El nombre es obligatorio');
    if (!producto.categoria) errores.push('La categoría es obligatoria');
    if (producto.precio <= 0) errores.push('El precio debe ser mayor que 0');
    if (producto.stock < 0) errores.push('El stock no puede ser negativo');

    return errores;
};