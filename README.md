# New Year Capsule — Carta de Año Nuevo 3D

Aplicación web estática (HTML, CSS, JavaScript modular y Three.js local) para crear cápsulas y cartas de Año Nuevo con esferas 3D del año en curso, soporte completo `ES` / `FR` / `EN`, carta simple o doble giratoria opcional (*Balance* + *Brindis*), código secreto elegido por el usuario, compartir con nota previa y exportación a PDF editorial limpio (sin emojis de borde ni hash SHA-256).

## Características principales

- **Esferas 3D escalables por año:** generadas dinámicamente en `<canvas>` con `THREE.CanvasTexture`, permitiendo reutilizar la página cada año sin editar imágenes.
- **Carta simple o doble giratoria:** selector opcional entre una carta clásica o dos caras giratorias (*Balance del año* y *Brindis y deseos*).
- **Multiidioma completo (`ES`, `FR`, `EN`):** barra superior, plantillas, mensajes, vista previa PDF y nota previa al compartir traducidos.
- **Compartir sin exponer el código:** botones de *Copiar enlace*, *Copiar código*, *Compartir* (Web Share API) y accesos directos a WhatsApp, Correo y Facebook.
- **PDF editorial limpio:** tipografía clásica sobre fondo champán claro, ambas caras en páginas separadas cuando es doble, sin emojis alrededor ni sello SHA-256.
- **CSP estricta (`'self'`):** sin scripts ni handlers `onerror` inline, con `three.module.js` local.

## Desarrollo local

```bash
python -m http.server 8080
