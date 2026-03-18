import { defineStore } from 'pinia'
import { useProductoStore } from './useProductoStore'

function cargarCarrito() {
  try {
    const datos = localStorage.getItem('carrito')
    return datos ? JSON.parse(datos) : []
  } catch { return [] }
}

export const useCarritoStore = defineStore('carrito', {
  state: () => ({
    carrito: cargarCarrito()
  }),

  getters: {
    totalArticulos: (state) => state.carrito.length,
    totalPrecio: (state) => state.carrito.reduce((sum, p) => sum + p.precio, 0)
  },

  actions: {
    guardar() {
      localStorage.setItem('carrito', JSON.stringify(this.carrito))
    },

    agregarAlCarrito(producto) {
      const yaExiste = this.carrito.find(p => p.id === producto.id)
      if (yaExiste) return

      const productoStore = useProductoStore()
      const enInventario = productoStore.obtenerProductoPorId(producto.id)

      if (enInventario && enInventario.stock > 0) {
        productoStore.reducirStock(producto.id)
        this.carrito.push({ ...producto })
        this.guardar()
      }
    },

    eliminarDelCarrito(id) {
      // Al quitar del carrito, devuelve el stock
      const productoStore = useProductoStore()
      productoStore.aumentarStock(id)
      this.carrito = this.carrito.filter(p => p.id !== id)
      this.guardar()
    },

    vaciarCarrito() {
      // Al vaciar, devuelve el stock de cada producto
      const productoStore = useProductoStore()
      this.carrito.forEach(p => productoStore.aumentarStock(p.id))
      this.carrito = []
      this.guardar()
    },

    confirmarPedido() {
      // Al confirmar, el stock ya fue descontado, solo limpia el carrito
      this.carrito = []
      this.guardar()
    }
  }
})
