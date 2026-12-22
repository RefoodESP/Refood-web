# Cómo contribuir a la web de ReFood España

¡Gracias por ayudar a mejorar la presencia digital de ReFood España!

## Regla principal

`main` es la rama de producción y se despliega automáticamente en Cloudflare. **No hagas commits directos a `main`**: trabaja siempre en una rama corta (o en tu fork) y abre un Pull Request.

## Flujo de trabajo

1. Actualiza tu copia de `main` (`git checkout main && git pull`, o *Sync fork* en GitHub) y crea una rama corta con nombre descriptivo:
   - `content/...` (textos, memorias, noticias)
   - `fix/...` (correcciones)
   - `feat/...` (nuevas secciones o funcionalidades)
   - `docs/...` (documentación)
2. Instala dependencias y arranca el servidor local *(para cambios pequeños de texto también puedes editar desde la interfaz web de GitHub creando rama y PR)*:
   ```bash
   npm install
   npm run dev
   ```
3. Realiza tus cambios respetando las reglas técnicas de [`AGENTS.md`](./AGENTS.md).
4. Verifica que TypeScript y el export estático compilan sin errores:
   ```bash
   npx tsc --noEmit
   npm run build
   ```
5. Abre un Pull Request contra `main`, completa el breve checklist del formulario y revisa la URL de preview de Cloudflare antes de fusionar.
6. Al aprobarse el PR, usa **Squash and merge** si hay muchos commits intermedios y **borra la rama** una vez integrada.

## Buenas prácticas del repositorio (sin burocracia)

- **PRs pequeños y enfocados:** Un tema por PR (evita mezclar textos, fotos, diseño y configuración en un mismo PR). Es mucho más fácil de revisar y revertir si algo falla.
- **Cambios con IA, v0 o editores visuales:** Revisa siempre el diff antes de abrir el PR. Comprueba que la herramienta no haya añadido `"use server"`, paquetes de Vercel, opciones incompatibles en `next.config.mjs` ni borrado rutas sin actualizar `public/_redirects` y `public/sitemap.xml`.
- **Imágenes y PDFs ligeros:** Comprime las imágenes nuevas (idealmente `< 500 KB`) y mantén cualquier PDF muy por debajo del límite de `25 MiB` por archivo de Cloudflare. Si sustituyes un archivo en `public/`, elimina el antiguo para no engordar el repositorio.
- **Repositorio público y privacidad:** Nunca subas `.env`, `.dev.vars`, claves API ni datos personales de voluntarios o beneficiarios. No modifiques IBAN, Bizum ni datos legales sin confirmación de la Junta Directiva.

## Contacto

Para dudas técnicas o de contenidos: `informacion@refoodesp.org` o `comunicacion@refoodesp.org`.
