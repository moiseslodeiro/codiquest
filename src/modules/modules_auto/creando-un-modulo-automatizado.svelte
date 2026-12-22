<!-- File created automatically by Codiquest Converter, do not modify because changes may be lost -->
<script>
  import Code from '#lib/components/Code.svelte';
  import Message from '#lib/components/Message.svelte';
  import ModalImage from '#lib/components/ModalImage.svelte';
  import Page from '#lib/templates/Page.svelte';
  import File from '#lib/components/File.svelte';
</script>

<Page>
  <p>
    Ahora que hemos repasado qué es el formato Markdown y algunas de sus propiedades, vamos a hacer
    una prueba de conversión de <code>.md</code> a módulo. Dentro del entorno de Codiquest, existe
    una herramienta (un <em>parser</em>) de Markdown que se encarga de:
  </p>
  <ol>
    <li>Crear el módulo (si no existe).</li>
    <li>Crear los ficheros <code>.js</code> y <code>.svelte</code> requeridos.</li>
  </ol>
  <p>
    La herramienta en sí está alojada en <code>/tools/module.js</code> y se puede ejecutar de la siguiente
    manera:
  </p>
  <!-- prettier-ignore -->
  <Code codeLang="shell">
node tools/module.js &lt;/ruta/entrada.md&gt; [nombre] [público]
</Code>
  <blockquote>
    <Message type="TIP">
      Aunque no es necesario, sí es recomendable establecer los ficheros markdown en la carpeta <code>
        /src/raw
      </code>
      con un formato de <code>&lt;modulo&gt;.module.md</code> para si luego quieres usar la
      instalación parcial o ejecutar el comando <code>pnpm run module:all</code> lo tengas todo compilado
      y actualizado de una 😉
    </Message>
  </blockquote>
  <p>Siendo los parámetros:</p>
  <ul>
    <li>
      <code>ruta de entrada</code>: Obligatorio. Indica la ruta al fichero Markdown que se va a
      convertir en un módulo de Codiquest.
    </li>
    <li>
      <code>nombre</code>: Opcional. Por defecto, el módulo tomará el nombre del fichero Markdown,
      salvo que le especifiques lo contrario.
    </li>
    <li>
      <code>público</code>: Opcional. Si escribes <code>public</code>, el módulo se crea con
      <code>public: true</code>; si lo omites (o pasas cualquier otra cosa), se crea con
      <code>public: false</code>. También puedes activarlo con la variable de entorno
      <code>PUBLIC=true</code>. En cualquier caso, luego puedes editar
      <code>moduleInfo.public</code> en el fichero del módulo.
    </li>
  </ul>
  <blockquote>
    <Message type="IMPORTANT">
      El <em>parser</em> no es perfecto; he tenido que lidiar con algunas (muchas) excepciones y me
      he encontrado con muchos problemas por el camino. Es un kraken de 1000 cabezas, sin
      arquitectura hexagonal, ni microservicios (what?), ni nada. Pero es mi kraken, y funciona en
      mayor o menor medida. Se pide paciencia y, si algo no funciona, por favor, abre un
      <em>issue</em> en el repositorio. :-)
    </Message>
  </blockquote>
  <p>
    Para ponerlo a prueba, vamos a partir de este fragmento de un fichero de ejemplo, sacado
    directamente de la documentación de Codiquest. Porque sí, como adelantábamos en el módulo
    anterior, toda la documentación se ha creado en base a la misma premisa que los módulos,
    haciendo uso de Markdown para aprovechar la compatibilidad con visores como el de GitHub. 🥳
  </p>
  <h2>Fichero de ejemplo</h2>
  <ol>
    <li>Crea este fichero en <code>src/raw/test.md</code> (o donde quieras, en realidad).</li>
    <li>Copia el contenido de aquí abajo.</li>
    <li>
      Ejecuta, desde tu directorio de trabajo, <code>
        node tools/module.js src/raw/test.md ejemplo_auto public
      </code>.
    </li>
  </ol>
  <!-- prettier-ignore -->
  <File icon="markdown" route="src,raw,test" name="test.md" codeLang="markdown">
# Componentes

Codiquest se planteó, en sus inicios, como una herramienta para enseñar programación de forma dinámica y divertida. El primer módulo que se creó fue el de `Code` (código), para poder ilustrar ejemplos en cualquier lenguaje. Vamos a ir paso a paso por los que están disponibles actualmente, con ejemplos breves.

# Componentes - Code

Para hacer uso del elemento `Code`, podemos importarlo directamente desde la carpeta de componentes y hacer uso del componente de diferentes maneras, tal y como podemos ver a continuación:

##  Bloque Code

La primera forma es usar el bloque `Code`, indicando el lenguaje que queramos resaltar y, en su interior, poner el código que queramos resaltar.

```js
&lt;script&gt;
  import Code from '#lib/components/Code.svelte';
  import Page from '#lib/templates/Page.svelte';
&lt;/script&gt;

&lt;Page&gt;
  &lt;p&gt;
    En el siguiente bloque podemos ver cómo, haciendo uso de la librería Prisma, podemos pintar
    bloques de código (en este caso, del lenguaje javascript)
  &lt;/p&gt;
  &lt;Code codeLang="js"&gt;
    const x = 25;
    let y = 2;
    const sum1 = x + y; // sum1 vale 27
    y = 5;
    const sum2 = x + y; // sum2 vale 32
    console.log(sum1, sum2)
  &lt;/Code&gt;
&lt;/Page&gt;
```

Si ahora recargamos nuestra página, podremos ver el código que acabamos de poner 🤹. ¿Sencillo no? Pues.. no tanto.

⚠️ Debido a **cómo Svelte interpreta algunos caracteres internos** de los scripts, tiene sus limitaciones sobre cómo se interpretan caracteres como las llaves `&#123;&#125;` o los símbolos de menor o mayor que `&lt;&gt;` (necesarios para funciones o bloques HTML, entre otras), teniéndose que reemplazar por sus equivalentes en HTML. Más adelante, cuando veamos cómo automatizar la creación de contenido, esto será un problema del cual **no tendremos que preocuparnos**.

&gt; [!IMPORTANT]
&gt; Hasta la fecha, solo es necesario cambiar `&#123;` por `&amp;#123;` o `&amp;lbrace;`, `&#125;` por `&amp;#125;` o `&amp;rbrace;`, `&lt;` por `&amp;#60;` o `&amp;lt;` y `&gt;` por `&amp;#62;` o `&amp;gt;`. Pero si otro carácter diera problemas, debería solucionarse de igual manera.
</File>
  <p>
    Si todo ha ido bien, deberías ver algo así en tu árbol de directorios y un nuevo módulo agregado
    a tu página de inicio en Codiquest.
  </p>
  <ModalImage
    src="img/auto_module.png"
    alignment="center"
    width=""
    alt="Visualización de nuestro módulo dummy en Codiquest"
    modal="false"
  />

  <hr />
  <h2>Peculiaridades del parser</h2>
  <p>
    Hay que tener en cuenta unas cuantas cosas del <em>parser</em>. Como te habrás dado cuenta, la
    estructura de directorios es prácticamente igual a la que hemos usado al crear un módulo
    manualmente, con la salvedad de que, en este caso, tenemos un <code>import</code> dentro del
    fichero de ejemplo <code>ejemplo_auto.js</code>.
  </p>
  <!-- prettier-ignore -->
  <Code codeLang="js">
export const moduleInfo = &#123;
  title: 'Ejemplo_auto',
  shortDescription: 'Welcome to my ejemplo_auto module!',
  public: true,
  linksTo: 'ejemplo_auto',
  image: 'codibg.webp',
  tags: ['ejemplo_auto'],
  isNew: true
&#125;;

import &#123; levels &#125; from './ejemplo_auto/levels.auto.js'; // &lt;-- Aquí importamos los niveles
import &#123; questions &#125; from './ejemplo_auto/questions.auto.js'; // &lt;-- Aquí importamos las preguntas

export &#123; levels, questions &#125;;
</Code>
  <p>
    El nombre de los ficheros, tanto de niveles como de preguntas, es <code>levels.auto.js</code> y
    <code>questions.auto.js</code>, lo que indica que es un fichero que se ha generado
    automáticamente, por lo que <strong>no</strong> debe editarse manualmente, ya que, si se vuelve
    a ejecutar el comando de convertir (ya sea mediante un <em>workflow</em> de GitHub, de forma
    automatizada o por otra vía), <strong>los cambios se perderán</strong>. El generador también
    crea <code>levels.meta.json</code> y <code>questions.meta.json</code>, que usa
    <code>vite.config.js</code> para preparar las rutas de prerender. Tampoco se editan a mano.
  </p>
  <p>
    Ahora bien, <em>
      ¿Qué pasa con el fichero <code>ejemplo_auto.js</code> de <code>src/modules</code>?
    </em>
    En este caso, el fichero es estático e inmutable (desde el punto de vista del <em>parser</em>)
    una vez que se crea. Lo que implica que ese fichero sí puedes modificarlo a tu antojo para, por
    ejemplo, cambiar los atributos de <code>moduleInfo</code> u organizar los niveles de una forma
    diferente, sin necesidad del fichero <code>levels.auto.js</code> (o su equivalente para las preguntas).
    😄
  </p>
  <blockquote>
    <Message type="IMPORTANT">
      La herramienta <code>tools/module.js</code> solo actualiza el contenido del módulo y el
      fichero <code>levels.auto.js</code>, no el <code>questions.auto.js</code>. Para eso, ya
      veremos el equivalente para las preguntas. De esta forma, siempre que quieras actualizar el
      contenido de tu módulo, podrás usar <code>tools/module.js</code> como herramienta sin temor a modificar
      el resto.
    </Message>
  </blockquote>
  <hr />
  <h2>A considerar</h2>
  <blockquote>
    <Message type="CAUTION">
      Es <strong>muy</strong> importante que cada sección tenga un
      <strong>nombre diferente</strong>. Es decir, no es válido tener dos secciones (<code>#</code>)
      con el mismo nombre (por ejemplo, <code>Variables</code>).
    </Message>
  </blockquote>
  <p>
    ❌ Este ejemplo estaría <strong>mal</strong>, ya que tiene dos apartados con el mismo nombre (<code>
      # Componentes
    </code>).
  </p>
  <!-- prettier-ignore -->
  <File icon="markdown" route="src,raw,test" name="test.md" codeLang="markdown">

</File>
</Page>

<style>
  ul {
    padding-left: 1.5rem;
    margin-left: 0;
    margin-bottom: 10px;
  }

  ol {
    padding-left: 2.5rem;
    margin-left: 0;
    margin-bottom: 10px;
  }

  ol > li {
    list-style-type: decimal-leading-zero;
  }

  ul {
    list-style-type: disc;
    margin-bottom: 10px;
  }

  hr {
    margin: 10px 0 10px 0;
    clear: both;
  }

  code {
    font-family: 'Courier New', Courier, monospace;
    font-size: 0.9rem;
    background-color: #f5f5f5;
    padding: 0.2rem 0.4rem;
    border-radius: 4px;
  }
</style>
