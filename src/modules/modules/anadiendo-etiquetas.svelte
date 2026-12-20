<!-- File created automatically by Codiquest Converter, do not modify because changes may be lost -->
<script>
  import Page from '$lib/templates/Page.svelte';
  import File from '$lib/components/File.svelte';
</script>

<Page>
  <p>
    ¿Has visto la barra superior junto a la sección <strong>Documentación</strong> (o si la ves en
    móvil, la lupa en la parte superior)? Eso es una <strong>barra de búsqueda</strong> que nos
    ayuda a <strong>localizar el contenido</strong> de manera rápida y sencilla. Su funcionamiento
    es sencillo: busca en los <strong>títulos</strong> de los niveles y páginas las palabras que introduzcas.
  </p>
  <p>
    <strong>¿Y eso es todo?</strong> No, todavía hay más. En cada nivel podemos incluir un campo
    llamado <code>labels</code>, que permite añadir <strong>palabras clave o etiquetas</strong>
    relacionadas con ese contenido. Esto facilita que la búsqueda sea más precisa y efectiva, ya que
    no solo busca en los títulos, sino también en estas etiquetas extras. De este modo, el contenido
    es mucho más <strong>accesible</strong> y <strong>fácil de encontrar</strong>. ¿No es
    fantástico? 🤗
  </p>
  <File icon="js" route="src,modules" name="dummy.js" codeLang="js">
    export const moduleInfo = &#123; title: 'Instalando Codiquest', shortDescription: 'Este es mi
    módulo de ejemplo, de momento un poco vacío, ¿no?', public: true, linksTo: 'dummy' &#125;;
    export const levels = [ &#123; page: 'index' &#125;, &#123; page: 'basic/helloworld', title:
    'Bienvenid@s' &#125;, &#123; title: 'Enlace al módulo chuchu', module: 'chuchu', labels: [
    'etiquetaA', 'etiquetaB' ] &#125; ];
  </File>
  <p>
    De esta forma, además de poder encontrar la página por palabras sueltas como &quot;enlace&quot;,
    &quot;módulo&quot; o &quot;chuchu&quot;, también podremos localizarla mediante las etiquetas
    &quot;etiquetaA&quot; y &quot;etiquetaB&quot;. Estas etiquetas aparecerán visibles en el listado
    general cuando se muestre el módulo, facilitando la búsqueda y haciendo el contenido más
    accesible y fácil de encontrar.
  </p>
</Page>

<style>
  code {
    font-family: 'Courier New', Courier, monospace;
    font-size: 0.9rem;
    background-color: #f5f5f5;
    padding: 0.2rem 0.4rem;
    border-radius: 4px;
  }
</style>
