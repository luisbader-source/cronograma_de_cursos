# Cronograma de Capacitaciones - Programa de Fortalecimiento

Página web moderna y responsiva para mostrar el cronograma de capacitaciones del programa de fortalecimiento de competencias digitales y técnicas.

## 🚀 Características

### ✨ Mejoras Implementadas
- **Diseño Moderno**: Interfaz limpia y profesional con animaciones suaves
- **Totalmente Responsiva**: Optimizada para todos los dispositivos (móvil, tablet, desktop)
- **Búsqueda y Filtrado**: Busca cursos por nombre, instructor o filtra por categoría
- **Navegación Intuitiva**: Menú sticky con scroll suave entre secciones
- **Interactiva**: Tarjetas de cursos clickeables que filtran el cronograma
- **Formulario de Contacto**: Formulario funcional con validación
- **Estadísticas Visual**: Sección con métricas del programa
- **Accesibilidad**: Semántica HTML5, ARIA labels, navegación por teclado

### 📱 Responsive Design
- **Mobile-first approach**
- **Breakpoints**: 480px, 768px, 1024px
- **Menú hamburguesa** para dispositivos móviles
- **Tabla scrollable** horizontalmente en móviles
- **Optimización táctil** para interacciones

### 🎨 Diseño y UX
- **Colores corporativos**: Azul primario (#2563eb) con acentos complementarios
- **Tipografía**: Inter para legibilidad, Poppins para titulares
- **Micro-interacciones**: Hover states, transiciones suaves
- **Loading states**: Animaciones de entrada
- **Notificaciones**: Feedback visual para acciones del usuario

## 🛠️ Tecnologías Utilizadas

- **HTML5**: Semántico y accesible
- **CSS3**: Flexbox, Grid, Custom Properties, Animaciones
- **JavaScript Vanilla**: ES6+, sin dependencias externas
- **Google Fonts**: Inter y Poppins

## 📁 Estructura del Proyecto

```
pagina capacitaciones curso/
├── index.html          # Página principal
├── styles.css          # Estilos completos
├── script.js           # Funcionalidad JavaScript
└── README.md           # Documentación
```

## 🚀 Como Usar

### Desarrollo Local
1. Clona o descarga los archivos
2. Abre `index.html` en tu navegador
3. ¡Listo! No se requiere servidor local

### Para Producción
1. Sube los archivos a tu hosting preferido
2. Configura el dominio
3. La página está lista para usar

## 📋 Secciones de la Página

### 1. Hero Section
- Título principal del programa
- Información del período
- Badges de modalidad
- Llamadas a la acción
- Calendario visual interactivo

### 2. Cursos Disponibles
- 4 tarjetas de cursos con iconos
- Información de instructores
- Click para filtrar cronograma

### 3. Cronograma Detallado
- Tabla completa con 16 sesiones
- Búsqueda en tiempo real
- Filtros por categoría
- Tags de identificación visual

### 4. Estadísticas
- Métricas del programa
- Cards animados con hover effects

### 5. Contacto
- Información de contacto
- Formulario funcional
- Métodos de comunicación

## 🎯 Funcionalidades Interactivas

### Búsqueda y Filtrado
- **Búsqueda**: Encuentra cursos por nombre, instructor o tema
- **Filtros**: Filtra por categoría (Excel, Power BI, Office 365, Fotografía)
- **Combinación**: Usa búsqueda y filtros simultáneamente

### Navegación
- **Scroll suave** entre secciones
- **Menú sticky** que cambia al hacer scroll
- **Active states** para navegación actual
- **Mobile menu** con animación hamburguesa

### Interacciones
- **Course cards**: Click para filtrar cronograma
- **Table rows**: Hover effects
- **Form validation**: Validación en tiempo real
- **Notifications**: Feedback visual de acciones

### Atajos de Teclado
- **Escape**: Cierra menú móvil
- **Ctrl/Cmd + K**: Enfoca búsqueda
- **Tab**: Navegación accesible

## 🎨 Personalización

### Colores
Edita las CSS Custom Properties en `styles.css`:

```css
:root {
    --primary-color: #2563eb;    /* Azul principal */
    --secondary-color: #10b981;  /* Verde secundario */
    --accent-color: #f59e0b;     /* Naranja acento */
    /* ... más variables */
}
```

### Tipografía
Cambia las fuentes en el `<head>` de `index.html`:

```html
<link href="https://fonts.googleapis.com/css2?family=TuFuente:wght@400;500;600;700&display=swap" rel="stylesheet">
```

### Contenido
Edita los datos del cronograma en `script.js`:

```javascript
const scheduleData = [
    {
        semana: 1,
        dia: 'Martes',
        fecha: '21/04/2026',
        curso: 'Tu Curso',
        tema: 'Tema del curso',
        // ... más propiedades
    }
];
```

## 📱 Optimizaciones

### Performance
- **CSS optimizado**: Sin redundancias
- **JavaScript vanilla**: Sin dependencias externas
- **Imágenes optimizadas**: Usando emojis y SVG
- **Lazy loading**: Para animaciones

### SEO
- **Meta tags** descriptivos
- **Semántica HTML5** correcta
- **Estructura de encabezados** lógica
- **URLs amigables** con anclas

### Accesibilidad
- **ARIA labels** donde es necesario
- **Navegación por teclado** completa
- **Contraste de colores** adecuado
- **Screen reader** friendly

## 🌐 Navegadores Soportados

- ✅ Chrome 90+
- ✅ Firefox 88+
- ✅ Safari 14+
- ✅ Edge 90+
- ✅ Mobile browsers

## 📞 Soporte

Para dudas o soporte técnico:
- **Email**: capacitacion@universidad.edu
- **Teléfono**: +57 1 234 5678
- **Horario**: Lunes a Viernes 7:00 AM - 8:00 AM

## 🔄 Actualizaciones

### v1.0 (Actual)
- ✅ Diseño responsivo completo
- ✅ Sistema de búsqueda y filtrado
- ✅ Formulario de contacto funcional
- ✅ Animaciones y micro-interacciones
- ✅ Accesibilidad completa

### Próximas Actualizaciones
- 🔄 Integración con calendario externo
- 🔄 Sistema de inscripciones
- 🔄 Panel de administrador
- 🔄 Notificaciones push
- 🔄 Modo oscuro

---

**Desarrollado con ❤️ para la comunidad universitaria**
