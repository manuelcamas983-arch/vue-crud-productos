<template>
  <div style="max-width:500px;">
    <div class="page-header">
      <h1>Nuevo producto</h1>
      <p>Completa el formulario para agregar un producto.</p>
    </div>

    <div class="card">
      <form @submit.prevent="guardar">
        <div class="form-group">
          <label>Nombre</label>
          <input v-model="producto.nombre" type="text" placeholder="Nombre del producto" required />
        </div>
        <div class="form-group">
          <label>Precio (MXN)</label>
          <input v-model="producto.precio" type="number" min="0" placeholder="0.00" required />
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
          <input v-model="producto.stock" type="number" min="0" placeholder="0" required />
        </div>
        <div class="form-actions">
          <button type="submit" class="btn btn-primary">Guardar</button>
          <router-link to="/productos" class="btn btn-ghost">Cancelar</router-link>
        </div>
      </form>
    </div>
  </div>
</template>

<script setup>
import { ref } from 'vue'
import { useRouter } from 'vue-router'
import { useProductoStore } from '../stores/useProductoStore'

const router = useRouter()
const productoStore = useProductoStore()
const categorias = ['Electrónica', 'Audio', 'Periféricos', 'Accesorios', 'Mobiliario', 'Otros']

const producto = ref({ nombre: '', precio: '', categoria: '', stock: '' })

function guardar() {
  productoStore.crearProducto({ ...producto.value })
  router.push('/productos')
}
</script>
