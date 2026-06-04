# appVue
# ProjectFlow

Aplicación SaaS de gestión de proyectos y tareas desarrollada con Vue 3, TypeScript y Pinia.

El objetivo principal de este proyecto es demostrar conocimientos avanzados de desarrollo frontend moderno utilizando una arquitectura escalable basada en componentes reutilizables, gestión de estado centralizada, composición mediante composables y buenas prácticas de desarrollo.

---

## 🚀 Características

### Dashboard

* Métricas principales del sistema
* Indicadores de productividad
* Resumen de actividad reciente
* Widgets estadísticos
* Visualización gráfica de datos

### Gestión de proyectos

* Crear proyectos
* Editar proyectos
* Eliminar proyectos
* Vista detallada de proyecto
* Gestión de estado de proyecto

### Gestión de tareas

* Crear tareas
* Editar tareas
* Eliminar tareas
* Asignación de prioridades
* Etiquetas personalizadas
* Fechas límite
* Filtrado avanzado
* Búsqueda en tiempo real

### Autenticación

* Login simulado
* Persistencia mediante LocalStorage
* Protección de rutas
* Gestión de sesión

### Perfil de usuario

* Información personal
* Preferencias de usuario
* Configuración de la aplicación

---

## 🛠 Tecnologías utilizadas

### Frontend

* Vue 3
* TypeScript
* Vite
* Vue Router
* Pinia
* Axios
* VueUse
* Tailwind CSS

### Testing

* Vitest
* Vue Test Utils

### Calidad de código

* ESLint
* Prettier

---

## 📂 Arquitectura

El proyecto sigue una arquitectura modular basada en dominios funcionales.

```text
src
├── assets
├── components
│   ├── ui
│   ├── dashboard
│   ├── projects
│   └── tasks
├── composables
├── layouts
├── pages
├── router
├── services
├── stores
├── types
├── utils
├── tests
└── App.vue
```

### Principios aplicados

* Separation of Concerns
* Composition API
* Reutilización de componentes
* Single Responsibility Principle
* State Management centralizado
* Tipado estricto con TypeScript

---

## 🧩 Componentes principales

### Layout

* AppLayout
* Sidebar
* Topbar
* Breadcrumb

### Componentes base

* BaseButton
* BaseInput
* BaseSelect
* BaseModal
* BaseCard
* BaseBadge
* BaseTable
* BaseSpinner
* BasePagination

### Dashboard

* StatCard
* ActivityFeed
* ChartWidget

### Proyectos

* ProjectCard
* ProjectForm

### Tareas

* TaskCard
* TaskForm
* TaskFilters

### Usuario

* UserProfileCard

---

## 🗄 Gestión de estado

La aplicación utiliza Pinia como solución de gestión de estado.

### authStore

Responsabilidades:

* Inicio de sesión
* Cierre de sesión
* Persistencia de sesión
* Información de usuario

### projectStore

Responsabilidades:

* CRUD de proyectos
* Estado de carga
* Gestión de errores

### taskStore

Responsabilidades:

* CRUD de tareas
* Filtros
* Búsquedas
* Estadísticas

### uiStore

Responsabilidades:

* Modales
* Notificaciones
* Estado global de interfaz

---

## 🔧 Composables

### useAuth

Gestión de autenticación.

### useProjects

Lógica de negocio relacionada con proyectos.

### useTasks

Lógica de negocio relacionada con tareas.

### usePagination

Paginación reutilizable.

### useLocalStorage

Persistencia de datos.

### useNotifications

Sistema global de notificaciones.

---

## ⚙️ Configuración del entorno

### Requisitos previos

* Node.js 20+
* npm 10+

Comprobar versiones:

```bash
node -v
npm -v
```

---

## 📦 Instalación

Clonar repositorio:

```bash
git clone https://github.com/usuario/projectflow.git
```

Entrar en el directorio:

```bash
cd projectflow
```

Instalar dependencias:

```bash
npm install
```

---

## 🔐 Variables de entorno

Crear archivo:

```text
.env
```

Ejemplo:

```env
VITE_API_URL=http://localhost:3000
```

---

## ▶️ Ejecución en desarrollo

Iniciar servidor:

```bash
npm run dev
```

Aplicación disponible en:

```text
http://localhost:5173
```

---

## 🏗 Compilación para producción

```bash
npm run build
```

Previsualizar build:

```bash
npm run preview
```

---

## 🧪 Testing

Ejecutar pruebas unitarias:

```bash
npm run test
```

Modo watch:

```bash
npm run test:watch
```

Cobertura:

```bash
npm run coverage
```

---

## 🔍 Linting

Analizar código:

```bash
npm run lint
```

Corregir automáticamente:

```bash
npm run lint:fix
```

---

## 🎨 Formateo

```bash
npm run format
```

---

## 👤 Datos de prueba

### Usuario demo

```text
Email: demo@projectflow.com
Password: demo123
```

### Administrador demo

```text
Email: admin@projectflow.com
Password: admin123
```

---

## 💡 Objetivos técnicos demostrados

Este proyecto demuestra experiencia práctica en:

* Vue 3 Composition API
* TypeScript avanzado
* Arquitectura escalable
* Diseño basado en componentes
* Gestión de estado con Pinia
* Routing avanzado
* Guards de navegación
* Consumo de APIs REST
* Formularios complejos
* Validaciones
* Testing unitario
* Responsive Design
* Clean Code
* Organización profesional de proyectos frontend

---

## 🔮 Futuras mejoras

* Autenticación JWT real
* Backend con Node.js o Django
* WebSockets para actualizaciones en tiempo real
* Internacionalización (i18n)
* PWA
* Docker
* CI/CD
* Playwright para pruebas E2E

---

## 📄 Licencia

Proyecto desarrollado con fines educativos y de portfolio profesional.

---

## 👩‍💻 Autor

Desarrollado como proyecto de demostración técnica utilizando Vue 3, TypeScript y arquitectura moderna basada en componentes.
