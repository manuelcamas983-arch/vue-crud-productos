import { createRouter, createWebHashHistory } from 'vue-router'
import Inicio from '../views/Inicio.vue'
import Productos from '../views/Productos.vue'
import CrearProducto from '../views/CrearProducto.vue'
import EditarProducto from '../views/EditarProducto.vue'
import Carrito from '../views/Carrito.vue'

const routes = [
  { path: '/', name: 'inicio', component: Inicio },
  { path: '/productos', name: 'productos', component: Productos },
  { path: '/productos/crear', name: 'crear-producto', component: CrearProducto },
  { path: '/productos/:id', name: 'editar-producto', component: EditarProducto },
  { path: '/carrito', name: 'carrito', component: Carrito }
]

const router = createRouter({
  history: createWebHashHistory(),
  routes
})

export default router
