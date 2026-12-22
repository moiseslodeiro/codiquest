<!-- File created automatically by Codiquest Converter, do not modify because changes may be lost -->
<script>
  import Code from '#lib/components/Code.svelte';
  import Message from '#lib/components/Message.svelte';
  import ModalImage from '#lib/components/ModalImage.svelte';
  import Page from '#lib/templates/Page.svelte';
</script>

<Page>
  <p>
    En esta parte de la documentación, veremos los requisitos para poder montar Codiquest en local.
  </p>
  <h2>Prerequisitos</h2>
  <ul>
    <li>Un sistema operativo compatible con Node (prácticamente todos).</li>
    <li>Git instalado.</li>
    <li>Un editor de código como VSCode (no es imprescindible, pero sí recomendable).</li>
    <li>
      <code>pnpm</code> instalado. Si no lo tienes, el comando de instalación de más abajo lo instala
      de forma global con npm.
    </li>
    <li>
      Versión de Node recomendada: 22+ (probado en la 22.12.0).
      <ul>
        <li>
          Recomiendo visitar <a
            href="https://lenguajejs.com/npm/introduccion/instalacion-node-con-nvm/"
            class="link link-primary manz"
            target="_blank"
            rel="noopener noreferrer"
          >
            este enlace
          </a> de lenguajejs.com como guía para instalar node.
        </li>
      </ul>
    </li>
  </ul>
  <blockquote>
    <Message type="NOTE">
      Se asume que para la instalación local (a diferencia de la remota) se presuponen ciertos
      conocimientos sobre cómo manejar una terminal, clonar un repositorio, etc.
    </Message>
  </blockquote>
  <h2>Clonando el repositorio</h2>
  <p>
    Abre una terminal y clona el <a
      href="https://github.com/moiseslodeiro/codiquest"
      class="link link-primary github"
      target="_blank"
      rel="noopener noreferrer"
    >
      repositorio
    </a>
    en su rama principal, <strong>main</strong>:
  </p>
  <!-- prettier-ignore -->
  <Code codeLang="bash">
git clone git@github.com:moiseslodeiro/codiquest.git
</Code>
  <h2>Instalando las dependencias</h2>
  <p>
    Una vez clonado el repositorio, vamos a proceder a la instalación de las dependencias. Para
    ello, abre una terminal en la carpeta del repositorio e instala las dependencias con el
    siguiente comando:
  </p>
  <!-- prettier-ignore -->
  <Code codeLang="bash">
cd codiquest
npm install -g pnpm
pnpm install
</Code>
  <p>Si todo ha ido bien, deberías ver algo así:</p>
  <!-- prettier-ignore -->
  <Code codeLang="bash">
codi@local:~/Workspaces/codiquest$ pnpm install
Packages: +397
++++++++++++++++++++++++++++++++++++++++++++++++++++++++++++++++++++++++++++++++++++++++++++++++++++++++++++++++++++++++++++++++++++++++++++++++++++++++++++++++++++++++++++++++++++++
Progress: resolved 397, reused 397, downloaded 0, added 397, done

dependencies:
+ @rollup/plugin-dynamic-import-vars 2.1.5
+ gh-pages 6.3.0
+ marked 12.0.2

devDependencies:
+ @eslint/js 9.39.5
+ @sveltejs/adapter-static 4.0.1
+ @sveltejs/kit 3.5.3
+ @sveltejs/vite-plugin-svelte 7.3.3
+ @tailwindcss/typography 0.5.20
+ @tailwindcss/vite 4.3.5
+ @testing-library/svelte 5.4.2
+ chokidar-cli 3.0.0
+ concurrently 9.2.1
+ daisyui 5.8.3
+ eslint 9.39.5
+ eslint-config-prettier 10.2.0
+ eslint-plugin-svelte 3.24.1
+ glob 10.4.5
+ globals 17.15.0
+ jsdom 31.3.0
+ prettier 3.10.3
+ prettier-plugin-svelte 4.2.0
+ svelte 5.62.0
+ tailwindcss 4.3.5
+ vite 8.4.4
+ vitest 5.1.2

Done in 2.1s using pnpm v10.17.0
</Code>
  <blockquote>
    <Message type="IMPORTANT">
      Si ejecutas <code>pnpm audit</code> pueden aparecer avisos de vulnerabilidades en dependencias de
      desarrollo. Esas dependencias no forman parte del sitio estático final, así que no afectan al entorno
      de producción.
    </Message>
  </blockquote>
  <h2>Ejecutando Codiquest en local</h2>
  <p>
    Ya debería estar todo listo, ¿verdad? Solo nos queda ejecutar el siguiente comando dentro de
    nuestra carpeta <code>codiquest</code> para ver nuestra plataforma de aprendizaje y enseñanza favorita
    (a partir de ahora). 😍
  </p>
  <!-- prettier-ignore -->
  <Code codeLang="bash">
pnpm run dev
</Code>
  <p>Esto debería arrojar una salida de comando similar a esta:</p>
  <!-- prettier-ignore -->
  <Code codeLang="bash">
codi@local:~/Workspaces/codiquest$ pnpm run dev

&gt; codiquest@2.1.0 dev
&gt; concurrently 'pnpm run watch:md' 'vite dev'

[0]
[0] &gt; codiquest@2.1.0 watch:md
[0] &gt; chokidar 'docs/**/*.md' -c 'node tools/module.js &#123;path&#125;'
[0]
[0] Watching "docs/**/*.md" ..
[1] [i] NODE_ENV development
[1]
[1]
[1]   VITE v8.4.4  ready in 913 ms
[1]
[1]   ➜  Local:   http://localhost:5173/
[1]   ➜  Network: use --host to expose

(...)
</Code>
  <p>
    Finalmente, si accedemos a la URL que nos indica (por defecto, <code>
      http://localhost:5173
    </code>), deberíamos ver algo así:
  </p>
  <ModalImage
    src="img/install/03.png"
    alignment="center"
    width="w-1/2"
    alt="Previsualización de la instalación de Codiquest"
    modal="false"
  />

  <h2>Compilando</h2>
  <p>
    Una de las características de Codiquest es que, realmente, todo se ejecuta en el <em>
      frontend
    </em>
    (es decir, en tu navegador), por lo que no hace falta disponer de un <em>backend</em> para almacenar
    la información, ya que esta es estática.
  </p>
  <p>
    Para convertir el contenido que tenemos (en formato de desarrollo) a un formato más compacto y
    óptimo, debemos ejecutar lo siguiente:
  </p>
  <!-- prettier-ignore -->
  <Code codeLang="bash">
pnpm run build
</Code>
  <p>
    Este comando compilará nuestro contenido y generará una carpeta llamada <code>build</code> con
    todo el contenido <strong>estático</strong>. Es decir, dentro de la carpeta <code>build</code> no
    veremos módulos ni nada del código que hemos agregado o que agregaremos en un futuro. No obstante,
    que no veamos ese código significa que todo ha ido a la perfección y que podremos publicar el contenido
    estático como si lo hubiéramos maquetado a mano 😊.
  </p>
  <h3>Previsualización</h3>
  <p>
    ¡Oye! Pero, ¿y cómo sé si mi página se ve como debe? Lo único que debes hacer es ejecutar el
    siguiente comando, similar al que vimos de <code>pnpm run dev</code>, pero con la salvedad de
    que, esta vez, el servidor se va a montar sobre la carpeta <code>build</code> para mostrar tus archivos
    estáticos.
  </p>
  <!-- prettier-ignore -->
  <Code codeLang="bash">
pnpm run preview
</Code>
  <blockquote>
    <Message type="NOTE">
      Por defecto, el servidor (a diferencia de <code>pnpm run dev</code>, que se ejecutaba en el
      puerto 5173) se ejecutará en el puerto <strong>4173</strong> y, posiblemente, en una ruta
      <code>/codiquest</code>.
    </Message>
  </blockquote>
  <blockquote>
    <Message type="IMPORTANT">
      Cualquier cambio que ahora hagas a nivel de código NO se mostrará automáticamente en esta
      previsualización, ya que necesita volver a compilarse con <code>pnpm run build</code>.
    </Message>
  </blockquote>
  <h2>Comprobaciones y tests</h2>
  <p>
    Antes de publicar cambios, puedes comprobar que el proyecto sigue en orden con estos comandos:
  </p>
  <ul>
    <li><code>pnpm run lint</code>: comprueba el formato con Prettier y los errores de ESLint.</li>
    <li><code>pnpm test</code>: ejecuta la suite de Vitest.</li>
    <li>
      <code>pnpm run build</code>: genera la carpeta <code>build</code> y falla si el contenido o los
      componentes no compilan.
    </li>
  </ul>
  <p>
    Los tests viven en <code>tools/__tests__</code>, <code>tools/lib/__tests__</code> y
    <code>src/lib/**/__tests__</code>. Si quieres formatear el código automáticamente, usa
    <code>pnpm run format</code>.
  </p>
  <h2>Comandos útiles</h2>
  <ul>
    <li>
      <code>pnpm run dev</code>: arranca el servidor de desarrollo y regenera los módulos cuando
      cambian los <code>.md</code> de <code>docs/</code>.
    </li>
    <li>
      <code>pnpm run build:doc</code>: regenera todos los módulos a partir de
      <code>docs/*.md</code>.
    </li>
    <li>
      <code>pnpm run module:all</code>: regenera los módulos Markdown de <code>src/raw</code>.
    </li>
    <li>
      <code>pnpm run convert:all</code>: convierte los ficheros de preguntas de
      <code>src/raw</code>.
    </li>
    <li><code>pnpm run newmodule &lt;nombre&gt;</code>: crea un esqueleto de módulo manual.</li>
    <li><code>pnpm run clean:doc</code>: borra los módulos generados de documentación.</li>
  </ul>
  <h2>¿Y Ahora?</h2>
  <p>Vamos a darle un vistazo a los módulos (vamos a la <code>Siguiente lección</code>). 🥳</p>
</Page>

<style>
  ul {
    padding-left: 1.5rem;
    margin-left: 0;
    margin-bottom: 10px;
  }

  ul {
    list-style-type: disc;
    margin-bottom: 10px;
  }

  ul ul {
    padding-left: 1.25rem;
    list-style-type: circle;
  }

  code {
    font-family: 'Courier New', Courier, monospace;
    font-size: 0.9rem;
    background-color: #f5f5f5;
    padding: 0.2rem 0.4rem;
    border-radius: 4px;
  }
</style>
