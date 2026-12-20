<!-- File created automatically by Codiquest Converter, do not modify because changes may be lost -->
<script>
  import ModalImage from '#lib/components/ModalImage.svelte';
  import Page from '#lib/templates/Page.svelte';
</script>

<Page>
  <h2>¡Esto es to, esto es todo amigos!</h2>
  <ModalImage
    src="img/codi/thatsall.webp"
    alignment="center"
    width=""
    alt="That's All Devs!"
    modal="false"
  />

  <hr />
  <p>
    Si tienes alguna petición o sugerencia de mejora, no dudes en revisar el apartado de <code>
      Acerca de
    </code>
    y en contactarme por cualquiera de las vías que allí aparecen. Si ves alguna
    <strong>h</strong>errata 😈, crea una <code>pull request</code>, y la revisaré tan pronto como
    sea posible.
  </p>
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
