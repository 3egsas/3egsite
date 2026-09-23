#!/usr/bin/env bash
# ==============================================================================
# Script de Despliegue Automatizado a GitHub Pages (Producción) - 3EG S.A.S.
# ==============================================================================
# Este script:
# 1. Guarda el estado de la rama de desarrollo ('develop').
# 2. Pasa a la rama de producción ('master').
# 3. Sincroniza los archivos nuevos y elimina las guías/tips de desarrollo.
# 4. Asegura la presencia de CNAME y .nojekyll.
# 5. Realiza commit y push hacia origin/master (GitHub Pages).
# 6. Regresa automáticamente a la rama 'develop'.
# ==============================================================================

set -e

CURRENT_BRANCH=$(git rev-parse --abbrev-ref HEAD)

echo "==> Iniciando proceso de despliegue a GitHub Pages..."
echo "==> Rama actual de trabajo: $CURRENT_BRANCH"

# 1. Asegurar que los cambios en develop estén guardados
if [ -n "$(git status --porcelain)" ]; then
  echo "==> Guardando cambios locales en rama $CURRENT_BRANCH..."
  git add -A
  git commit -m "WIP: Actualizaciones en desarrollo antes de despliegue" || true
fi

# 2. Cambiar a rama master (producción)
echo "==> Cambiando a rama 'master'..."
git checkout master

# 3. Fusionar o traer los archivos desde develop
echo "==> Sincronizando archivos desde 'develop'..."
git checkout develop -- index.html demo-3d.html css/ js/ assets/ CNAME .nojekyll GUIA_IMAGENES.md .gitignore

# 4. Limpiar tips y advertencias de desarrollo para la versión de producción
echo "==> Retirando tips y recomendaciones de desarrollo en 'index.html'..."
# Eliminar las etiquetas .slide-capture-hint en index.html
python3 -c '
with open("index.html", "r", encoding="utf-8") as f:
    content = f.read()

import re
# Eliminar los spans de guía de captura
clean_content = re.sub(r"\s*<span class=\"slide-capture-hint\">[\s\S]*?</span>", "", content)

with open("index.html", "w", encoding="utf-8") as f:
    f.write(clean_content)
'

echo "==> Limpiando recuadros de guía en SVGs de producción..."
python3 -c '
import re

svg_cleaners = {
    "assets/images/placeholder-bi-panel.svg": (
        r"<!-- Notice guide for user -->[\s\S]*?</g>",
        """<!-- System Status Module -->
  <rect x="14" y="525" width="192" height="150" rx="6" fill="#ffffff" stroke="#e2e8f0" stroke-width="1"/>
  <text x="24" y="552" fill="#0f172a" font-family="monospace" font-size="11" font-weight="700">FILTROS DE AUDITORÍA</text>
  <text x="24" y="576" fill="#475569" font-family="-apple-system, sans-serif" font-size="11">• Circuitos Críticos: 12</text>
  <text x="24" y="598" fill="#475569" font-family="-apple-system, sans-serif" font-size="11">• Líneas Conformes: 136</text>
  <rect x="24" y="618" width="170" height="24" rx="4" fill="#ecfdf5" stroke="#a7f3d0" stroke-width="1"/>
  <text x="109" y="634" text-anchor="middle" fill="#065f46" font-family="monospace" font-size="10" font-weight="700">SISTEMA CONFORME</text>"""
    ),
    "assets/images/placeholder-modelado-3d.svg": (
        r"<!-- Notice guide for user -->[\s\S]*?</g>",
        """<!-- CAD Specifications Module -->
  <rect x="14" y="525" width="212" height="150" rx="6" fill="#ffffff" stroke="#e2e8f0" stroke-width="1"/>
  <text x="24" y="552" fill="#0f172a" font-family="monospace" font-size="11" font-weight="700">ESPECIFICACIÓN CAD</text>
  <text x="24" y="576" fill="#475569" font-family="-apple-system, sans-serif" font-size="11">• Código: ASME B31.3</text>
  <text x="24" y="598" fill="#475569" font-family="-apple-system, sans-serif" font-size="11">• Tolerancia: ±1.5 mm</text>
  <rect x="24" y="618" width="190" height="24" rx="4" fill="#e0f2fe" stroke="#bae6fd" stroke-width="1"/>
  <text x="119" y="634" text-anchor="middle" fill="#0369a1" font-family="monospace" font-size="10" font-weight="700">AS-BUILT VALIDADO</text>"""
    ),
    "assets/images/placeholder-reporte-api579.svg": (
        r"<!-- Notice guide for user -->[\s\S]*?</g>",
        """<!-- Audit Status Module -->
  <rect x="14" y="525" width="212" height="150" rx="6" fill="#ffffff" stroke="#e2e8f0" stroke-width="1"/>
  <text x="24" y="552" fill="#0f172a" font-family="monospace" font-size="11" font-weight="700">ESTADO DE DICTAMEN</text>
  <text x="24" y="576" fill="#475569" font-family="-apple-system, sans-serif" font-size="11">• Nivel FFS: Nivel 2 Aprobado</text>
  <text x="24" y="598" fill="#475569" font-family="-apple-system, sans-serif" font-size="11">• Próxima insp: 3.8 años</text>
  <rect x="24" y="618" width="190" height="24" rx="4" fill="#ecfdf5" stroke="#a7f3d0" stroke-width="1"/>
  <text x="119" y="634" text-anchor="middle" fill="#065f46" font-family="monospace" font-size="10" font-weight="700">APTITUD CERTIFICADA</text>"""
    ),
    "assets/images/placeholder-simulacion-fem.svg": (
        r"<!-- Notice guide for user -->[\s\S]*?</g>",
        """<!-- Convergence Criteria Module -->
  <rect x="14" y="525" width="212" height="150" rx="6" fill="#ffffff" stroke="#e2e8f0" stroke-width="1"/>
  <text x="24" y="552" fill="#0f172a" font-family="monospace" font-size="11" font-weight="700">CRITERIO DE CONVERGENCIA</text>
  <text x="24" y="576" fill="#475569" font-family="-apple-system, sans-serif" font-size="11">• Residual RMS: < 10⁻⁵</text>
  <text x="24" y="598" fill="#475569" font-family="-apple-system, sans-serif" font-size="11">• Malla: 480k elementos</text>
  <rect x="24" y="618" width="190" height="24" rx="4" fill="#f0fdf4" stroke="#bbf7d0" stroke-width="1"/>
  <text x="119" y="634" text-anchor="middle" fill="#15803d" font-family="monospace" font-size="10" font-weight="700">CONVERGENCIA VERIFICADA</text>"""
    )
}

for path, (pattern, replacement) in svg_cleaners.items():
    try:
        with open(path, "r", encoding="utf-8") as f:
            c = f.read()
        c = re.sub(r"<!-- Notice guide for user -->[\s\S]*?</text>", replacement, c, count=1)
        with open(path, "w", encoding="utf-8") as f:
            f.write(c)
    except Exception as e:
        print(f"Error procesando {path}: {e}")
'

# 5. Agregar cambios, commit y push a producción
echo "==> Empaquetando release de producción..."
git add index.html demo-3d.html css/ js/ assets/ CNAME .nojekyll GUIA_IMAGENES.md .gitignore deploy.sh

COMMIT_MSG="Release Producción: Sitio web 3EG v2.0 - Panel de Integridad & BI ($(date +'%Y-%m-%d %H:%M'))"
git commit -m "$COMMIT_MSG" || echo "No hay cambios nuevos que commitear en master."

echo "==> Sincronizando con GitHub (origin/master)..."
git push origin master

echo "==> Regresando a la rama de desarrollo ('$CURRENT_BRANCH')..."
git checkout "$CURRENT_BRANCH"

echo ""
echo "=========================================================================="
echo " ¡Despliegue a GitHub Pages completado con éxito! "
echo " El sitio estará disponible en https://3eg.co / https://3egsas.github.io/3egsite"
echo "=========================================================================="
