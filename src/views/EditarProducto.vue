<template>
  <div style="max-width:500px;">
    <div class="page-header">
      <h1>Editar producto</h1>
      <p>Modifica los datos del producto.</p>
    </div>

    <!-- v-if: no encontrado -->
    <div v-if="!productoEncontrado" class="empty-state">
      <div class="icon">🔍</div>
      <p>Producto no encontrado.</p>
      <router-link to="/productos" class="btn btn-ghost" style="display:inline-block;margin-top:14px;">Volver</router-link>
    </div>

    <!-- v-else: encontrado -->
    <div v-else class="card">
      <form @submit.prevent="guardar">
        <div class="form-group">
          <label>Nombre</label>
          <input v-model="producto.nombre" type="text" required />
        </div>
        <div class="form-group">
          <label>Precio (MXN)</label>
          <input v-model="producto.precio" type="number" min="0" required />
        </div>
        <div class="form-group">
          <label>Categoría</label>
          <select v-model="producto.categoria" required>
            <option value="" disabled>Seleccionar...</option>
            <option v-for="cat in categorias" :key="cat" :value="cat">{{ cat }}</option>
          </select>
        </div>
        <div class="form-group">
          <label>Stock</label>
          <input v-model="producto.stock" type="number" min="0" required />
        </div>
        <div class="form-actions">
          <button type="submit" class="btn btn-primary">Actualizar</button>
          <router-link to="/productos" class="btn btn-ghost">Cancelar</router-link>
        </div>
      </form>
    </div>
  </div>
</template>

<script setup>
import { ref, computed } from 'vue'
import { useRoute, useRouter } from 'vue-router'
import { useProductoStore } from '../stores/useProductoStore'

const route = useRoute()
const router = useRouter()
const productoStore = useProductoStore()
const categorias = ['Electrónica', 'Audio', 'Periféricos', 'Accesorios', 'Mobiliario', 'Otros']

const original = productoStore.obtenerProductoPorId(route.params.id)
const productoEncontrado = computed(() => !!original)
const producto = ref(original ? { ...original } : { nombre: '', precio: '', categoria: '', stock: '' })

function guardar() {
  productoStore.actualizarProducto(route.params.id, { ...producto.value })
  router.push('/productos')
}
</script>
