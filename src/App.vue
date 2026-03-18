<template>
  <div id="layout">
    <nav class="navbar">
      <div class="navbar-inner">
        <router-link to="/" class="brand">ShopVue</router-link>
        <div class="nav-links">
          <router-link to="/" class="nav-link">Inicio</router-link>
          <router-link to="/productos" class="nav-link">Productos</router-link>
          <router-link to="/carrito" class="nav-link">
            Carrito
            <span v-if="carritoStore.totalArticulos > 0" class="badge">
              {{ carritoStore.totalArticulos }}
            </span>
          </router-link>
        </div>
      </div>
    </nav>
    <main><router-view /></main>
    <footer class="footer"><p>Vue 3 · Pinia · Vue Router</p></footer>
  </div>
</template>

<script setup>
import { useCarritoStore } from './stores/useCarritoStore'
const carritoStore = useCarritoStore()
</script>

<style scoped>
#layout { display: flex; flex-direction: column; min-height: 100vh; }
.navbar { background: #1a1a1a; border-bottom: 1px solid #2a2a2a; position: sticky; top: 0; z-index: 100; }
.navbar-inner { max-width: 1000px; margin: 0 auto; padding: 0 20px; height: 54px; display: flex; align-items: center; justify-content: space-between; }
.brand { font-size: 17px; font-weight: 700; color: #eeeeee; text-decoration: none; }
.nav-links { display: flex; gap: 4px; }
.nav-link { padding: 5px 12px; border-radius: 6px; color: #888; font-size: 14px; text-decoration: none; display: flex; align-items: center; gap: 6px; transition: color 0.15s, background 0.15s; }
.nav-link:hover, .nav-link.router-link-active { color: #eee; background: #222; }
.badge { background: #6366f1; color: white; font-size: 11px; font-weight: 700; width: 18px; height: 18px; border-radius: 50%; display: flex; align-items: center; justify-content: center; }
.footer { border-top: 1px solid #2a2a2a; padding: 16px; text-align: center; color: #555; font-size: 13px; }
</style>
