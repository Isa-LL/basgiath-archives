# 📜 Guía para Subir BASGIATH ARCHIVES a GitHub Pages

---

## Estructura del Proyecto

Antes de empezar, tu proyecto debe verse exactamente así:

```
basgiath/
├── index.html              ← Página principal (INICIO)
├── css/
│   └── main.css            ← Estilos compartidos
├── js/
│   ├── tailwind-config.js  ← Configuración de Tailwind
│   └── main.js             ← JavaScript compartido
└── pages/
    ├── barracones.html     ← Jinetes / Barracones
    ├── codice.html         ← El Códice
    ├── dragones.html       ← Dragones
    ├── mapa.html           ← Mapa Táctico
    ├── entrenamiento.html  ← Entrenamiento
    ├── admision.html       ← Convocatoria / Admisión
    ├── instruccion.html    ← Instrucción
    └── peaje.html          ← El Peaje
```

---

## PASO 1 — Instalar Git (si no lo tienes)

1. Ve a **https://git-scm.com/downloads**
2. Descarga la versión para tu sistema operativo
3. Instala con las opciones por defecto
4. Verifica la instalación abriendo la terminal y escribiendo:
   ```
   git --version
   ```
   Debe mostrarte algo como `git version 2.x.x`

---

## PASO 2 — Crear una cuenta en GitHub

Si ya tienes cuenta, salta al Paso 3.

1. Ve a **https://github.com**
2. Haz clic en **"Sign up"**
3. Ingresa tu correo, contraseña y nombre de usuario
4. Verifica tu correo electrónico
5. Selecciona el plan **Free** (gratuito)

---

## PASO 3 — Crear el Repositorio en GitHub

1. Inicia sesión en **https://github.com**
2. Haz clic en el botón verde **"New"** (arriba a la izquierda) o ve a `https://github.com/new`
3. Configura el repositorio así:

   | Campo | Valor |
   |-------|-------|
   | **Repository name** | `basgiath-archives` (o el nombre que quieras) |
   | **Description** | `Fourth Wing Fan Site — Basgiath War College` |
   | **Visibility** | ✅ Public (OBLIGATORIO para GitHub Pages gratis) |
   | **Add a README file** | ❌ NO marques esto |
   | **Add .gitignore** | ❌ NO marques esto |
   | **Choose a license** | ❌ None |

4. Haz clic en **"Create repository"**
5. **Copia la URL** del repositorio que aparece, se verá así:
   ```
   https://github.com/TU-USUARIO/basgiath-archives.git
   ```

---

## PASO 4 — Preparar los Archivos Localmente

1. **Descomprime** el archivo `basgiath-site.zip` que descargaste
2. Verás una carpeta llamada `basgiath/` con todo el contenido
3. Abre la terminal (o Git Bash en Windows):
   - **Windows**: Clic derecho dentro de la carpeta `basgiath/` → "Git Bash Here"
   - **Mac/Linux**: Abre Terminal y navega a la carpeta con `cd ruta/a/basgiath`

4. Verifica que estás en el lugar correcto ejecutando:
   ```bash
   ls
   ```
   Debes ver: `index.html  css/  js/  pages/`

---

## PASO 5 — Inicializar Git y Subir los Archivos

Ejecuta estos comandos **uno por uno** en la terminal:

```bash
# 1. Inicializar el repositorio Git
git init

# 2. Agregar todos los archivos al staging
git add .

# 3. Crear el primer commit
git commit -m "Initial commit: Basgiath Archives fan site"

# 4. Renombrar la rama principal a 'main'
git branch -M main

# 5. Conectar con tu repositorio de GitHub
#    (reemplaza TU-USUARIO con tu nombre de usuario real)
git remote add origin https://github.com/TU-USUARIO/basgiath-archives.git

# 6. Subir los archivos a GitHub
git push -u origin main
```

> **Nota:** Git te pedirá tu usuario y contraseña de GitHub.  
> Si tienes autenticación de dos factores activada, necesitarás usar un **Personal Access Token** en lugar de tu contraseña (ver sección extra abajo).

---

## PASO 6 — Activar GitHub Pages

1. Ve a tu repositorio en GitHub: `https://github.com/TU-USUARIO/basgiath-archives`
2. Haz clic en la pestaña **"Settings"** (arriba a la derecha, ícono de engranaje)
3. En el menú lateral izquierdo, busca y haz clic en **"Pages"**
4. En la sección **"Build and deployment"**, configura:
   - **Source**: Deploy from a branch
   - **Branch**: `main`
   - **Folder**: `/ (root)`
5. Haz clic en **"Save"**

---

## PASO 7 — Esperar y Verificar

1. GitHub tardará **entre 1 y 5 minutos** en procesar el sitio
2. Recarga la página de Settings > Pages
3. Verás un mensaje verde con tu URL, algo como:
   ```
   ✅ Your site is live at https://TU-USUARIO.github.io/basgiath-archives/
   ```
4. Haz clic en ese enlace para ver tu sitio funcionando

---

## PASO 8 — Actualizar el Sitio (para cambios futuros)

Cada vez que modifiques archivos y quieras publicar los cambios:

```bash
# Dentro de la carpeta basgiath/
git add .
git commit -m "Descripción del cambio que hiciste"
git push
```

El sitio se actualizará automáticamente en 1-2 minutos.

---

## ⚠️ Solución de Problemas Comunes

### Error: "Authentication failed"
GitHub ya no acepta contraseñas directas. Necesitas un **Personal Access Token**:
1. Ve a `https://github.com/settings/tokens`
2. Haz clic en "Generate new token (classic)"
3. Ponle un nombre, selecciona el permiso `repo`
4. Haz clic en "Generate token"
5. **Copia el token** (solo se muestra una vez)
6. Usa el token como contraseña cuando Git te la pida

### El sitio muestra 404
- Asegúrate de que el repositorio es **Public** (no Private)
- Verifica que el archivo se llama exactamente `index.html` (no Index.html ni index.htm)
- Espera unos minutos más, GitHub Pages puede tardar

### Los estilos no cargan
- Verifica que los archivos `css/main.css`, `js/main.js` y `js/tailwind-config.js` están dentro de la carpeta `basgiath/`
- Asegúrate de que subiste TODOS los archivos con `git add .` (el punto es importante)

### Las imágenes no cargan
Las imágenes en tu sitio usan URLs externas de Google (lh3.googleusercontent.com). Si no cargan, es porque esas URLs pueden expirar. Tendrás que reemplazarlas con tus propias imágenes subidas al repositorio.

---

## 🔗 Tu URL Final

Una vez activo, tu sitio estará disponible en:

```
https://TU-USUARIO.github.io/basgiath-archives/
```

Puedes compartir esa URL con quien quieras.  
GitHub Pages es **gratuito** para repositorios públicos y no tiene límite de tiempo.

---

## Extra — Personal Access Token paso a paso

Si Git te pide usuario/contraseña y tu contraseña no funciona:

1. Ve a **GitHub → click en tu foto → Settings**
2. Baja hasta el final → **Developer settings**
3. **Personal access tokens → Tokens (classic)**
4. **Generate new token (classic)**
5. En "Note" escribe: `basgiath-deploy`
6. En "Expiration" elige: `90 days` o `No expiration`
7. En "Select scopes" marca: ✅ `repo`
8. Haz clic en **Generate token**
9. **COPIA el token** (empieza con `ghp_...`)
10. Cuando Git pida contraseña, pega el token

---

*Archivos de Basgiath — © Vale Unyard Archival Division*
