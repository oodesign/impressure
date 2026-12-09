# Web de Impressure

Página de presentación de **Impressure**, la app de tensión arterial para Android.
HTML, CSS y un poco de JavaScript, sin compilación: estos archivos *son* la web,
y GitHub Pages puede publicarlos tal cual.

## Archivos

- `index.html`: la página en castellano y todos sus textos
- `styles.css`: el aspecto (mismos colores y tipografías que la app)
- `js/site.js`: idiomas disponibles (`LANGUAGES`), preguntas desplegables y desplazamiento suave
- `privacidad.html` / `privacy.html`: política de privacidad (hay que rellenar los datos entre corchetes)
- `assets/pantallas/`: capturas de la app en castellano (y en `en/` y `ca/`, en inglés y catalán), hechas con mediciones de ejemplo inventadas
- `assets/fonts/`: Figtree e Inter (licencia SIL Open Font License)

Idiomas: castellano en la raíz, inglés en `en/` y catalán en `ca/`. La política de privacidad está en `privacidad.html`, `privacy.html` y `privacitat.html`.

## Ver en local

```
python3 -m http.server 5191
```

y abrir http://localhost:5191.

## Publicar en GitHub Pages

1. Subir a la rama `main` de un repositorio público.
2. En GitHub: **Settings → Pages → Deploy from a branch → `main` / `(root)`**.
3. Dominio propio: ponerlo en esa misma pantalla, añadir los registros DNS en el registrador y marcar **Enforce HTTPS**.
