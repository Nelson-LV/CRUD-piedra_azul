# Estructura del Proyecto - Clínica Piedra Azul

## 📁 Organización de Carpetas

```
CRUD-piedra_azul/
├── src/
│   ├── components/          # Componentes reutilizables
│   │   ├── Toast.tsx       # Sistema de notificaciones
│   │
│   ├── pages/              # Vistas principales (páginas)
│   │   ├── Dashboard.tsx   # Vista de estadísticas y resumen
│   │   ├── Patients.tsx    # CRUD de pacientes
│   │   ├── Doctors.tsx     # CRUD de médicos
│   │   ├── Appointments.tsx # CRUD de citas con filtros
│   │
│   ├── layouts/            # Componentes de layout
│   │   ├── Layout.tsx      # Layout principal (Sidebar + Header)
│   │
│   ├── store/              # Gestión de estado
│   │   ├── store.ts        # SolidJS Store con tipos y funciones
│   │
│   ├── App.tsx             # Componente raíz con enrutamiento
│   ├── index.tsx           # Punto de entrada
│   └── index.css           # Estilos CSS globales
│
├── package.json
├── tsconfig.json
├── vite.config.ts
└── README.md
```

## 🗂️ Descripción de Carpetas

### **components/**
Contiene componentes reutilizables y funcionales:
- **Toast.tsx** - Sistema de notificaciones flotantes (success, error, warning, info)

### **pages/**
Contiene las vistas principales de la aplicación:
- **Dashboard.tsx** - Página de inicio con estadísticas, últimas citas y médicos
- **Patients.tsx** - Gestión completa de pacientes (CRUD)
- **Doctors.tsx** - Gestión completa de médicos (CRUD)
- **Appointments.tsx** - Gestión de citas con filtros por estado y médico

### **layouts/**
Contiene componentes de layout y estructura:
- **Layout.tsx** - Layout principal con sidebar de navegación y header

### **store/**
Gestión de estado centralizada:
- **store.ts** - SolidJS Store con:
  - Tipos e interfaces (Patient, Doctor, Appointment)
  - Datos de ejemplo (seed data)
  - Funciones CRUD para cada entidad
  - Funciones auxiliares (filtros, búsquedas)

### **styles/**
- **index.css** - Estilos globales con CSS puro (sin Tailwind)
  - Variables CSS (colores, sombras)
  - Componentes base (cards, botones, formularios, tablas)
  - Utilidades y responsive design

## 🎯 Arquitectura

### Flujo de Datos
1. **App.tsx** gestiona el enrutamiento entre páginas
2. **Layout.tsx** proporciona la estructura visual (Sidebar + Content)
3. **Pages** consumen el store y manejan la lógica de cada módulo
4. **Store** centraliza todo el estado y lógica de negocio
5. **Toast** notifica acciones en toda la aplicación

### Gestión de Estado
- Utiliza `createStore` de SolidJS para reactividad
- Estado global: pacientes, médicos, citas
- Funciones CRUD exportadas para usar en componentes
- Validaciones y protecciones antes de eliminar

## 💡 Ventajas de esta Estructura

✅ **Modular** - Fácil de mantener y escalar
✅ **Reutilizable** - Componentes y funciones bien organizadas
✅ **Escalable** - Estructura preparada para crecer
✅ **Limpia** - Separación clara de responsabilidades
✅ **Navegable** - Fácil encontrar archivos por su propósito
