# vue-crud-productos

SPA con CRUD completo de productos usando **Vue 3**, **Pinia** y **Vue Router**.

## Características

- ✅ CRUD completo de productos
- ✅ Carrito de compras con total acumulado
- ✅ Estado global con Pinia (2 stores)
- ✅ Navegación SPA con Vue Router
- ✅ Uso de `v-for`, `v-if`, `v-model`
- ✅ Diseño responsive

## Instalación

```bash
npm install
npm run dev
```

## Build para producción

```bash
npm run build
```

Sube el contenido de la carpeta `dist/` a la rama `gh-pages` de tu repositorio.

## Rutas

| Ruta | Vista |
|------|-------|
| `/` | Inicio |
| `/productos` | Lista de productos |
| `/productos/crear` | Formulario crear |
| `/productos/:id` | Formulario editar |
| `/carrito` | Carrito de compras |
