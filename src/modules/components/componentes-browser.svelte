<!-- File created automatically by Codiquest Converter, do not modify because changes may be lost -->
<script>
  import Code from '$lib/components/Code.svelte';
  import Page from '$lib/templates/Page.svelte';
  import File from '$lib/components/File.svelte';
  import Browser from '$lib/components/Browser.svelte';
</script>

<Page>
  <p>
    El componente <code>Browser</code> es meramente decorativo. Sirve para encajar contenido (sea HTML
    o no) dentro de la vista de una ventana de un navegador.
  </p>
  <!-- prettier-ignore -->
  <File icon="svelte" route="src,modules,foo" name="test.svelte" codeLang="js">
&lt;script&gt;
  import Message from '$lib/components/Message.svelte';
  import Page from '$lib/templates/Page.svelte';
  import Code from '$lib/components/Code.svelte';
  import Browser from '$lib/components/Browser.svelte';
&lt;/script&gt;

&lt;Page&gt;
  &lt;Browser&gt;
    &lt;p&gt;Vamos a ver cómo crear una constante x y asignarle el valor 1+2&lt;/p&gt;
    &lt;Code codeLang="js"&gt;
      const x = 1 + 2;
    &lt;/Code&gt;
  &lt;/Browser&gt;
&lt;/Page&gt;
</File>
  <p>El resultado de este fichero sería:</p>
  <Browser>
    <p>Vamos a ver cómo crear una constante x y asignarle el valor 1 + 2</p>
    <!-- prettier-ignore -->
    <Code codeLang="js">
const x = 1 + 2;
</Code>
  </Browser>
  <h2>Atributos</h2>
  <p>El componente <code>Browser</code> no tiene atributos.</p>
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
