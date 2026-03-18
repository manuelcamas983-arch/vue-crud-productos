import { defineStore } from 'pinia'

const PRODUCTOS_DEFAULT = [
  { id: 1, nombre: 'Laptop Pro 15"', precio: 18500, categoria: 'Electrónica', stock: 12 },
  { id: 2, nombre: 'Auriculares Bluetooth', precio: 1299, categoria: 'Audio', stock: 34 },
  { id: 3, nombre: 'Monitor 27" 4K', precio: 7800, categoria: 'Electrónica', stock: 8 },
  { id: 4, nombre: 'Teclado Mecánico RGB', precio: 2100, categoria: 'Periféricos', stock: 20 },
  { id: 5, nombre: 'Mouse Ergonómico', precio: 850, categoria: 'Periféricos', stock: 45 },
  { id: 6, nombre: 'Webcam Full HD', precio: 1450, categoria: 'Accesorios', stock: 18 },
]

function cargar() {
  try {
    const datos = localStorage.getItem('productos')
    return datos ? JSON.parse(datos) : PRODUCTOS_DEFAULT
  } catch { return PRODUCTOS_DEFAULT }
}

function cargarNextId() {
  try {
    const id = localStorage.getItem('nextId')
    return id ? Number(id) : 7
  } catch { return 7 }
}

export const useProductoStore = defineStore('productos', {
  state: () => ({
    productos: cargar(),
    nextId: cargarNextId()
  }),

  getters: {
    obtenerProductoPorId: (state) => (id) => {
      return state.productos.find(p => p.id === Number(id))
    },
    totalProductos: (state) => state.productos.length
  },

  actions: {
    guardar() {
      localStorage.setItem('productos', JSON.stringify(this.productos))
      localStorage.setItem('nextId', String(this.nextId))
    },

    crearProducto(producto) {
      this.productos.push({
        ...producto,
        id: this.nextId++,
        precio: Number(producto.precio),
        stock: Number(producto.stock)
      })
      this.guardar()
    },

    actualizarProducto(id, datos) {
      const index = this.productos.findIndex(p => p.id === Number(id))
      if (index !== -1) {
        this.productos[index] = {
          ...this.productos[index],
          ...datos,
          id: Number(id),
          precio: Number(datos.precio),
          stock: Number(datos.stock)
        }
        this.guardar()
      }
    },

    eliminarProducto(id) {
      this.productos = this.productos.filter(p => p.id !== Number(id))
      this.guardar()
    },

    reducirStock(id) {
      const producto = this.productos.find(p => p.id === Number(id))
      if (producto && producto.stock > 0) {
        producto.stock--
        this.guardar()
      }
    },

    aumentarStock(id) {
      const producto = this.productos.find(p => p.id === Number(id))
      if (producto) {
        producto.stock++
        this.guardar()
      }
    }
  }
})
