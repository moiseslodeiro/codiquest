<!-- File created automatically by Codiquest Converter, do not modify because changes may be lost -->
<script>
  import Message from '#lib/components/Message.svelte';
  import Page from '#lib/templates/Page.svelte';
  import File from '#lib/components/File.svelte';
</script>

<Page>
  <p>
    El bloque <code>File</code> sí que es «único», ya que no es un formato que pueda representar,
    por ejemplo, la sintaxis extendida de GitHub. Si quieres representar un fichero de texto o de
    código, puedes hacerlo con el bloque <code>File</code>.
  </p>
  <blockquote>
    <Message type="IMPORTANT">
      Si, por un casual, quieres utilizar el bloque <code>File</code> dentro de otro bloque
      <code>File</code>
      para mostrar cómo se vería el bloque (<em>inception</em>) y debido a incompatibilidades con
      los <em>tokens</em> a la hora de procesar el fichero Markdown, es necesario escapar las
      comillas iniciales (<code>&#39;</code>). Revisa el fichero <code>modules_auto.md</code> de la
      carpeta <code>docs</code> para obtener más información sobre cómo está representado esto. ⬇️
    </Message>
  </blockquote>
  <!-- prettier-ignore -->
  <File icon="markdown" route="src" name="test.md" codeLang="md">
¡Ahora veremos cómo imprimir los valores del 0 al 9 en javascript!

```` File icon="js" route="src,foo" name="test.js" codeLang="js"
for(let i = 0; i &lt; 10; i++) &#123;
  console.log(i);
)

````
</File>
  <p>Esto daría como resultado:</p>
  <hr />
  <p>¡Ahora veremos cómo imprimir los valores del 0 al 9 en javascript!</p>
  <!-- prettier-ignore -->
  <File icon="js" route="src,foo" name="test.js" codeLang="js">
for(let i = 0; i &lt; 10; i++) &#123;
  console.log(i);
)
</File>
  <blockquote>
    <Message type="NOTE">
      Es el bloque más inestable; puede que, si le falta alguno de los parámetros, como <code>
        codeLang
      </code>, <code>name</code>, <code>route</code> o <code>icon</code>, falle y no se visualice
      bien.
    </Message>
  </blockquote>
</Page>

<style>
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
