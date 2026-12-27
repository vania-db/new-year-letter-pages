# 🥂 New Year Capsule

[Español](#español) · [Français](#français) · [English](#english)

## Español

Aplicación web estática para escribir, sellar, compartir e imprimir cartas de Año Nuevo. Funciona en GitHub Pages, sin servidor propio ni base de datos.

### Funciones
- Carta simple o doble giratoria, con inspiración y emojis.
- Carta cifrada con un código secreto; se comparte por enlace, QR o archivo `.capsule`.
- Sobre animado, respuesta a la carta, carta demo (código: `brindis`) y recordatorio de calendario.
- PDF en formato postal A4.
- Interfaz en español, francés e inglés.
- Cuenta regresiva y años automáticos, música y modo calma.

### Uso local
```bash
python -m http.server 8080
```
Abrir http://localhost:8080.

### Despliegue
En GitHub: **Settings > Pages**, rama `main`, carpeta `/ (root)`.

### Seguridad y privacidad
Cifrado AES-GCM de 256 bits con clave derivada mediante PBKDF2. Sin cookies ni estadísticas. El borrador se guarda sin cifrar en el dispositivo, las iniciales del sello no se cifran y GitHub registra direcciones IP. Un código fácil se puede adivinar.

### Límites
La fecha de apertura es solo una sugerencia. Las cartas largas pueden no caber en un QR. Si se pierde el código, la carta no se puede recuperar.

## Français

Application web statique pour écrire, sceller, partager et imprimer des lettres de Nouvel An. Elle fonctionne sur GitHub Pages, sans serveur propre ni base de données.

### Fonctionnalités
- Lettre simple ou double tournante, avec inspiration et émojis.
- Lettre chiffrée par un code secret, partagée par lien, QR ou fichier `.capsule`.
- Enveloppe animée, réponse à la lettre, lettre démo (code : `brindis`) et rappel de calendrier.
- PDF au format carte postale A4.
- Interface en espagnol, français et anglais.
- Compte à rebours et années automatiques, musique et mode calme.

### Utilisation locale
```bash
python -m http.server 8080
```
Ouvrir http://localhost:8080.

### Déploiement
Sur GitHub : **Settings > Pages**, branche `main`, dossier `/ (root)`.

### Sécurité et confidentialité
Chiffrement AES-GCM 256 bits avec une clé dérivée par PBKDF2. Ni cookies ni statistiques. Le brouillon reste non chiffré sur l’appareil, les initiales du sceau ne sont pas chiffrées et GitHub enregistre les adresses IP. Un code simple peut être deviné.

### Limites
La date d’ouverture n’est qu’une suggestion. Une lettre longue peut ne pas tenir dans un QR. Sans le code, la lettre est irrécupérable.

## English

A static web app to write, seal, share and print New Year letters. It runs on GitHub Pages, with no server or database of its own.

### Features
- Simple or double flip letter, with writing ideas and emojis.
- Letter encrypted with a secret code, shared by link, QR code or `.capsule` file.
- Animated envelope, reply, demo letter (code: `brindis`) and calendar reminder.
- A4 postcard-style PDF.
- Interface in Spanish, French and English.
- Automatic countdown and years, music and calm mode.

### Run locally
```bash
python -m http.server 8080
```
Open http://localhost:8080.

### Deployment
On GitHub: **Settings > Pages**, `main` branch, `/ (root)` folder.

### Security and privacy
AES-GCM 256-bit encryption with a PBKDF2-derived key. No cookies or analytics. The draft is stored unencrypted on the device, seal initials are not encrypted, and GitHub logs IP addresses. A weak code can be guessed.

### Limits
The opening date is only a suggestion. Long letters may not fit in a QR code. A lost code cannot be recovered.

---

**Vania DB** · [GitHub](https://github.com/vania-db) · [LinkedIn](https://www.linkedin.com/in/vania-dominguez-ew7) · [Portfolio](https://vania-db.github.io/portfolio/index.html)

Third-party: Three.js (MIT), qrcode-generator (MIT), EB Garamond & Great Vibes (SIL OFL).
