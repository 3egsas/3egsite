# Guía Técnica de Reemplazo de Imágenes y Capturas - 3EG S.A.S.

Esta guía contiene las especificaciones y recomendaciones para reemplazar los placeholders actuales del sitio web por las capturas reales de los productos de 3EG.

---

## 1. Especificaciones Generales

| Parámetro | Especificación Recomendada |
|---|---|
| **Dimensiones** | **1200 × 700 píxeles** (Relación de aspecto 16:9) |
| **Formato de Archivo** | **WebP** (Recomendado para máxima velocidad) o **PNG** (Optimizado / compresión lossless) |
| **Peso Máximo** | **< 350 KB** por imagen para mantener la carga instantánea |
| **Ubicación en el Proyecto** | `assets/images/` |

---

## 2. Detalle por Cada Producto del Carrusel

### Diapositiva 01: Panel de Integridad & BI Operacional
- **Archivo a reemplazar:** `assets/images/placeholder-bi-panel.svg`
- **Nombre sugerido:** `assets/images/panel-integridad-bi.webp` (o `.png`)
- **Tipo de vista a capturar:**
  - Dashboard de Power BI o de la plataforma web en pantalla completa.
  - Debe mostrar idealmente:
    - Mapa de planta esquemático o georreferenciado con los tags de equipos (tanques, recipientes, bombas).
    - Tarjetas KPI con cifras de activos monitoreados, porcentaje de integridad o criticidad.
    - Gráfico de tendencia de degradación de espesor o matriz de riesgo.
- **Tip de captura:** Oculta barras de herramientas del navegador (modo pantalla completa `F11`) y usa una resolución estándar de 1920×1080 escalada a 1200×700.

---

### Diapositiva 02: Modelado 3D & Gemelos Digitales As-Built
- **Archivo a reemplazar:** `assets/images/placeholder-modelado-3d.svg`
- **Nombre sugerido:** `assets/images/gemelo-digital-3d.webp` (o `.png`)
- **Tipo de vista a capturar:**
  - Render o captura de maqueta en CADWorx, AutoCAD Plant 3D, Navisworks o nube de puntos láser scan.
  - Debe evidenciar tuberías industriales con isométricos, racks de tubería, bombas y recipientes.
- **Tip de captura:** Fondo neutro claro o blanco técnico para que combine armoniosamente con el diseño sobrio del sitio.

---

### Diapositiva 03: Evaluaciones API 579 (FFS) & Informes RBI
- **Archivo a reemplazar:** `assets/images/placeholder-reporte-api579.svg`
- **Nombre sugerido:** `assets/images/reporte-api579-rbi.webp` (o `.png`)
- **Tipo de vista a capturar:**
  - Hoja de cálculo de ingeniería, gráfico de perfil de espesor real vs. $t_{\min}$ requerido.
  - Curva de proyección de vida útil remanente o matriz de riesgo 5×5 (PoF vs. CoF).
- **Tip de captura:** Asegúrate de anonimizar nombres de clientes o activos confidenciales si aplica.

---

### Diapositiva 04: Simulación Numérica Avanzada (FEM & CFD)
- **Archivo a reemplazar:** `assets/images/placeholder-simulacion-fem.svg`
- **Nombre sugerido:** `assets/images/simulacion-fem-cfd.webp` (o `.png`)
- **Tipo de vista a capturar:**
  - Gráfico de análisis de elementos finitos con mapa de gradiente de esfuerzos de von Mises (ANSYS, SolidWorks Simulation, etc.).
  - Líneas de corriente de velocidad o caída de presión de una simulación CFD en tobera, válvula o codo.

---

## 3. Cómo Actualizar el Código tras Guardar tus Imágenes

Una vez tengas tus 4 imágenes en `assets/images/`, abre `index.html` y reemplaza la ruta en cada diapositiva:

```html
<!-- Diapositiva 1 -->
<img src="assets/images/panel-integridad-bi.webp" alt="Panel de Integridad y BI Industrial de 3EG">

<!-- Diapositiva 2 -->
<img src="assets/images/gemelo-digital-3d.webp" alt="Modelado 3D y Gemelos Digitales">

<!-- Diapositiva 3 -->
<img src="assets/images/reporte-api579-rbi.webp" alt="Evaluaciones FFS API 579">

<!-- Diapositiva 4 -->
<img src="assets/images/simulacion-fem-cfd.webp" alt="Simulación Numérica FEM y CFD">
```

---

## 4. Despliegue a Producción

Para publicar tus cambios limpios a GitHub Pages:
```bash
./deploy.sh
```
El script generará automáticamente la versión de producción sin advertencias de desarrollo y la sincronizará con GitHub.
