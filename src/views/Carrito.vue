<template>
  <div>
    <div class="page-header" style="display:flex;align-items:center;justify-content:space-between;flex-wrap:wrap;gap:12px;">
      <div>
        <h1>Carrito</h1>
        <p>{{ carritoStore.totalArticulos }} artículo(s)</p>
      </div>
      <button v-if="carritoStore.carrito.length > 0" class="btn btn-danger" @click="vaciar">
        Vaciar carrito
      </button>
    </div>

    <!-- v-if: vacío -->
    <div v-if="carritoStore.carrito.length === 0" class="empty-state">
      <div class="icon">🛒</div>
      <p>Tu carrito está vacío.</p>
      <router-link to="/productos" class="btn btn-primary" style="display:inline-block;margin-top:14px;">Ver productos</router-link>
    </div>

    <!-- v-else: con productos -->
    <div v-else class="cart-layout">
      <table class="tabla">
        <thead>
          <tr>
            <th>Producto</th>
            <th>Precio</th>
            <th>Quitar</th>
          </tr>
        </thead>
        <tbody>
          <!-- v-for: items del carrito -->
          <tr v-for="producto in carritoStore.carrito" :key="producto.id">
            <td>{{ producto.nombre }}</td>
            <td>${{ producto.precio.toLocaleString('es-MX') }}</td>
            <td>
              <button class="btn btn-danger" style="padding:4px 10px;font-size:13px;" @click="carritoStore.eliminarDelCarrito(producto.id)">
                Eliminar
              </button>
            </td>
          </tr>
        </tbody>
      </table>

      <div class="resumen card">
        <h3>Resumen</h3>
        <div v-for="p in carritoStore.carrito" :key="p.id" class="resumen-row">
          <span>{{ p.nombre }}</span>
          <span>${{ p.precio.toLocaleString('es-MX') }}</span>
        </div>
        <div class="total-row">
          <span>Total</span>
          <span class="total">${{ carritoStore.totalPrecio.toLocaleString('es-MX') }}</span>
        </div>
        <button class="btn btn-primary" style="width:100%;margin-top:14px;" @click="confirmar">
          Confirmar pedido
        </button>
      </div>
    </div>

    <div v-if="notif" class="notif">{{ notif }}</div>
  </div>
</template>

<script setup>
import { ref } from 'vue'
import { useCarritoStore } from '../stores/useCarritoStore'

const carritoStore = useCarritoStore()
const notif = ref('')

function vaciar() {
  // Vaciar devuelve el stock
  carritoStore.vaciarCarrito()
  mostrarNotif('Carrito vaciado')
}

function confirmar() {
  const total = carritoStore.totalPrecio.toLocaleString('es-MX')
  // Confirmar NO devuelve el stock, la compra fue realizada
  carritoStore.confirmarPedido()
  mostrarNotif(`¡Pedido confirmado por $${total}! 🎉`)
}

function mostrarNotif(msg) {
  notif.value = msg
  setTimeout(() => { notif.value = '' }, 3000)
}
</script>

<style scoped>
.cart-layout { display: grid; grid-template-columns: 1fr 280px; gap: 20px; align-items: start; }
.tabla { width: 100%; border-collapse: collapse; }
.tabla th { text-align: left; font-size: 12px; color: #888; text-transform: uppercase; letter-spacing: 0.05em; padding: 10px 12px; border-bottom: 1px solid #2a2a2a; }
.tabla td { padding: 12px; border-bottom: 1px solid #1f1f1f; font-size: 14px; }
.resumen h3 { font-size: 15px; margin-bottom: 16px; }
.resumen-row { display: flex; justify-content: space-between; font-size: 13px; color: #888; padding: 5px 0; }
.total-row { display: flex; justify-content: space-between; font-weight: 600; padding-top: 12px; margin-top: 8px; border-top: 1px solid #2a2a2a; }
.total { color: #6366f1; font-size: 18px; }
.notif { position: fixed; bottom: 20px; left: 50%; transform: translateX(-50%); background: #1a1a1a; border: 1px solid #2a2a2a; border-left: 3px solid #22c55e; color: #eee; padding: 10px 18px; border-radius: 8px; font-size: 14px; z-index: 300; }
@media (max-width: 700px) { .cart-layout { grid-template-columns: 1fr; } }
</style>
