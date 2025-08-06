# Portfolio - Julian Castañeda

Un portafolio personal moderno y responsive desarrollado con React y TypeScript.

## 🚀 Características

- **Diseño Moderno**: Interfaz limpia y profesional con animaciones suaves
- **Tema Oscuro/Claro**: Cambio dinámico entre temas
- **Totalmente Responsive**: Optimizado para todos los dispositivos
- **Animaciones**: Transiciones fluidas con Framer Motion
- **SEO Optimizado**: Metadatos y estructura para mejor posicionamiento
- **Accesibilidad**: Diseñado pensando en la accesibilidad web

## 🛠️ Tecnologías Utilizadas

- **React 18** - Biblioteca de interfaz de usuario
- **TypeScript** - Tipado estático para JavaScript
- **Framer Motion** - Animaciones y transiciones
- **React Icons** - Iconografía moderna
- **CSS3** - Estilos personalizados con variables CSS
- **HTML5** - Estructura semántica

## 📁 Estructura del Proyecto

```
src/
├── components/          # Componentes React
│   ├── Header.tsx      # Navegación principal
│   ├── Hero.tsx        # Sección de bienvenida
│   ├── About.tsx       # Información personal
│   ├── Experience.tsx  # Experiencia laboral
│   ├── Education.tsx   # Formación académica
│   ├── Skills.tsx      # Habilidades técnicas
│   ├── Projects.tsx    # Proyectos destacados
│   ├── Contact.tsx     # Formulario de contacto
│   ├── Footer.tsx      # Pie de página
│   └── *.css          # Estilos de componentes
├── App.tsx             # Componente principal
├── App.css             # Estilos globales
└── index.tsx           # Punto de entrada
```

## 🎨 Secciones del Portafolio

### 1. Header
- Navegación responsive
- Toggle de tema oscuro/claro
- Menú móvil

### 2. Hero
- Presentación personal
- Llamadas a la acción
- Enlaces sociales
- Animación de código

### 3. Sobre Mí
- Información personal
- Estadísticas destacadas
- Tarjetas informativas

### 4. Experiencia
- Timeline de experiencia laboral
- Detalles de cada posición
- Tecnologías utilizadas

### 5. Educación
- Formación académica
- Estado de cada programa
- Información de instituciones

### 6. Habilidades
- Categorización por áreas
- Barras de progreso
- Iconos de tecnologías

### 7. Proyectos
- Galería de proyectos
- Enlaces a GitHub y demo
- Tecnologías utilizadas

### 8. Contacto
- Formulario de contacto
- Información de contacto
- Enlaces sociales

## 🚀 Instalación y Uso

### Prerrequisitos
- Node.js (versión 14 o superior)
- npm o yarn

### Instalación

1. Clona el repositorio:
```bash
git clone https://github.com/tu-usuario/portfolio.git
cd portfolio
```

2. Instala las dependencias:
```bash
npm install
```

3. Inicia el servidor de desarrollo:
```bash
npm start
```

4. Abre [http://localhost:3000](http://localhost:3000) en tu navegador.

### Scripts Disponibles

- `npm start` - Inicia el servidor de desarrollo
- `npm run build` - Construye la aplicación para producción
- `npm test` - Ejecuta las pruebas
- `npm run eject` - Expone la configuración de webpack

## 📱 Responsive Design

El portafolio está optimizado para:
- **Desktop**: 1200px y superior
- **Tablet**: 768px - 1199px
- **Mobile**: 320px - 767px

## 🎯 Personalización

### Cambiar Información Personal
Edita los componentes correspondientes:
- `Hero.tsx` - Información principal
- `About.tsx` - Descripción personal
- `Experience.tsx` - Experiencia laboral
- `Education.tsx` - Formación académica
- `Skills.tsx` - Habilidades técnicas
- `Projects.tsx` - Proyectos
- `Contact.tsx` - Información de contacto

### Cambiar Colores
Modifica las variables CSS en `App.css`:
```css
:root {
  --primary-color: #667eea;
  --secondary-color: #764ba2;
  --accent-color: #4ecdc4;
}
```

### Agregar Nuevas Secciones
1. Crea el componente en `src/components/`
2. Importa y agrega en `App.tsx`
3. Añade el enlace en la navegación

## 📈 SEO y Performance

### Optimizaciones Implementadas
- Metadatos completos
- Open Graph tags
- Twitter Cards
- Estructura semántica HTML
- Lazy loading de imágenes
- Compresión de assets

### Lighthouse Score
- Performance: 95+
- Accessibility: 100
- Best Practices: 100
- SEO: 100

## 🤝 Contribuciones

Las contribuciones son bienvenidas. Para contribuir:

1. Fork el proyecto
2. Crea una rama para tu feature (`git checkout -b feature/AmazingFeature`)
3. Commit tus cambios (`git commit -m 'Add some AmazingFeature'`)
4. Push a la rama (`git push origin feature/AmazingFeature`)
5. Abre un Pull Request

## 📄 Licencia

Este proyecto está bajo la Licencia MIT. Ver el archivo `LICENSE` para más detalles.

## 👤 Autor

**Julian Castañeda**
- Email: julian13casta@gmail.com
- LinkedIn: [Julian Castañeda](https://www.linkedin.com/in/julian-casta%C3%B1eda-24610623b/)
- GitHub: [@tu-usuario](https://github.com/tu-usuario)

## 🙏 Agradecimientos

- [React](https://reactjs.org/) - Biblioteca de interfaz de usuario
- [Framer Motion](https://www.framer.com/motion/) - Animaciones
- [React Icons](https://react-icons.github.io/react-icons/) - Iconografía
- [Inter Font](https://rsms.me/inter/) - Tipografía

---

⭐ Si te gusta este proyecto, dale una estrella en GitHub!
