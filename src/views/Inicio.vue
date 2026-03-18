<template>
  <div class="inicio">
    <h1>Bienvenido a ShopVue</h1>
    <p class="sub">Administra tu catálogo de productos y arma tu carrito de compras.</p>

    <div class="stats">
      <div class="stat card">
        <p class="stat-label">Productos</p>
        <p class="stat-num">{{ productoStore.totalProductos }}</p>
      </div>
      <div class="stat card">
        <p class="stat-label">En carrito</p>
        <p class="stat-num">{{ carritoStore.totalArticulos }}</p>
      </div>
      <div class="stat card">
        <p class="stat-label">Total carrito</p>
        <p class="stat-num">${{ carritoStore.totalPrecio.toLocaleString('es-MX') }}</p>
      </div>
    </div>

    <div class="actions">
      <router-link to="/productos" class="btn btn-primary">Ver productos</router-link>
      <router-link to="/productos/crear" class="btn btn-ghost">+ Nuevo producto</router-link>
    </div>
  </div>
</template>

<script setup>
import { useProductoStore } from '../stores/useProductoStore'
import { useCarritoStore } from '../stores/useCarritoStore'
const productoStore = useProductoStore()
const carritoStore = useCarritoStore()
</script>

<style scoped>
.inicio { max-width: 600px; padding-top: 20px; }
h1 { font-size: 26px; margin-bottom: 8px; }
.sub { color: #888; margin-bottom: 32px; }
.stats { display: grid; grid-template-columns: repeat(3, 1fr); gap: 14px; margin-bottom: 28px; }
.stat { text-align: center; }
.stat-label { font-size: 12px; color: #888; margin-bottom: 6px; }
.stat-num { font-size: 24px; font-weight: 700; color: #6366f1; }
.actions { display: flex; gap: 10px; }
.actions .btn { padding: 9px 20px; }
@media (max-width: 500px) { .stats { grid-template-columns: 1fr; } .actions { flex-direction: column; } }
</style>
