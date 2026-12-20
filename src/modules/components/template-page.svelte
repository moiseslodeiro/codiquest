<!-- File created automatically by Codiquest Converter, do not modify because changes may be lost -->
<script>
  import Page from '#lib/templates/Page.svelte';
  import File from '#lib/components/File.svelte';
</script>

<Page>
  <p>
    <strong>Page</strong> es un componente que recibe contenido y lo adapta visualmente al espacio
    disponible, aplicando los estilos necesarios e incluyendo componentes como
    <code>NextLevelButton</code> para avanzar de página, por ejemplo.
  </p>
  <p>
    Hasta ahora, nuestro fichero <code>src/modules/dummy/basic/helloworld.svelte</code> se veía así:
  </p>
  <!-- prettier-ignore -->
  <File icon="svelte" route="src,modules,dummy,basic" name="helloworld.svelte" codeLang="html">
Hola mundo 🌍
</File>
  <p>
    Vamos a cambiar el contenido del fichero helloworld.svelte para hacerlo visualmente más
    atractivo.
  </p>
  <!-- prettier-ignore -->
  <File icon="svelte" route="src,modules,dummy,basic" name="helloworld.svelte" codeLang="html">
&lt;script&gt;
  import Page from '#lib/templates/Page.svelte';
&lt;/script&gt;
&lt;Page&gt;
  &lt;p class="mt-4"&gt;Hola mundo 🌍&lt;/p&gt;
&lt;/Page&gt;
</File>
  <p>
    Si <strong>recargas</strong> ahora tu página (o si el <em>hot-reload</em> está activo) verás que ahora
    aparecen varios elementos en pantalla que antes no estaban, como las pestañas de &#39;Contenido&#39;
    y un botón que dice: &#39;Esto es todo, ¡vuelve pronto para más!&#39;, indicando que el módulo ha
    llegado a su fin. Si haces clic en la pestaña de recursos, verás un enlace a Wikipedia.
  </p>
  <p>
    Este tipo de plantilla (<code>Page</code>) sirve para mostrar contenido textual en nuestra
    página y crear referencias que sirvan de apoyo a nuestro material. Puedes agregar nuevos iconos
    de enlace editando el fichero <code>src/lib/components/IconList.svelte</code>.
  </p>
  <h2>Añadiendo la pestaña de recursos</h2>
  <p>
    Dentro de la plantilla <code>Page</code>, es posible añadir una pestaña que incluya un listado
    de recursos (enlaces) que pueden ser de utilidad para reforzar el contenido explicado en esta
    página. Para ello, crea una constante <code>resources</code> y añádela como parámetro al componente
    Page, tal y como se muestra a continuación.
  </p>
  <!-- prettier-ignore -->
  <File icon="svelte" route="src,modules,dummy,basic" name="helloworld.svelte" codeLang="html">
&lt;script&gt;
  import Page from '#lib/templates/Page.svelte';
  export const resources = [
    &#123;
      url: 'https://es.wikipedia.org/wiki/Hola_mundo',
      title: 'Hello World!'
    &#125;
  ];
&lt;/script&gt;
&lt;Page &#123;resources&#125; &gt;
  &lt;p class="mt-4"&gt;Hola mundo 🌍&lt;/p&gt;
&lt;/Page&gt;
</File>
  <p>
    Si todo ha ido bien, al recargar la página verás el mismo contenido de antes, <strong>
      pero
    </strong> con una nueva pestaña de recursos.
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
