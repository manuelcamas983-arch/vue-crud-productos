<template>
  <div>
    <div class="page-header" style="display:flex;align-items:center;justify-content:space-between;flex-wrap:wrap;gap:12px;">
      <div>
        <h1>Productos</h1>
        <p>{{ productoStore.totalProductos }} registrados</p>
      </div>
      <router-link to="/productos/crear" class="btn btn-primary">+ Nuevo</router-link>
    </div>

    <!-- v-if: sin productos -->
    <div v-if="productoStore.productos.length === 0" class="empty-state">
      <div class="icon">📦</div>
      <p>No hay productos registrados.</p>
      <router-link to="/productos/crear" class="btn btn-primary" style="display:inline-block;margin-top:14px;">Crear uno</router-link>
    </div>

    <!-- v-else: hay productos -->
    <table v-else class="tabla">
      <thead>
        <tr>
          <th>Nombre</th>
          <th>Precio</th>
          <th>Categoría</th>
          <th>Stock</th>
          <th>Acciones</th>
        </tr>
      </thead>
      <tbody>
        <!-- v-for: lista de productos -->
        <tr v-for="producto in productoStore.productos" :key="producto.id">
          <td>{{ producto.nombre }}</td>
          <td>${{ producto.precio.toLocaleString('es-MX') }}</td>
          <td>{{ producto.categoria }}</td>
          <td>
            <span :class="['stock-badge', producto.stock === 0 ? 'sin-stock' : producto.stock < 5 ? 'poco-stock' : 'con-stock']">
              {{ producto.stock === 0 ? 'Sin stock' : producto.stock }}
            </span>
          </td>
          <td class="acciones">
            <button
              class="btn btn-success"
              @click="agregar(producto)"
              :disabled="producto.stock === 0"
              :title="producto.stock === 0 ? 'Sin stock disponible' : 'Agregar al carrito'"
            >🛒</button>
            <router-link :to="`/productos/${producto.id}`" class="btn btn-ghost">✏️</router-link>
            <button class="btn btn-danger" @click="eliminar(producto.id)">🗑️</button>
          </td>
        </tr>
      </tbody>
    </table>

    <div v-if="notif" class="notif">{{ notif }}</div>
  </div>
</template>

<script setup>
import { ref } from 'vue'
import { useProductoStore } from '../stores/useProductoStore'
import { useCarritoStore } from '../stores/useCarritoStore'

const productoStore = useProductoStore()
const carritoStore = useCarritoStore()
const notif = ref('')

function agregar(producto) {
  if (producto.stock === 0) {
    mostrarNotif('Sin stock disponible')
    return
  }
  const yaEsta = carritoStore.carrito.find(p => p.id === producto.id)
  if (yaEsta) {
    mostrarNotif('Ya está en el carrito')
  } else {
    carritoStore.agregarAlCarrito(producto)
    mostrarNotif('Agregado al carrito ✓')
  }
}

function eliminar(id) {
  if (confirm('¿Eliminar este producto?')) {
    productoStore.eliminarProducto(id)
    mostrarNotif('Producto eliminado')
  }
}

function mostrarNotif(msg) {
  notif.value = msg
  setTimeout(() => { notif.value = '' }, 2000)
}
</script>

<style scoped>
.tabla { width: 100%; border-collapse: collapse; }
.tabla th { text-align: left; font-size: 12px; color: #888; text-transform: uppercase; letter-spacing: 0.05em; padding: 10px 12px; border-bottom: 1px solid #2a2a2a; }
.tabla td { padding: 12px; border-bottom: 1px solid #1f1f1f; font-size: 14px; }
.tabla tr:hover td { background: #1a1a1a; }
.acciones { display: flex; gap: 6px; }
.acciones .btn { padding: 5px 10px; font-size: 13px; }
.acciones .btn:disabled { opacity: 0.35; cursor: not-allowed; }

.stock-badge { padding: 3px 10px; border-radius: 20px; font-size: 12px; font-weight: 600; }
.con-stock { background: rgba(34,197,94,0.12); color: #22c55e; }
.poco-stock { background: rgba(251,146,60,0.12); color: #fb923c; }
.sin-stock { background: rgba(239,68,68,0.12); color: #ef4444; }

.notif { position: fixed; bottom: 20px; left: 50%; transform: translateX(-50%); background: #1a1a1a; border: 1px solid #2a2a2a; border-left: 3px solid #6366f1; color: #eee; padding: 10px 18px; border-radius: 8px; font-size: 14px; z-index: 300; }
</style>
