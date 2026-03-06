# Mi app del tiempo - Frontend MVP

Aplicacion web de pronostico del tiempo desarrollada como MVP (Minimum Viable Product) para el Modulo 2.

## Descripcion del Proyecto

Mi app del tiempo es una aplicacion frontend que muestra informacion del tiempo para multiples ciudades espanolas. La aplicacion permite a los usuarios ver el pronostico actual y navegar a vistas detalladas con pronosticos semanales.

### Objetivos de Aprendizaje

- Estructurar paginas con HTML5 semantico
- Aplicar Bootstrap 5 para diseno responsivo (mobile-first)
- Manipular el DOM con JavaScript vanilla
- Gestionar proyectos con Git/GitHub

## Caracteristicas

### Funcionalidades Principales
- **Pagina de Inicio**: Grid con 12 ciudades espanolas mostrando tiempo actual
- **Pagina de Detalles**: Vista expandida con datos completos y pronostico de 7 dias
- **Navegacion**: Navbar responsivo con enlaces a Inicio, Detalles y Acerca de
- **Diseno Responsivo**: Optimizado para moviles (<420px) y desktop (>1024px)

### Ciudades Incluidas
1. Madrid
2. Barcelona
3. Valencia
4. Sevilla
5. Bilbao
6. Malaga
7. Murcia
8. Alicante
9. Zaragoza
10. Valladolid
11. Santander
12. Las Palmas

## Tecnologias Utilizadas

### Frontend
- **HTML5**: Estructura semantica con `<header>`, `<nav>`, `<main>`, `<section>`, `<article>`, `<footer>`
- **Bootstrap 5**: 
  - Sistema de grid (containers, rows, columns)
  - Utilidades (spacing, typography, display)
  - Componentes (navbar, card, buttons)
  - Icons (Bootstrap Icons)
- **JavaScript Vanilla**: Manipulacion del DOM, eventos y estados

### CDN
- Bootstrap CSS: `https://cdn.jsdelivr.net/npm/bootstrap@5.3.0/dist/css/bootstrap.min.css`
- Bootstrap Icons: `https://cdn.jsdelivr.net/npm/bootstrap-icons@1.11.0/font/bootstrap-icons.css`
- Bootstrap JS Bundle: `https://cdn.jsdelivr.net/npm/bootstrap@5.3.0/dist/js/bootstrap.bundle.min.js`

## Estructura del Proyecto

```
fin_modulo_2/
├── index.html              # Pagina principal con estructura HTML5 semantica
├── assets/                 # Carpeta de recursos estaticos
│   ├── css/
│   │   └── styles.css      # Estilos CSS personalizados
│   └── js/
│       └── script.js       # Logica JavaScript para interacciones y navegacion
└── README.md               # Documentacion del proyecto
```

## Diseno y UX

### Paleta de Colores
- **Gradiente Fondo**: `linear-gradient(135deg, #667eea 0%, #764ba2 100%)`
- **Cards**: Blanco con sombras sutiles
- **Iconos**: Azul Bootstrap (`#0d6efd`)
- **Tipografia**: System fonts con jerarquia clara

### Interacciones
- **Hover Effects**: Transformacion y sombra en cards de ciudades
- **Transiciones Suaves**: 0.2s para animaciones
- **Feedback Visual**: Cambios de estado en navegacion
- **Responsive**: Breakpoints para moviles y desktop

## Compatibilidad

### Viewport
- Mobile: `< 420px`
- Tablet: `420px - 1024px`
- Desktop: `> 1024px`

### Navegadores Soportados
- Chrome/Chromium (ultima version)
- Firefox (ultima version)
- Safari (ultima version)
- Edge (ultima version)

## Instalacion y Ejecucion

### Requisitos Previos
- Navegador web moderno
- Conexion a internet (para CDN de Bootstrap)

### Pasos para Ejecutar
1. Clonar el repositorio:
   ```bash
   git clone https://github.com/[usuario]/weather-frontend-m2.git
   ```

2. Navegar al directorio:
   ```bash
   cd fin_modulo_2
   ```

3. Abrir `index.html` en el navegador:
   ```bash
   # Opcion 1: Doble clic en index.html
   # Opcion 2: Servidor local (recomendado)
   python -m http.server 8000
   # Luego visitar http://localhost:8000
   ```

## Datos Simulados

La aplicacion utiliza datos simulados para demostrar la funcionalidad:
- Temperaturas en grados Celsius
- Estados del clima (soleado, nublado, lluvia, etc.)
- Humedad en porcentaje
- Velocidad del viento en km/h
- Pronostico de 7 dias por ciudad

## Personalizacion

### Agregar Nuevas Ciudades
1. Editar `assets/js/script.js`
2. Agregar objeto al array `datosClima.ciudades`
3. Incluir propiedades: `id`, `nombre`, `pais`, `temperatura`, `descripcion`, `icono`, `humedad`, `velocidadViento`, `sensacion`, `pronostico`

### Modificar Estilos
- Editar CSS en `assets/css/styles.css`
- Variables CSS para facil mantenimiento
- Clases Bootstrap para personalizacion rapida



## Contacto

- **GitHub**: [Enlace al repositorio]
- **Email**: [Correo de contacto]

---

**Desarrollado como MVP del Modulo 2** | **HTML5 + Bootstrap 5 + JavaScript Vanilla**
