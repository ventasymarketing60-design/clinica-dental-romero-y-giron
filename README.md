# Clínica Dental Romero y Girón — Web

Sitio web de **Clínica Dental Romero y Girón** (C. de Caleruega, 106, 1.º A, 28033 Madrid).

Sitio estático sin frameworks ni dependencias de build: HTML5, CSS y JavaScript vanilla.

## Estructura

- `index.html` — portada (header fijo, hero, presentación, atención dental, equipo, galería con lightbox, contacto/citas, mapa y footer)
- `aviso-legal.html`, `privacidad.html` — documentos legales base
- `assets/styles.css`, `assets/main.js`, `assets/favicon.svg`
- `assets/img/` — 5 fotografías reales optimizadas de la clínica (`clinica-01.jpg`, `clinica-03.jpg`, `clinica-04.jpg`, `clinica-05.jpg`, `clinica-06.jpg`) y `stock-profesional.jpg` (imagen de stock dental usada en la sección de equipo a la espera de una fotografía real autorizada del profesional)

## Datos verificados

- Nombre público: Clínica Dental Romero y Girón (Google Maps: https://maps.app.goo.gl/cBcbTFGd79XKkxvZA)
- Dirección: C. de Caleruega, 106, 1.º A, 28033 Madrid
- Teléfono: +34 917 66 53 72
- Profesional asociado públicamente: Dr. Carlos Romero García

## Notas

- No se han inventado tratamientos, precios, credenciales ni reseñas. La sección «Atención dental» describe principios generales de atención y remite a la clínica para información específica.
- Se descartó una de las imágenes facilitadas por contener rótulos de un negocio ajeno a la clínica; la sección «Equipo» emplea una fotografía de stock dental claramente identificada como tal, sustituible por un retrato real autorizado.
- El formulario no simula un backend ni ofrece reservas online: prepara un mensaje y lo abre en WhatsApp al número oficial.
- Los textos legales son bases informativas y requieren revisión/validación del titular o asesoría jurídica antes de su publicación definitiva.

## Vista previa local

Abre `index.html` directamente en el navegador o sirve la carpeta:

```bash
python -m http.server 8000
```
