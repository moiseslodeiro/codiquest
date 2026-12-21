<!-- File created automatically by Codiquest Converter, do not modify because changes may be lost -->
<script>
  import Code from '#lib/components/Code.svelte';
  import Message from '#lib/components/Message.svelte';
  import Page from '#lib/templates/Page.svelte';
  import File from '#lib/components/File.svelte';
  import Browser from '#lib/components/Browser.svelte';
</script>

<Page>
  <p>
    Para utilizar el elemento <code>Code</code>, puedes importarlo directamente desde la carpeta de
    componentes y emplearlo de diversas maneras, como se muestra a continuación:
  </p>
  <h2>Bloque Code</h2>
  <p>
    La primera forma es usar el bloque <code>Code</code>, indicando el lenguaje que queramos
    resaltar y, en su interior, el código que queramos mostrar.
  </p>
  <blockquote>
    <Message type="NOTE">
      Aunque lo mencionaremos más adelante, en este segmento también importamos el template <code>
        Page
      </code>, que servirá para añadir algo de estilo a esa página en concreto y, además, añadir, de
      forma automática, componentes como los botones para avanzar o retroceder de página.
    </Message>
  </blockquote>
  <!-- prettier-ignore -->
  <Code codeLang="js">
&lt;script&gt;
  import Code from '#lib/components/Code.svelte';
  import Page from '#lib/templates/Page.svelte';
&lt;/script&gt;

&lt;Page&gt;
  &lt;p&gt;
    En el siguiente bloque podemos ver cómo, haciendo uso de la librería Prisma, podemos mostrar
    bloques de código (en este caso, del lenguaje javascript)
  &lt;/p&gt;
  &lt;Code codeLang="js"&gt;
    const x = 25;
    let y = 2;
    const sum1 = x + y; // sum1 vale 27
    y = 5;
    const sum2 = x + y; // sum2 vale 32; console.log(sum1, sum2)
  &lt;/Code&gt;
&lt;/Page&gt;
</Code>
  <p>
    Si ahora recargamos nuestra página, podremos ver el código que acabamos de poner 🤹. ¿Sencillo,
    no? Pues... no tanto.
  </p>
  <p>
    ⚠️ Debido a <strong>cómo Svelte interpreta algunos caracteres internos</strong> de los scripts,
    existen limitaciones con caracteres como las llaves <code>&#123;&#125;</code> o los símbolos de
    menor o mayor que <code>&lt;&gt;</code> (necesarios para funciones o bloques HTML, entre otras),
    teniéndose que reemplazar por sus equivalentes en HTML. Más adelante, cuando veamos cómo
    automatizar la creación de contenido, esto será un problema del cual
    <strong>no tendremos que preocuparnos</strong>.
  </p>
  <blockquote>
    <Message type="IMPORTANT">
      Hasta la fecha, solo es necesario reemplazar <code>&#123;</code> por <code>&amp;#123;</code> o
      <code>&amp;lbrace;</code>, <code>&#125;</code> por <code>&amp;#125;</code> o
      <code>&amp;rbrace;</code>, <code>&lt;</code> por <code>&amp;#60;</code> o
      <code>&amp;lt;</code>
      y <code>&gt;</code> por <code>&amp;#62;</code> o <code>&amp;gt;</code>. Si algún otro carácter
      causa problemas, habría que encontrar una solución similar.
    </Message>
  </blockquote>
  <p>
    De este modo, si quieres mostrar una función, el resultado <strong>dentro</strong> del bloque
    <code>Code</code> debería verse así:
  </p>
  <!-- prettier-ignore -->
  <Code codeLang="js">
function suma(a, b) &amp;lbrace; // &lt;-- lbrace es &#123;
  return a + b;
&amp;rbrace; // &lt;-- rbrace es &#125;

if (suma(1, 2) &amp;lt; 4) &amp;lbrace; // &lt;-- lt es &lt; , lbrace es &#123;
  console.log('Las matemáticas siguen siendo matemáticas');
&amp;rbrace; // &lt;-- rbrace es &#125;
</Code>
  <p>Para que se muestre así:</p>
  <Browser>
    <!-- prettier-ignore -->
    <Code codeLang="js">
function suma(a, b) &#123;
  return a + b;
&#125;

if (suma(1, 2) &lt; 4) &#123;
  console.log('Las matemáticas siguen siendo matemáticas');
&#125;
</Code>
  </Browser>
  <p>Para que luego pueda aparecer así:</p>
  <Browser>
    <!-- prettier-ignore -->
    <Code codeLang="js">
function suma(a, b) &#123;
  return a + b;
&#125;

if (suma(1, 2) &lt; 4) &#123;
  console.log('Las matemáticas siguen siendo matemáticas');
&#125;
</Code>
  </Browser>
  <h2>Usando codeBlock</h2>
  <p>
    La primera opción es limpia en cuanto a formato, pero, como habíamos comentado, algo engorrosa
    si se quiere hacer uso de elementos que pueden ser disruptivos para Svelte (como los <code>
      &#123;&#125;
    </code>). ¡Pero existen alternativas! En lugar de hacer uso del bloque <code>Code</code> tal
    cual, con el código dentro, se puede incluir el código dentro del atributo
    <code>codeBlock</code>
    o utilizar una <code>constante</code> con una <code>string multilínea</code> y pasar esa variable
    como parámetro al componente. Dos ejemplos:
  </p>
  <!-- prettier-ignore -->
  <Code codeLang="js">
&lt;script&gt;
  import Code from '#lib/components/Code.svelte';
  import Page from '#lib/templates/Page.svelte';
&lt;/script&gt;

&lt;Page&gt;
  &lt;p&gt;
    En el siguiente bloque podemos ver cómo, haciendo uso de la librería Prisma, podemos mostrar
    bloques de código (en este caso, del lenguaje javascript)
  &lt;/p&gt;
  &lt;!-- Fíjate que estamos metiendo el bloque de código directamente en `codeBlock` --&gt;
  &lt;Code codeLang="js" codeBlock=&#123;`function suma(a, b) &#123;
  return a + b;
&#125;

if (suma(1, 2) &lt; 4) &#123;
  console.log('Las matemáticas siguen siendo matemáticas');
&#125;`&#125; /&gt;
&lt;/Page&gt;

</Code><Code codeLang="js">
    &lt;script&gt; import Code from '#lib/components/Code.svelte'; import Page from
    '#lib/templates/Page.svelte'; const codeBlock = `function suma(a, b) &#123; return a + b; &#125;
    if (suma(1, 2) &lt; 4) &#123; console.log('Las matemáticas siguen siendo matemáticas'); &#125;`
    &lt;/script&gt; &lt;Page&gt; &lt;p&gt; En el siguiente bloque podemos ver cómo, haciendo uso de
    la librería Prisma, podemos mostrar bloques de código (en este caso, del lenguaje javascript)
    &lt;/p&gt; &lt;Code codeLang="js" codeBlock=&#123;codeBlock&#125; /&gt; &lt;/Page&gt;
  </Code>
  <blockquote>
    <Message type="TIP">
      Aquí lo único que hay que tener en cuenta es que se debe tener cuidado con las comillas de
      acento grave (backtick) (<code>
        ), debido a que es el carácter que se utiliza como inicio y fin de una
      </code>string` multilínea.
    </Message>
  </blockquote>
  <h2>Añadiendo lenguajes al resaltado de sintaxis</h2>
  <p>
    Por motivos de optimización, no todos los lenguajes o sintaxis se encuentran dentro de la lista
    de posibles lenguajes. Por defecto, el módulo que le da color al código, <code>prismjs</code>,
    viene cargado con los siguientes lenguajes (y sintaxis): <code>html</code>, <code>xml</code>,
    <code>bash</code>, <code>svg</code>, <code>css</code>, <code>c-like</code>,
    <code>javascript</code>, <code>docker</code>, <code>git</code>, <code>go</code>,
    <code>hcl</code>, <code>java</code>, <code>kotlin</code>, <code>markdown</code>,
    <code>php</code>, <code>psql</code>, <code>powershell</code>, <code>python</code>,
    <code>regex</code>, <code>ruby</code>, <code>rust</code>, <code>sql</code>,
    <code>typescript</code>
    y <code>yaml</code>. En resumen, aquellos pertenecientes al top 10 de 2025 y los que he
    considerado útiles para esta plataforma 😄.
  </p>
  <p>
    Lo bueno es que añadir o quitar un lenguaje es trivial. Primero, visita la página de <a
      href="https://prismjs.com/download#themes=prism-funky&amp;languages=markup+css+clike+javascript+docker+git+go+go-module+hcl+java+kotlin+markdown+markup-templating+php+plsql+powershell+python+regex+ruby+rust+sql+typescript+yaml"
      class="link link-primary external"
      target="_blank"
      rel="noopener noreferrer"
    >
      prismjs
    </a> con los lenguajes comentados con anterioridad pre-marcados.
  </p>
  <p>
    Una vez abierta la página, solo debes seleccionar aquellos lenguajes o sintaxis que quieras
    resaltar, copiar el bloque de <code>javascript</code> que aparece en la parte inferior y pegarlo
    en el fichero <code>prism.js</code>, que se encuentra dentro de
    <code>src/lib/third/prism/prism.js</code>. Salvo que se quiera cambiar el esquema de colores o
    añadir alguno de los plugins que ofrece prismjs, no es necesario modificar el fichero CSS,
    localizado también bajo <code>src/lib/third/prism/</code>.
  </p>
  <p>
    Una vez que el lenguaje se incluya dentro del fichero <code>prism.js</code>, se puede usar
    dentro de los bloques, en el atributo <code>codeLang</code> del componente.
  </p>
  <h3>Ejemplo</h3>
  <p>
    Vamos a ilustrar cómo meter un nuevo lenguaje o resaltado de sintaxis en nuestro código. Para
    ello, tal y como comentamos en el apartado anterior, abriremos el archivo <code>prism.js</code>.
  </p>
  <!-- prettier-ignore -->
  <File icon="js" name="prism.js" route="src,lib,third,prism" codeLang="js">
/* PrismJS 1.30.0
https://prismjs.com/download#themes=prism-funky&amp;languages=markup+css+clike+javascript+bash+c+csharp+cpp+django+docker+git+go+graphql+hcl+http+java+makefile+markdown+markup-templating+pcaxis+php+plsql+regex+ruby+rust+sql+typescript+yaml */
var _self="undefined"!=typeof window?window:"undefined"!=typeof WorkerGlobalScope&amp;&amp;self instanceof WorkerGlobalScope?self:&#123;&#125;,Prism=function(e)&#123;var n=/(?:^|\s)lang(?:uage)?-([\w-]+)(?=\s|$)/i,t=0,r=&#123;&#125;,a=&#123;manual:e.Prism&amp;&amp;e.Prism.manual,disableWorkerMessageHandler:e.Prism&amp;&amp;e.Prism.disableWorkerMessageHandler,util:&#123;encode:function e(n)&#123;return n instanceof i?new i(n.type,e(n.content),n.alias):Array.isArray(n)?n.map(e):n.replace(/&amp;/g,"&amp;amp;").replace(/&lt;/g,"&amp;lt;").replace(/\u00a0/g," ")&#125;,type:function(e)&#123;return Object.prototype.toString.call(e).slice(8,-1)&#125;,objId:function(e)&#123;return e.__id||Object.defineProperty(e,"__id",&#123;value:++t&#125;),e.__id&#125;,clone:function e(n,t)&#123;var r,i;switch(t=t||&#123;&#125;,a.util.type(n))&#123;case"Object":if(i=a.util.objId(n),t[i])return t[i];for(var l in r=&#123;&#125;,t[i]=r,n)n.hasOwnProperty(l)&amp;&amp;(r[l]=e(n[l],t));return r;case"Array":return i=a.util.objId(n),t[i]?t[i]:(r=[],t[i]=r,n.forEach((function(n,a)&#123;r[a]=e(n,t)&#125;)),r);default:return n&#125;&#125;,getLanguage:function(e)&#123;for(;e;)&#123;var t=n.exec(e.className);if(t)return t[1].toLowerCase();e=e.parentElement&#125;return"none"&#125;,setLanguage:function(e,t)&#123;e.className=e.className.replace(RegExp(n,"gi"),""),e.classList.add("language-"+t)&#125;,currentScript:function()&#123;if("undefined"==typeof document)return null;if(document.currentScript&amp;&amp;"SCRIPT"===document.currentScript.tagName)return document.currentScript;try&#123;throw new Error&#125;catch(r)&#123;var e=(/at [^(\r\n]*\((.*):[^:]+:[^:]+\)$/i.exec(r.stack)||[])[1];if(e)&#123;var n=document.getElementsByTagName("script");for(var t in n)if(n[t].src==e)return n[t]&#125;return null&#125;&#125;,isActive:function(e,n,t)&#123;for(var r="no-"+n;e;)&#123;var a=e.classList;if(a.contains(n))return!0;if(a.contains(r))return!1;e=e.parentElement&#125;return!!t&#125;&#125;,languages:&#123;plain:r,plaintext:r,text:r,txt:r,extend:function(e,n)&#123;var t=a.util.clone(a.languages[e]);for(var r in n)t[r]=n[r];return t&#125;,insertBefore:function(e,n,t,r)&#123;var i=(r=r||a.languages)[e],l=&#123;&#125;;for(var o in i)if(i.hasOwnProperty(o))&#123;if(o==n)for(var s in t)t.hasOwnProperty(s)&amp;&amp;(l[s]=t[s]);t.hasOwnProperty(o)||(l[o]=i[o])&#125;var u=r[e];return r[e]=l,a.languages.DFS(a.languages,(function(n,t)&#123;t===u&amp;&amp;n!=e&amp;&amp;(this[n]=l)&#125;)),l&#125;,DFS:function e(n,t,r,i)&#123;i=i||&#123;&#125;;var l=a.util.objId;for(var o in n)if(n.hasOwnProperty(o))&#123;t.call(n,o,n[o],r||o);var s=n[o],u=a.util.type(s);"Object"!==u||i[l(s)]?"Array"!==u||i[l(s)]||(i[l(s)]=!0,e(s,t,o,i)):(i[l(s)]=!0,e(s,t,null,i))&#125;&#125;&#125;,plugins:&#123;&#125;,highlightAll:function(e,n)&#123;a.highlightAllUnder(document,e,n)&#125;,highlightAllUnder:function(e,n,t)&#123;var r=&#123;callback:t,container:e,selector:'code[class*="language-"], [class*="language-"] code, code[class*="lang-"], [class*="lang-"] code'&#125;;a.hooks.run("before-highlightall",r),r.elements=Array.prototype.slice.apply(r.container.querySelectorAll(r.selector)),a.hooks.run("before-all-elements-highlight",r);for(var i,l=0;i=r.elements[l++];)a.highlightElement(i,!0===n,r.callback)&#125;,highlightElement:function(n,t,r)&#123;var i=a.util.getLanguage(n),l=a.languages[i];a.util.setLanguage(n,i);var o=n.parentElement;o&amp;&amp;"pre"===o.nodeName.toLowerCase()&amp;&amp;a.util.setLanguage(o,i);var s=&#123;element:n,language:i,grammar:l,code:n.textContent&#125;;function u(e)&#123;s.highlightedCode=e,a.hooks.run("before-insert",s),s.element.innerHTML=s.highlightedCode,a.hooks.run("after-highlight",s),a.hooks.run("complete",s),r&amp;&amp;r.call(s.element)&#125;if(a.hooks.run("before-sanity-check",s),(o=s.element.parentElement)&amp;&amp;"pre"===o.nodeName.toLowerCase()&amp;&amp;!o.hasAttribute("tabindex")&amp;&amp;o.setAttribute("tabindex","0"),!s.code)return a.hooks.run("complete",s),void(r&amp;&amp;r.call(s.element));if(a.hooks.run("before-highlight",s),s.grammar)if(t&amp;&amp;e.Worker)&#123;var c=new Worker(a.filename);c.onmessage=function(e)&#123;u(e.data)&#125;,c.postMessage(JSON.stringify(&#123;language:s.language,code:s.code,immediateClose:!0&#125;))&#125;else u(a.highlight(s.code,s.grammar,s.language));else u(a.util.encode(s.code))&#125;,highlight:function(e,n,t)&#123;var r=&#123;code:e,grammar:n,language:t&#125;;if(a.hooks.run("before-tokenize",r),!r.grammar)throw new Error('The language "'+r.language+'" has no grammar.');return r.tokens=a.tokenize(r.code,r.grammar),a.hooks.run("after-tokenize",r),i.stringify(a.util.encode(r.tokens),r.language)&#125;,tokenize:function(e,n)&#123;var t=n.rest;if(t)&#123;for(var r in t)n[r]=t[r];delete n.rest&#125;var a=new s;return u(a,a.head,e),o(e,a,n,a.head,0),function(e)&#123;for(var n=[],t=e.head.next;t!==e.tail;)n.push(t.value),t=t.next;return n&#125;(a)&#125;,hooks:&#123;all:&#123;&#125;,add:function(e,n)&#123;var t=a.hooks.all;t[e]=t[e]||[],t[e].push(n)&#125;,run:function(e,n)&#123;var t=a.hooks.all[e];if(t&amp;&amp;t.length)for(var r,i=0;r=t[i++];)r(n)&#125;&#125;,Token:i&#125;;function i(e,n,t,r)&#123;this.type=e,this.content=n,this.alias=t,this.length=0|(r||"").length&#125;function l(e,n,t,r)&#123;e.lastIndex=n;var a=e.exec(t);if(a&amp;&amp;r&amp;&amp;a[1])&#123;var i=a[1].length;a.index+=i,a[0]=a[0].slice(i)&#125;return a&#125;function o(e,n,t,r,s,g)&#123;for(var f in t)if(t.hasOwnProperty(f)&amp;&amp;t[f])&#123;var h=t[f];h=Array.isArray(h)?h:[h];for(var d=0;d&lt;h.length;++d)&#123;if(g&amp;&amp;g.cause==f+","+d)return;var v=h[d],p=v.inside,m=!!v.lookbehind,y=!!v.greedy,k=v.alias;if(y&amp;&amp;!v.pattern.global)&#123;var x=v.pattern.toString().match(/[imsuy]*$/)[0];v.pattern=RegExp(v.pattern.source,x+"g")&#125;for(var b=v.pattern||v,w=r.next,A=s;w!==n.tail&amp;&amp;!(g&amp;&amp;A&gt;=g.reach);A+=w.value.length,w=w.next)&#123;var P=w.value;if(n.length&gt;e.length)return;if(!(P instanceof i))&#123;var E,S=1;if(y)&#123;if(!(E=l(b,A,e,m))||E.index&gt;=e.length)break;var L=E.index,O=E.index+E[0].length,C=A;for(C+=w.value.length;L&gt;=C;)C+=(w=w.next).value.length;if(A=C-=w.value.length,w.value instanceof i)continue;for(var j=w;j!==n.tail&amp;&amp;(C&lt;O||"string"==typeof j.value);j=j.next)S++,C+=j.value.length;S--,P=e.slice(A,C),E.index-=A&#125;else if(!(E=l(b,0,P,m)))continue;L=E.index;var N=E[0],_=P.slice(0,L),M=P.slice(L+N.length),W=A+P.length;g&amp;&amp;W&gt;g.reach&amp;&amp;(g.reach=W);var I=w.prev;if(_&amp;&amp;(I=u(n,I,_),A+=_.length),c(n,I,S),w=u(n,I,new i(f,p?a.tokenize(N,p):N,k,N)),M&amp;&amp;u(n,w,M),S&gt;1)&#123;var T=&#123;cause:f+","+d,reach:W&#125;;o(e,n,t,w.prev,A,T),g&amp;&amp;T.reach&gt;g.reach&amp;&amp;(g.reach=T.reach)&#125;&#125;&#125;&#125;&#125;&#125;function s()&#123;var e=&#123;value:null,prev:null,next:null&#125;,n=&#123;value:null,prev:e,next:null&#125;;e.next=n,this.head=e,this.tail=n,this.length=0&#125;function u(e,n,t)&#123;var r=n.next,a=&#123;value:t,prev:n,next:r&#125;;return n.next=a,r.prev=a,e.length++,a&#125;function c(e,n,t)&#123;for(var r=n.next,a=0;a&lt;t&amp;&amp;r!==e.tail;a++)r=r.next;n.next=r,r.prev=n,e.length-=a&#125;if(e.Prism=a,i.stringify=function e(n,t)&#123;if("string"==typeof n)return n;if(Array.isArray(n))&#123;var r="";return n.forEach((function(n)&#123;r+=e(n,t)&#125;)),r&#125;var i=&#123;type:n.type,content:e(n.content,t),tag:"span",classes:["token",n.type],attributes:&#123;&#125;,language:t&#125;,l=n.alias;l&amp;&amp;(Array.isArray(l)?Array.prototype.push.apply(i.classes,l):i.classes.push(l)),a.hooks.run("wrap",i);var o="";for(var s in i.attributes)o+=" "+s+'="'+(i.attributes[s]||"").replace(/"/g,"&amp;quot;")+'"';return"&lt;"+i.tag+' class="'+i.classes.join(" ")+'"'+o+"&gt;"+i.content+"&lt;/"+i.tag+"&gt;"&#125;,!e.document)return e.addEventListener?(a.disableWorkerMessageHandler||e.addEventListener("message",(function(n)&#123;var t=JSON.parse(n.data),r=t.language,i=t.code,l=t.immediateClose;e.postMessage(a.highlight(i,a.languages[r],r)),l&amp;&amp;e.close()&#125;),!1),a):a;var g=a.util.currentScript();function f()&#123;a.manual||a.highlightAll()&#125;if(g&amp;&amp;(a.filename=g.src,g.hasAttribute("data-manual")&amp;&amp;(a.manual=!0)),!a.manual)&#123;var h=document.readyState;"loading"===h||"interactive"===h&amp;&amp;g&amp;&amp;g.defer?document.addEventListener("DOMContentLoaded",f):window.requestAnimationFrame?window.requestAnimationFrame(f):window.setTimeout(f,16)&#125;return a&#125;(_self);"undefined"!=typeof module&amp;&amp;module.exports&amp;&amp;(module.exports=Prism),"undefined"!=typeof global&amp;&amp;(global.Prism=Prism);
Prism.languages.markup=&#123;comment:&#123;pattern:/&lt;!--(?:(?!&lt;!--)[\s\S])*?--&gt;/,greedy:!0&#125;,prolog:&#123;pattern:/&lt;\?[\s\S]+?\?&gt;/,greedy:!0&#125;,doctype:&#123;pattern:/&lt;!DOCTYPE(?:[^&gt;"'[\]]|"[^"]*"|'[^']*')+(?:\[(?:[^&lt;"'\]]|"[^"]*"|'[^']*'|&lt;(?!!--)|&lt;!--(?:[^-]|-(?!-&gt;))*--&gt;)*\]\s*)?&gt;/i,greedy:!0,inside:&#123;"internal-subset":&#123;pattern:/(^[^\[]*\[)[\s\S]+(?=\]&gt;$)/,lookbehind:!0,greedy:!0,inside:null&#125;,string:&#123;pattern:/"[^"]*"|'[^']*'/,greedy:!0&#125;,punctuation:/^&lt;!|&gt;$|[[\]]/,"doctype-tag":/^DOCTYPE/i,name:/[^\s&lt;&gt;'"]+/&#125;&#125;,cdata:&#123;pattern:/&lt;!\[CDATA\[[\s\S]*?\]\]&gt;/i,greedy:!0&#125;,tag:&#123;pattern:/&lt;\/?(?!\d)[^\s&gt;\/=$&lt;%]+(?:\s(?:\s*[^\s&gt;\/=]+(?:\s*=\s*(?:"[^"]*"|'[^']*'|[^\s'"&gt;=]+(?=[\s&gt;]))|(?=[\s/&gt;])))+)?\s*\/?&gt;/,greedy:!0,inside:&#123;tag:&#123;pattern:/^&lt;\/?[^\s&gt;\/]+/,inside:&#123;punctuation:/^&lt;\/?/,namespace:/^[^\s&gt;\/:]+:/&#125;&#125;,"special-attr":[],"attr-value":&#123;pattern:/=\s*(?:"[^"]*"|'[^']*'|[^\s'"&gt;=]+)/,inside:&#123;punctuation:[&#123;pattern:/^=/,alias:"attr-equals"&#125;,&#123;pattern:/^(\s*)["']|["']$/,lookbehind:!0&#125;]&#125;&#125;,punctuation:/\/?&gt;/,"attr-name":&#123;pattern:/[^\s&gt;\/]+/,inside:&#123;namespace:/^[^\s&gt;\/:]+:/&#125;&#125;&#125;&#125;,entity:[&#123;pattern:/&amp;[\da-z]&#123;1,8&#125;;/i,alias:"named-entity"&#125;,/&amp;#x?[\da-f]&#123;1,8&#125;;/i]&#125;,Prism.languages.markup.tag.inside["attr-value"].inside.entity=Prism.languages.markup.entity,Prism.languages.markup.doctype.inside["internal-subset"].inside=Prism.languages.markup,Prism.hooks.add("wrap",(function(a)&#123;"entity"===a.type&amp;&amp;(a.attributes.title=a.content.replace(/&amp;amp;/,"&amp;"))&#125;)),Object.defineProperty(Prism.languages.markup.tag,"addInlined",&#123;value:function(a,e)&#123;var s=&#123;&#125;;s["language-"+e]=&#123;pattern:/(^&lt;!\[CDATA\[)[\s\S]+?(?=\]\]&gt;$)/i,lookbehind:!0,inside:Prism.languages[e]&#125;,s.cdata=/^&lt;!\[CDATA\[|\]\]&gt;$/i;var t=&#123;"included-cdata":&#123;pattern:/&lt;!\[CDATA\[[\s\S]*?\]\]&gt;/i,inside:s&#125;&#125;;t["language-"+e]=&#123;pattern:/[\s\S]+/,inside:Prism.languages[e]&#125;;var n=&#123;&#125;;n[a]=&#123;pattern:RegExp("(&lt;__[^&gt;]*&gt;)(?:&lt;!\\[CDATA\\[(?:[^\\]]|\\](?!\\]&gt;))*\\]\\]&gt;|(?!&lt;!\\[CDATA\\[)[^])*?(?=&lt;/__&gt;)".replace(/__/g,(function()&#123;return a&#125;)),"i"),lookbehind:!0,greedy:!0,inside:t&#125;,Prism.languages.insertBefore("markup","cdata",n)&#125;&#125;),Object.defineProperty(Prism.languages.markup.tag,"addAttribute",&#123;value:function(a,e)&#123;Prism.languages.markup.tag.inside["special-attr"].push(&#123;pattern:RegExp("(^|[\"'\\s])(?:"+a+")\\s*=\\s*(?:\"[^\"]*\"|'[^']*'|[^\\s'\"&gt;=]+(?=[\\s&gt;]))","i"),lookbehind:!0,inside:&#123;"attr-name":/^[^\s=]+/,"attr-value":&#123;pattern:/=[\s\S]+/,inside:&#123;value:&#123;pattern:/(^=\s*(["']|(?!["'])))\S[\s\S]*(?=\2$)/,lookbehind:!0,alias:[e,"language-"+e],inside:Prism.languages[e]&#125;,punctuation:[&#123;pattern:/^=/,alias:"attr-equals"&#125;,/"|'/]&#125;&#125;&#125;&#125;)&#125;&#125;),Prism.languages.html=Prism.languages.markup,Prism.languages.mathml=Prism.languages.markup,Prism.languages.svg=Prism.languages.markup,Prism.languages.xml=Prism.languages.extend("markup",&#123;&#125;),Prism.languages.ssml=Prism.languages.xml,Prism.languages.atom=Prism.languages.xml,Prism.languages.rss=Prism.languages.xml;
!function(s)&#123;var e=/(?:"(?:\\(?:\r\n|[\s\S])|[^"\\\r\n])*"|'(?:\\(?:\r\n|[\s\S])|[^'\\\r\n])*')/;s.languages.css=&#123;comment:/\/\*[\s\S]*?\*\//,atrule:&#123;pattern:RegExp("@[\\w-](?:[^;&#123;\\s\"']|\\s+(?!\\s)|"+e.source+")*?(?:;|(?=\\s*\\&#123;))"),inside:&#123;rule:/^@[\w-]+/,"selector-function-argument":&#123;pattern:/(\bselector\s*\(\s*(?&lt;ModalImage src="" alignment="" width="" alt="\s)]))(?:[^()\s]|\s+(?![\s)])|\((?:[^()]|\([^()]*\))*\))+(?=\s*\))/,lookbehind:!0,alias:"selector"&#125;,keyword:&#123;pattern:/(^|[^\w-])(?:and|not|only|or)(?![\w-])/,lookbehind:!0&#125;&#125;&#125;,url:&#123;pattern:RegExp("\\burl\\((?:"+e.source+"|(?:[^\\\\\r\n()\"']|\\\\[^])*)\\)","i"),greedy:!0,inside:&#123;function:/^url/i,punctuation:/^\(|\)$/,string:&#123;pattern:RegExp("^"+e.source+"$"),alias:"url"&#125;&#125;&#125;,selector:&#123;pattern:RegExp("(^|[&#123;&#125;\\s])[^&#123;&#125;\\s" modal="false" /&gt;|"+e.source+")*(?=\\s*\\&#123;)"),lookbehind:!0&#125;,string:&#123;pattern:e,greedy:!0&#125;,property:&#123;pattern:/(^|[^-\w\xA0-\uFFFF])(?!\s)[-_a-z\xA0-\uFFFF](?:(?!\s)[-\w\xA0-\uFFFF])*(?=\s*:)/i,lookbehind:!0&#125;,important:/!important\b/i,function:&#123;pattern:/(^|[^-a-z0-9])[-a-z0-9]+(?=\()/i,lookbehind:!0&#125;,punctuation:/[()&#123;&#125;;:,]/&#125;,s.languages.css.atrule.inside.rest=s.languages.css;var t=s.languages.markup;t&amp;&amp;(t.tag.addInlined("style","css"),t.tag.addAttribute("style","css"))&#125;(Prism);
Prism.languages.clike=&#123;comment:[&#123;pattern:/(^|[^\\])\/\*[\s\S]*?(?:\*\/|$)/,lookbehind:!0,greedy:!0&#125;,&#123;pattern:/(^|[^\\:])\/\/.*/,lookbehind:!0,greedy:!0&#125;],string:&#123;pattern:/(["'])(?:\\(?:\r\n|[\s\S])|(?!\1)[^\\\r\n])*\1/,greedy:!0&#125;,"class-name":&#123;pattern:/(\b(?:class|extends|implements|instanceof|interface|new|trait)\s+|\bcatch\s+\()[\w.\\]+/i,lookbehind:!0,inside:&#123;punctuation:/[.\\]/&#125;&#125;,keyword:/\b(?:break|catch|continue|do|else|finally|for|function|if|in|instanceof|new|null|return|throw|try|while)\b/,boolean:/\b(?:false|true)\b/,function:/\b\w+(?=\()/,number:/\b0x[\da-f]+\b|(?:\b\d+(?:\.\d*)?|\B\.\d+)(?:e[+-]?\d+)?/i,operator:/[&lt;&gt;]=?|[!=]=?=?|--?|\+\+?|&amp;&amp;?|\|\|?|[?*/~^%]/,punctuation:/[&#123;&#125;[\];(),.:]/&#125;;
</File>
  <p>
    Ahora iremos al final del fichero y añadiremos el lenguaje o la sintaxis que queramos resaltar.
    Supongamos que queremos introducir <code>Smali</code> (código &quot;ensamblador&quot; para
    <code>Android</code>).
  </p>
  <ol>
    <li>
      Vamos a <a
        href="https://prismjs.com/download#themes=prism-okaidia&amp;languages=smali"
        class="link link-primary external"
        target="_blank"
        rel="noopener noreferrer"
      >
        prism.js
      </a>
    </li>
    <li>Seleccionamos el código <code>Smali</code></li>
    <li>
      Copiamos el fragmento de código que aparece en la parte inferior, <strong>descartando</strong>
      los comentarios y la línea que empieza por
      <code>var _self=&quot;undefined&quot;!=type...</code>
    </li>
    <li>Pegamos el código al <strong>final</strong> de nuestro fichero <code>prism.js</code></li>
  </ol>
  <!-- prettier-ignore -->
  <Code codeLang="js">
// Ignoramos este comentario ⬇️
/* PrismJS 1.30.0
https://prismjs.com/download#themes=prism-okaidia&amp;languages=smali */

// Ignoramos esta línea ⬇️
var _self =
    'undefined' != typeof window
      ? window
      : 'undefined' != typeof WorkerGlobalScope &amp;&amp; self instanceof WorkerGlobalScope
        ? self
        : &#123;&#125;,
  Prism = (function (e) &#123;
    var n = /(?:^|\s)lang(?:uage)?-([\w-]+)(?=\s|$)/i,
      t = 0,
      r = &#123;&#125;,
      a = &#123;
        manual: e.Prism &amp;&amp; e.Prism.manual,
        disableWorkerMessageHandler: e.Prism &amp;&amp; e.Prism.disableWorkerMessageHandler,
        util: &#123;
          encode: function e(n) &#123;
            return n instanceof i
              ? new i(n.type, e(n.content), n.alias)
              : Array.isArray(n)
                ? n.map(e)
                : n
                    .replace(/&amp;/g, '&amp;amp;')
                    .replace(/&lt;/g, '&amp;lt;')
                    .replace(/\u00a0/g, ' ');
          &#125;,
          type: function (e) &#123;
            return Object.prototype.toString.call(e).slice(8, -1);
          &#125;,
          objId: function (e) &#123;
            return (e.__id || Object.defineProperty(e, '__id', &#123; value: ++t &#125;), e.__id);
          &#125;,
          clone: function e(n, t) &#123;
            var r, i;
            switch (((t = t || &#123;&#125;), a.util.type(n))) &#123;
              case 'Object':
                if (((i = a.util.objId(n)), t[i])) return t[i];
                for (var l in ((r = &#123;&#125;), (t[i] = r), n)) n.hasOwnProperty(l) &amp;&amp; (r[l] = e(n[l], t));
                return r;
              case 'Array':
                return (
                  (i = a.util.objId(n)),
                  t[i]
                    ? t[i]
                    : ((r = []),
                      (t[i] = r),
                      n.forEach(function (n, a) &#123;
                        r[a] = e(n, t);
                      &#125;),
                      r)
                );
              default:
                return n;
            &#125;
          &#125;,
          getLanguage: function (e) &#123;
            for (; e;) &#123;
              var t = n.exec(e.className);
              if (t) return t[1].toLowerCase();
              e = e.parentElement;
            &#125;
            return 'none';
          &#125;,
          setLanguage: function (e, t) &#123;
            ((e.className = e.className.replace(RegExp(n, 'gi'), '')),
              e.classList.add('language-' + t));
          &#125;,
          currentScript: function () &#123;
            if ('undefined' == typeof document) return null;
            if (document.currentScript &amp;&amp; 'SCRIPT' === document.currentScript.tagName)
              return document.currentScript;
            try &#123;
              throw new Error();
            &#125; catch (r) &#123;
              var e = (/at [^(\r\n]*\((.*):[^:]+:[^:]+\)$/i.exec(r.stack) || [])[1];
              if (e) &#123;
                var n = document.getElementsByTagName('script');
                for (var t in n) if (n[t].src == e) return n[t];
              &#125;
              return null;
            &#125;
          &#125;,
          isActive: function (e, n, t) &#123;
            for (var r = 'no-' + n; e;) &#123;
              var a = e.classList;
              if (a.contains(n)) return !0;
              if (a.contains(r)) return !1;
              e = e.parentElement;
            &#125;
            return !!t;
          &#125;
        &#125;,
        languages: &#123;
          plain: r,
          plaintext: r,
          text: r,
          txt: r,
          extend: function (e, n) &#123;
            var t = a.util.clone(a.languages[e]);
            for (var r in n) t[r] = n[r];
            return t;
          &#125;,
          insertBefore: function (e, n, t, r) &#123;
            var i = (r = r || a.languages)[e],
              l = &#123;&#125;;
            for (var o in i)
              if (i.hasOwnProperty(o)) &#123;
                if (o == n) for (var s in t) t.hasOwnProperty(s) &amp;&amp; (l[s] = t[s]);
                t.hasOwnProperty(o) || (l[o] = i[o]);
              &#125;
            var u = r[e];
            return (
              (r[e] = l),
              a.languages.DFS(a.languages, function (n, t) &#123;
                t === u &amp;&amp; n != e &amp;&amp; (this[n] = l);
              &#125;),
              l
            );
          &#125;,
          DFS: function e(n, t, r, i) &#123;
            i = i || &#123;&#125;;
            var l = a.util.objId;
            for (var o in n)
              if (n.hasOwnProperty(o)) &#123;
                t.call(n, o, n[o], r || o);
                var s = n[o],
                  u = a.util.type(s);
                'Object' !== u || i[l(s)]
                  ? 'Array' !== u || i[l(s)] || ((i[l(s)] = !0), e(s, t, o, i))
                  : ((i[l(s)] = !0), e(s, t, null, i));
              &#125;
          &#125;
        &#125;,
        plugins: &#123;&#125;,
        highlightAll: function (e, n) &#123;
          a.highlightAllUnder(document, e, n);
        &#125;,
        highlightAllUnder: function (e, n, t) &#123;
          var r = &#123;
            callback: t,
            container: e,
            selector:
              'code[class*="language-"], [class*="language-"] code, code[class*="lang-"], [class*="lang-"] code'
          &#125;;
          (a.hooks.run('before-highlightall', r),
            (r.elements = Array.prototype.slice.apply(r.container.querySelectorAll(r.selector))),
            a.hooks.run('before-all-elements-highlight', r));
          for (var i, l = 0; (i = r.elements[l++]);) a.highlightElement(i, !0 === n, r.callback);
        &#125;,
        highlightElement: function (n, t, r) &#123;
          var i = a.util.getLanguage(n),
            l = a.languages[i];
          a.util.setLanguage(n, i);
          var o = n.parentElement;
          o &amp;&amp; 'pre' === o.nodeName.toLowerCase() &amp;&amp; a.util.setLanguage(o, i);
          var s = &#123; element: n, language: i, grammar: l, code: n.textContent &#125;;
          function u(e) &#123;
            ((s.highlightedCode = e),
              a.hooks.run('before-insert', s),
              (s.element.innerHTML = s.highlightedCode),
              a.hooks.run('after-highlight', s),
              a.hooks.run('complete', s),
              r &amp;&amp; r.call(s.element));
          &#125;
          if (
            (a.hooks.run('before-sanity-check', s),
            (o = s.element.parentElement) &amp;&amp;
              'pre' === o.nodeName.toLowerCase() &amp;&amp;
              !o.hasAttribute('tabindex') &amp;&amp;
              o.setAttribute('tabindex', '0'),
            !s.code)
          )
            return (a.hooks.run('complete', s), void (r &amp;&amp; r.call(s.element)));
          if ((a.hooks.run('before-highlight', s), s.grammar))
            if (t &amp;&amp; e.Worker) &#123;
              var c = new Worker(a.filename);
              ((c.onmessage = function (e) &#123;
                u(e.data);
              &#125;),
                c.postMessage(
                  JSON.stringify(&#123; language: s.language, code: s.code, immediateClose: !0 &#125;)
                ));
            &#125; else u(a.highlight(s.code, s.grammar, s.language));
          else u(a.util.encode(s.code));
        &#125;,
        highlight: function (e, n, t) &#123;
          var r = &#123; code: e, grammar: n, language: t &#125;;
          if ((a.hooks.run('before-tokenize', r), !r.grammar))
            throw new Error('The language "' + r.language + '" has no grammar.');
          return (
            (r.tokens = a.tokenize(r.code, r.grammar)),
            a.hooks.run('after-tokenize', r),
            i.stringify(a.util.encode(r.tokens), r.language)
          );
        &#125;,
        tokenize: function (e, n) &#123;
          var t = n.rest;
          if (t) &#123;
            for (var r in t) n[r] = t[r];
            delete n.rest;
          &#125;
          var a = new s();
          return (
            u(a, a.head, e),
            o(e, a, n, a.head, 0),
            (function (e) &#123;
              for (var n = [], t = e.head.next; t !== e.tail;) (n.push(t.value), (t = t.next));
              return n;
            &#125;)(a)
          );
        &#125;,
        hooks: &#123;
          all: &#123;&#125;,
          add: function (e, n) &#123;
            var t = a.hooks.all;
            ((t[e] = t[e] || []), t[e].push(n));
          &#125;,
          run: function (e, n) &#123;
            var t = a.hooks.all[e];
            if (t &amp;&amp; t.length) for (var r, i = 0; (r = t[i++]);) r(n);
          &#125;
        &#125;,
        Token: i
      &#125;;
    function i(e, n, t, r) &#123;
      ((this.type = e), (this.content = n), (this.alias = t), (this.length = 0 | (r || '').length));
    &#125;
    function l(e, n, t, r) &#123;
      e.lastIndex = n;
      var a = e.exec(t);
      if (a &amp;&amp; r &amp;&amp; a[1]) &#123;
        var i = a[1].length;
        ((a.index += i), (a[0] = a[0].slice(i)));
      &#125;
      return a;
    &#125;
    function o(e, n, t, r, s, g) &#123;
      for (var f in t)
        if (t.hasOwnProperty(f) &amp;&amp; t[f]) &#123;
          var h = t[f];
          h = Array.isArray(h) ? h : [h];
          for (var d = 0; d &lt; h.length; ++d) &#123;
            if (g &amp;&amp; g.cause == f + ',' + d) return;
            var v = h[d],
              p = v.inside,
              m = !!v.lookbehind,
              y = !!v.greedy,
              k = v.alias;
            if (y &amp;&amp; !v.pattern.global) &#123;
              var x = v.pattern.toString().match(/[imsuy]*$/)[0];
              v.pattern = RegExp(v.pattern.source, x + 'g');
            &#125;
            for (
              var b = v.pattern || v, w = r.next, A = s;
              w !== n.tail &amp;&amp; !(g &amp;&amp; A &gt;= g.reach);
              A += w.value.length, w = w.next
            ) &#123;
              var P = w.value;
              if (n.length &gt; e.length) return;
              if (!(P instanceof i)) &#123;
                var E,
                  S = 1;
                if (y) &#123;
                  if (!(E = l(b, A, e, m)) || E.index &gt;= e.length) break;
                  var L = E.index,
                    O = E.index + E[0].length,
                    C = A;
                  for (C += w.value.length; L &gt;= C;) C += (w = w.next).value.length;
                  if (((A = C -= w.value.length), w.value instanceof i)) continue;
                  for (var j = w; j !== n.tail &amp;&amp; (C &lt; O || 'string' == typeof j.value); j = j.next)
                    (S++, (C += j.value.length));
                  (S--, (P = e.slice(A, C)), (E.index -= A));
                &#125; else if (!(E = l(b, 0, P, m))) continue;
                L = E.index;
                var N = E[0],
                  _ = P.slice(0, L),
                  M = P.slice(L + N.length),
                  W = A + P.length;
                g &amp;&amp; W &gt; g.reach &amp;&amp; (g.reach = W);
                var I = w.prev;
                if (
                  (_ &amp;&amp; ((I = u(n, I, _)), (A += _.length)),
                  c(n, I, S),
                  (w = u(n, I, new i(f, p ? a.tokenize(N, p) : N, k, N))),
                  M &amp;&amp; u(n, w, M),
                  S &gt; 1)
                ) &#123;
                  var T = &#123; cause: f + ',' + d, reach: W &#125;;
                  (o(e, n, t, w.prev, A, T), g &amp;&amp; T.reach &gt; g.reach &amp;&amp; (g.reach = T.reach));
                &#125;
              &#125;
            &#125;
          &#125;
        &#125;
    &#125;
    function s() &#123;
      var e = &#123; value: null, prev: null, next: null &#125;,
        n = &#123; value: null, prev: e, next: null &#125;;
      ((e.next = n), (this.head = e), (this.tail = n), (this.length = 0));
    &#125;
    function u(e, n, t) &#123;
      var r = n.next,
        a = &#123; value: t, prev: n, next: r &#125;;
      return ((n.next = a), (r.prev = a), e.length++, a);
    &#125;
    function c(e, n, t) &#123;
      for (var r = n.next, a = 0; a &lt; t &amp;&amp; r !== e.tail; a++) r = r.next;
      ((n.next = r), (r.prev = n), (e.length -= a));
    &#125;
    if (
      ((e.Prism = a),
      (i.stringify = function e(n, t) &#123;
        if ('string' == typeof n) return n;
        if (Array.isArray(n)) &#123;
          var r = '';
          return (
            n.forEach(function (n) &#123;
              r += e(n, t);
            &#125;),
            r
          );
        &#125;
        var i = &#123;
            type: n.type,
            content: e(n.content, t),
            tag: 'span',
            classes: ['token', n.type],
            attributes: &#123;&#125;,
            language: t
          &#125;,
          l = n.alias;
        (l &amp;&amp; (Array.isArray(l) ? Array.prototype.push.apply(i.classes, l) : i.classes.push(l)),
          a.hooks.run('wrap', i));
        var o = '';
        for (var s in i.attributes)
          o += ' ' + s + '="' + (i.attributes[s] || '').replace(/"/g, '&amp;quot;') + '"';
        return (
          '&lt;' +
          i.tag +
          ' class="' +
          i.classes.join(' ') +
          '"' +
          o +
          '&gt;' +
          i.content +
          '&lt;/' +
          i.tag +
          '&gt;'
        );
      &#125;),
      !e.document)
    )
      return e.addEventListener
        ? (a.disableWorkerMessageHandler ||
            e.addEventListener(
              'message',
              function (n) &#123;
                var t = JSON.parse(n.data),
                  r = t.language,
                  i = t.code,
                  l = t.immediateClose;
                (e.postMessage(a.highlight(i, a.languages[r], r)), l &amp;&amp; e.close());
              &#125;,
              !1
            ),
          a)
        : a;
    var g = a.util.currentScript();
    function f() &#123;
      a.manual || a.highlightAll();
    &#125;
    if (
      (g &amp;&amp; ((a.filename = g.src), g.hasAttribute('data-manual') &amp;&amp; (a.manual = !0)), !a.manual)
    ) &#123;
      var h = document.readyState;
      'loading' === h || ('interactive' === h &amp;&amp; g &amp;&amp; g.defer)
        ? document.addEventListener('DOMContentLoaded', f)
        : window.requestAnimationFrame
          ? window.requestAnimationFrame(f)
          : window.setTimeout(f, 16);
    &#125;
    return a;
  &#125;)(_self);
('undefined' != typeof module &amp;&amp; module.exports &amp;&amp; (module.exports = Prism),
  'undefined' != typeof global &amp;&amp; (global.Prism = Prism));

// Copiamos a partir de aquí ⬇️
Prism.languages.smali = &#123;
  comment: /#.*/,
  string: &#123; pattern: /"(?:[^\r\n\\"]|\\.)*"|'(?:[^\r\n\\']|\\(?:.|u[\da-fA-F]&#123;4&#125;))'/, greedy: !0 &#125;,
  'class-name': &#123;
    pattern: /(^|[^L])L(?:(?:\w+|`[^`\r\n]*`)\/)*(?:[\w$]+|`[^`\r\n]*`)(?=\s*;)/,
    lookbehind: !0,
    inside: &#123;
      'class-name': &#123; pattern: /(^L|\/)(?:[\w$]+|`[^`\r\n]*`)$/, lookbehind: !0 &#125;,
      namespace: &#123;
        pattern: /^(L)(?:(?:\w+|`[^`\r\n]*`)\/)+/,
        lookbehind: !0,
        inside: &#123; punctuation: /\// &#125;
      &#125;,
      builtin: /^L/
    &#125;
  &#125;,
  builtin: [
    &#123; pattern: /([();\[])[BCDFIJSVZ]+/, lookbehind: !0 &#125;,
    &#123; pattern: /([\w$&gt;]:)[BCDFIJSVZ]/, lookbehind: !0 &#125;
  ],
  keyword: [
    &#123; pattern: /(\.end\s+)[\w-]+/, lookbehind: !0 &#125;,
    &#123; pattern: /(^|[^\w.-])\.(?!\d)[\w-]+/, lookbehind: !0 &#125;,
    &#123;
      pattern:
        /(^|[^\w.-])(?:abstract|annotation|bridge|constructor|enum|final|interface|private|protected|public|runtime|static|synthetic|system|transient)(?![\w.-])/,
      lookbehind: !0
    &#125;
  ],
  function: &#123; pattern: /(^|[^\w.-])(?:\w+|&lt;[\w$-]+&gt;)(?=\()/, lookbehind: !0 &#125;,
  field: &#123; pattern: /[\w$]+(?=:)/, alias: 'variable' &#125;,
  register: &#123; pattern: /(^|[^\w.-])[vp]\d(?![\w.-])/, lookbehind: !0, alias: 'variable' &#125;,
  boolean: &#123; pattern: /(^|[^\w.-])(?:false|true)(?![\w.-])/, lookbehind: !0 &#125;,
  number: &#123;
    pattern:
      /(^|[^/\w.-])-?(?:NAN|INFINITY|0x(?:[\dA-F]+(?:\.[\dA-F]*)?|\.[\dA-F]+)(?:p[+-]?[\dA-F]+)?|(?:\d+(?:\.\d*)?|\.\d+)(?:e[+-]?\d+)?)[dflst]?(?![\w.-])/i,
    lookbehind: !0
  &#125;,
  label: &#123; pattern: /(:)\w+/, lookbehind: !0, alias: 'property' &#125;,
  operator: /-&gt;|\.\.|[\[=]/,
  punctuation: /[&#123;&#125;(),;:]/
&#125;;
</Code>
  <p>De forma que nuestro archivo quedaría así:</p>
  <!-- prettier-ignore -->
  <File icon="js" name="prism.js" route="src,lib,third,prism" codeLang="js">
/* PrismJS 1.30.0
https://prismjs.com/download#themes=prism-funky&amp;languages=markup+css+clike+javascript+bash+c+csharp+cpp+django+docker+git+go+graphql+hcl+http+java+makefile+markdown+markup-templating+pcaxis+php+plsql+regex+ruby+rust+sql+typescript+yaml */
var _self="undefined"!=typeof window?window:"undefined"!=typeof WorkerGlobalScope&amp;&amp;self instanceof WorkerGlobalScope?self:&#123;&#125;,Prism=function(e)&#123;var n=/(?:^|\s)lang(?:uage)?-([\w-]+)(?=\s|$)/i,t=0,r=&#123;&#125;,a=&#123;manual:e.Prism&amp;&amp;e.Prism.manual,disableWorkerMessageHandler:e.Prism&amp;&amp;e.Prism.disableWorkerMessageHandler,util:&#123;encode:function e(n)&#123;return n instanceof i?new i(n.type,e(n.content),n.alias):Array.isArray(n)?n.map(e):n.replace(/&amp;/g,"&amp;amp;").replace(/&lt;/g,"&amp;lt;").replace(/\u00a0/g," ")&#125;,type:function(e)&#123;return Object.prototype.toString.call(e).slice(8,-1)&#125;,objId:function(e)&#123;return e.__id||Object.defineProperty(e,"__id",&#123;value:++t&#125;),e.__id&#125;,clone:function e(n,t)&#123;var r,i;switch(t=t||&#123;&#125;,a.util.type(n))&#123;case"Object":if(i=a.util.objId(n),t[i])return t[i];for(var l in r=&#123;&#125;,t[i]=r,n)n.hasOwnProperty(l)&amp;&amp;(r[l]=e(n[l],t));return r;case"Array":return i=a.util.objId(n),t[i]?t[i]:(r=[],t[i]=r,n.forEach((function(n,a)&#123;r[a]=e(n,t)&#125;)),r);default:return n&#125;&#125;,getLanguage:function(e)&#123;for(;e;)&#123;var t=n.exec(e.className);if(t)return t[1].toLowerCase();e=e.parentElement&#125;return"none"&#125;,setLanguage:function(e,t)&#123;e.className=e.className.replace(RegExp(n,"gi"),""),e.classList.add("language-"+t)&#125;,currentScript:function()&#123;if("undefined"==typeof document)return null;if(document.currentScript&amp;&amp;"SCRIPT"===document.currentScript.tagName)return document.currentScript;try&#123;throw new Error&#125;catch(r)&#123;var e=(/at [^(\r\n]*\((.*):[^:]+:[^:]+\)$/i.exec(r.stack)||[])[1];if(e)&#123;var n=document.getElementsByTagName("script");for(var t in n)if(n[t].src==e)return n[t]&#125;return null&#125;&#125;,isActive:function(e,n,t)&#123;for(var r="no-"+n;e;)&#123;var a=e.classList;if(a.contains(n))return!0;if(a.contains(r))return!1;e=e.parentElement&#125;return!!t&#125;&#125;,languages:&#123;plain:r,plaintext:r,text:r,txt:r,extend:function(e,n)&#123;var t=a.util.clone(a.languages[e]);for(var r in n)t[r]=n[r];return t&#125;,insertBefore:function(e,n,t,r)&#123;var i=(r=r||a.languages)[e],l=&#123;&#125;;for(var o in i)if(i.hasOwnProperty(o))&#123;if(o==n)for(var s in t)t.hasOwnProperty(s)&amp;&amp;(l[s]=t[s]);t.hasOwnProperty(o)||(l[o]=i[o])&#125;var u=r[e];return r[e]=l,a.languages.DFS(a.languages,(function(n,t)&#123;t===u&amp;&amp;n!=e&amp;&amp;(this[n]=l)&#125;)),l&#125;,DFS:function e(n,t,r,i)&#123;i=i||&#123;&#125;;var l=a.util.objId;for(var o in n)if(n.hasOwnProperty(o))&#123;t.call(n,o,n[o],r||o);var s=n[o],u=a.util.type(s);"Object"!==u||i[l(s)]?"Array"!==u||i[l(s)]||(i[l(s)]=!0,e(s,t,o,i)):(i[l(s)]=!0,e(s,t,null,i))&#125;&#125;&#125;,plugins:&#123;&#125;,highlightAll:function(e,n)&#123;a.highlightAllUnder(document,e,n)&#125;,highlightAllUnder:function(e,n,t)&#123;var r=&#123;callback:t,container:e,selector:'code[class*="language-"], [class*="language-"] code, code[class*="lang-"], [class*="lang-"] code'&#125;;a.hooks.run("before-highlightall",r),r.elements=Array.prototype.slice.apply(r.container.querySelectorAll(r.selector)),a.hooks.run("before-all-elements-highlight",r);for(var i,l=0;i=r.elements[l++];)a.highlightElement(i,!0===n,r.callback)&#125;,highlightElement:function(n,t,r)&#123;var i=a.util.getLanguage(n),l=a.languages[i];a.util.setLanguage(n,i);var o=n.parentElement;o&amp;&amp;"pre"===o.nodeName.toLowerCase()&amp;&amp;a.util.setLanguage(o,i);var s=&#123;element:n,language:i,grammar:l,code:n.textContent&#125;;function u(e)&#123;s.highlightedCode=e,a.hooks.run("before-insert",s),s.element.innerHTML=s.highlightedCode,a.hooks.run("after-highlight",s),a.hooks.run("complete",s),r&amp;&amp;r.call(s.element)&#125;if(a.hooks.run("before-sanity-check",s),(o=s.element.parentElement)&amp;&amp;"pre"===o.nodeName.toLowerCase()&amp;&amp;!o.hasAttribute("tabindex")&amp;&amp;o.setAttribute("tabindex","0"),!s.code)return a.hooks.run("complete",s),void(r&amp;&amp;r.call(s.element));if(a.hooks.run("before-highlight",s),s.grammar)if(t&amp;&amp;e.Worker)&#123;var c=new Worker(a.filename);c.onmessage=function(e)&#123;u(e.data)&#125;,c.postMessage(JSON.stringify(&#123;language:s.language,code:s.code,immediateClose:!0&#125;))&#125;else u(a.highlight(s.code,s.grammar,s.language));else u(a.util.encode(s.code))&#125;,highlight:function(e,n,t)&#123;var r=&#123;code:e,grammar:n,language:t&#125;;if(a.hooks.run("before-tokenize",r),!r.grammar)throw new Error('The language "'+r.language+'" has no grammar.');return r.tokens=a.tokenize(r.code,r.grammar),a.hooks.run("after-tokenize",r),i.stringify(a.util.encode(r.tokens),r.language)&#125;,tokenize:function(e,n)&#123;var t=n.rest;if(t)&#123;for(var r in t)n[r]=t[r];delete n.rest&#125;var a=new s;return u(a,a.head,e),o(e,a,n,a.head,0),function(e)&#123;for(var n=[],t=e.head.next;t!==e.tail;)n.push(t.value),t=t.next;return n&#125;(a)&#125;,hooks:&#123;all:&#123;&#125;,add:function(e,n)&#123;var t=a.hooks.all;t[e]=t[e]||[],t[e].push(n)&#125;,run:function(e,n)&#123;var t=a.hooks.all[e];if(t&amp;&amp;t.length)for(var r,i=0;r=t[i++];)r(n)&#125;&#125;,Token:i&#125;;function i(e,n,t,r)&#123;this.type=e,this.content=n,this.alias=t,this.length=0|(r||"").length&#125;function l(e,n,t,r)&#123;e.lastIndex=n;var a=e.exec(t);if(a&amp;&amp;r&amp;&amp;a[1])&#123;var i=a[1].length;a.index+=i,a[0]=a[0].slice(i)&#125;return a&#125;function o(e,n,t,r,s,g)&#123;for(var f in t)if(t.hasOwnProperty(f)&amp;&amp;t[f])&#123;var h=t[f];h=Array.isArray(h)?h:[h];for(var d=0;d&lt;h.length;++d)&#123;if(g&amp;&amp;g.cause==f+","+d)return;var v=h[d],p=v.inside,m=!!v.lookbehind,y=!!v.greedy,k=v.alias;if(y&amp;&amp;!v.pattern.global)&#123;var x=v.pattern.toString().match(/[imsuy]*$/)[0];v.pattern=RegExp(v.pattern.source,x+"g")&#125;for(var b=v.pattern||v,w=r.next,A=s;w!==n.tail&amp;&amp;!(g&amp;&amp;A&gt;=g.reach);A+=w.value.length,w=w.next)&#123;var P=w.value;if(n.length&gt;e.length)return;if(!(P instanceof i))&#123;var E,S=1;if(y)&#123;if(!(E=l(b,A,e,m))||E.index&gt;=e.length)break;var L=E.index,O=E.index+E[0].length,C=A;for(C+=w.value.length;L&gt;=C;)C+=(w=w.next).value.length;if(A=C-=w.value.length,w.value instanceof i)continue;for(var j=w;j!==n.tail&amp;&amp;(C&lt;O||"string"==typeof j.value);j=j.next)S++,C+=j.value.length;S--,P=e.slice(A,C),E.index-=A&#125;else if(!(E=l(b,0,P,m)))continue;L=E.index;var N=E[0],_=P.slice(0,L),M=P.slice(L+N.length),W=A+P.length;g&amp;&amp;W&gt;g.reach&amp;&amp;(g.reach=W);var I=w.prev;if(_&amp;&amp;(I=u(n,I,_),A+=_.length),c(n,I,S),w=u(n,I,new i(f,p?a.tokenize(N,p):N,k,N)),M&amp;&amp;u(n,w,M),S&gt;1)&#123;var T=&#123;cause:f+","+d,reach:W&#125;;o(e,n,t,w.prev,A,T),g&amp;&amp;T.reach&gt;g.reach&amp;&amp;(g.reach=T.reach)&#125;&#125;&#125;&#125;&#125;&#125;function s()&#123;var e=&#123;value:null,prev:null,next:null&#125;,n=&#123;value:null,prev:e,next:null&#125;;e.next=n,this.head=e,this.tail=n,this.length=0&#125;function u(e,n,t)&#123;var r=n.next,a=&#123;value:t,prev:n,next:r&#125;;return n.next=a,r.prev=a,e.length++,a&#125;function c(e,n,t)&#123;for(var r=n.next,a=0;a&lt;t&amp;&amp;r!==e.tail;a++)r=r.next;n.next=r,r.prev=n,e.length-=a&#125;if(e.Prism=a,i.stringify=function e(n,t)&#123;if("string"==typeof n)return n;if(Array.isArray(n))&#123;var r="";return n.forEach((function(n)&#123;r+=e(n,t)&#125;)),r&#125;var i=&#123;type:n.type,content:e(n.content,t),tag:"span",classes:["token",n.type],attributes:&#123;&#125;,language:t&#125;,l=n.alias;l&amp;&amp;(Array.isArray(l)?Array.prototype.push.apply(i.classes,l):i.classes.push(l)),a.hooks.run("wrap",i);var o="";for(var s in i.attributes)o+=" "+s+'="'+(i.attributes[s]||"").replace(/"/g,"&amp;quot;")+'"';return"&lt;"+i.tag+' class="'+i.classes.join(" ")+'"'+o+"&gt;"+i.content+"&lt;/"+i.tag+"&gt;"&#125;,!e.document)return e.addEventListener?(a.disableWorkerMessageHandler||e.addEventListener("message",(function(n)&#123;var t=JSON.parse(n.data),r=t.language,i=t.code,l=t.immediateClose;e.postMessage(a.highlight(i,a.languages[r],r)),l&amp;&amp;e.close()&#125;),!1),a):a;var g=a.util.currentScript();function f()&#123;a.manual||a.highlightAll()&#125;if(g&amp;&amp;(a.filename=g.src,g.hasAttribute("data-manual")&amp;&amp;(a.manual=!0)),!a.manual)&#123;var h=document.readyState;"loading"===h||"interactive"===h&amp;&amp;g&amp;&amp;g.defer?document.addEventListener("DOMContentLoaded",f):window.requestAnimationFrame?window.requestAnimationFrame(f):window.setTimeout(f,16)&#125;return a&#125;(_self);"undefined"!=typeof module&amp;&amp;module.exports&amp;&amp;(module.exports=Prism),"undefined"!=typeof global&amp;&amp;(global.Prism=Prism);
Prism.languages.markup=&#123;comment:&#123;pattern:/&lt;!--(?:(?!&lt;!--)[\s\S])*?--&gt;/,greedy:!0&#125;,prolog:&#123;pattern:/&lt;\?[\s\S]+?\?&gt;/,greedy:!0&#125;,doctype:&#123;pattern:/&lt;!DOCTYPE(?:[^&gt;"'[\]]|"[^"]*"|'[^']*')+(?:\[(?:[^&lt;"'\]]|"[^"]*"|'[^']*'|&lt;(?!!--)|&lt;!--(?:[^-]|-(?!-&gt;))*--&gt;)*\]\s*)?&gt;/i,greedy:!0,inside:&#123;"internal-subset":&#123;pattern:/(^[^\[]*\[)[\s\S]+(?=\]&gt;$)/,lookbehind:!0,greedy:!0,inside:null&#125;,string:&#123;pattern:/"[^"]*"|'[^']*'/,greedy:!0&#125;,punctuation:/^&lt;!|&gt;$|[[\]]/,"doctype-tag":/^DOCTYPE/i,name:/[^\s&lt;&gt;'"]+/&#125;&#125;,cdata:&#123;pattern:/&lt;!\[CDATA\[[\s\S]*?\]\]&gt;/i,greedy:!0&#125;,tag:&#123;pattern:/&lt;\/?(?!\d)[^\s&gt;\/=$&lt;%]+(?:\s(?:\s*[^\s&gt;\/=]+(?:\s*=\s*(?:"[^"]*"|'[^']*'|[^\s'"&gt;=]+(?=[\s&gt;]))|(?=[\s/&gt;])))+)?\s*\/?&gt;/,greedy:!0,inside:&#123;tag:&#123;pattern:/^&lt;\/?[^\s&gt;\/]+/,inside:&#123;punctuation:/^&lt;\/?/,namespace:/^[^\s&gt;\/:]+:/&#125;&#125;,"special-attr":[],"attr-value":&#123;pattern:/=\s*(?:"[^"]*"|'[^']*'|[^\s'"&gt;=]+)/,inside:&#123;punctuation:[&#123;pattern:/^=/,alias:"attr-equals"&#125;,&#123;pattern:/^(\s*)["']|["']$/,lookbehind:!0&#125;]&#125;&#125;,punctuation:/\/?&gt;/,"attr-name":&#123;pattern:/[^\s&gt;\/]+/,inside:&#123;namespace:/^[^\s&gt;\/:]+:/&#125;&#125;&#125;&#125;,entity:[&#123;pattern:/&amp;[\da-z]&#123;1,8&#125;;/i,alias:"named-entity"&#125;,/&amp;#x?[\da-f]&#123;1,8&#125;;/i]&#125;,Prism.languages.markup.tag.inside["attr-value"].inside.entity=Prism.languages.markup.entity,Prism.languages.markup.doctype.inside["internal-subset"].inside=Prism.languages.markup,Prism.hooks.add("wrap",(function(a)&#123;"entity"===a.type&amp;&amp;(a.attributes.title=a.content.replace(/&amp;amp;/,"&amp;"))&#125;)),Object.defineProperty(Prism.languages.markup.tag,"addInlined",&#123;value:function(a,e)&#123;var s=&#123;&#125;;s["language-"+e]=&#123;pattern:/(^&lt;!\[CDATA\[)[\s\S]+?(?=\]\]&gt;$)/i,lookbehind:!0,inside:Prism.languages[e]&#125;,s.cdata=/^&lt;!\[CDATA\[|\]\]&gt;$/i;var t=&#123;"included-cdata":&#123;pattern:/&lt;!\[CDATA\[[\s\S]*?\]\]&gt;/i,inside:s&#125;&#125;;t["language-"+e]=&#123;pattern:/[\s\S]+/,inside:Prism.languages[e]&#125;;var n=&#123;&#125;;n[a]=&#123;pattern:RegExp("(&lt;__[^&gt;]*&gt;)(?:&lt;!\\[CDATA\\[(?:[^\\]]|\\](?!\\]&gt;))*\\]\\]&gt;|(?!&lt;!\\[CDATA\\[)[^])*?(?=&lt;/__&gt;)".replace(/__/g,(function()&#123;return a&#125;)),"i"),lookbehind:!0,greedy:!0,inside:t&#125;,Prism.languages.insertBefore("markup","cdata",n)&#125;&#125;),Object.defineProperty(Prism.languages.markup.tag,"addAttribute",&#123;value:function(a,e)&#123;Prism.languages.markup.tag.inside["special-attr"].push(&#123;pattern:RegExp("(^|[\"'\\s])(?:"+a+")\\s*=\\s*(?:\"[^\"]*\"|'[^']*'|[^\\s'\"&gt;=]+(?=[\\s&gt;]))","i"),lookbehind:!0,inside:&#123;"attr-name":/^[^\s=]+/,"attr-value":&#123;pattern:/=[\s\S]+/,inside:&#123;value:&#123;pattern:/(^=\s*(["']|(?!["'])))\S[\s\S]*(?=\2$)/,lookbehind:!0,alias:[e,"language-"+e],inside:Prism.languages[e]&#125;,punctuation:[&#123;pattern:/^=/,alias:"attr-equals"&#125;,/"|'/]&#125;&#125;&#125;&#125;)&#125;&#125;),Prism.languages.html=Prism.languages.markup,Prism.languages.mathml=Prism.languages.markup,Prism.languages.svg=Prism.languages.markup,Prism.languages.xml=Prism.languages.extend("markup",&#123;&#125;),Prism.languages.ssml=Prism.languages.xml,Prism.languages.atom=Prism.languages.xml,Prism.languages.rss=Prism.languages.xml;
!function(s)&#123;var e=/(?:"(?:\\(?:\r\n|[\s\S])|[^"\\\r\n])*"|'(?:\\(?:\r\n|[\s\S])|[^'\\\r\n])*')/;s.languages.css=&#123;comment:/\/\*[\s\S]*?\*\//,atrule:&#123;pattern:RegExp("@[\\w-](?:[^;&#123;\\s\"']|\\s+(?!\\s)|"+e.source+")*?(?:;|(?=\\s*\\&#123;))"),inside:&#123;rule:/^@[\w-]+/,"selector-function-argument":&#123;pattern:/(\bselector\s*\(\s*(?&lt;ModalImage src="" alignment="" width="" alt="\s)]))(?:[^()\s]|\s+(?![\s)])|\((?:[^()]|\([^()]*\))*\))+(?=\s*\))/,lookbehind:!0,alias:"selector"&#125;,keyword:&#123;pattern:/(^|[^\w-])(?:and|not|only|or)(?![\w-])/,lookbehind:!0&#125;&#125;&#125;,url:&#123;pattern:RegExp("\\burl\\((?:"+e.source+"|(?:[^\\\\\r\n()\"']|\\\\[^])*)\\)","i"),greedy:!0,inside:&#123;function:/^url/i,punctuation:/^\(|\)$/,string:&#123;pattern:RegExp("^"+e.source+"$"),alias:"url"&#125;&#125;&#125;,selector:&#123;pattern:RegExp("(^|[&#123;&#125;\\s])[^&#123;&#125;\\s" modal="false" /&gt;|"+e.source+")*(?=\\s*\\&#123;)"),lookbehind:!0&#125;,string:&#123;pattern:e,greedy:!0&#125;,property:&#123;pattern:/(^|[^-\w\xA0-\uFFFF])(?!\s)[-_a-z\xA0-\uFFFF](?:(?!\s)[-\w\xA0-\uFFFF])*(?=\s*:)/i,lookbehind:!0&#125;,important:/!important\b/i,function:&#123;pattern:/(^|[^-a-z0-9])[-a-z0-9]+(?=\()/i,lookbehind:!0&#125;,punctuation:/[()&#123;&#125;;:,]/&#125;,s.languages.css.atrule.inside.rest=s.languages.css;var t=s.languages.markup;t&amp;&amp;(t.tag.addInlined("style","css"),t.tag.addAttribute("style","css"))&#125;(Prism);
Prism.languages.clike=&#123;comment:[&#123;pattern:/(^|[^\\])\/\*[\s\S]*?(?:\*\/|$)/,lookbehind:!0,greedy:!0&#125;,&#123;pattern:/(^|[^\\:])\/\/.*/,lookbehind:!0,greedy:!0&#125;],string:&#123;pattern:/(["'])(?:\\(?:\r\n|[\s\S])|(?!\1)[^\\\r\n])*\1/,greedy:!0&#125;,"class-name":&#123;pattern:/(\b(?:class|extends|implements|instanceof|interface|new|trait)\s+|\bcatch\s+\()[\w.\\]+/i,lookbehind:!0,inside:&#123;punctuation:/[.\\]/&#125;&#125;,keyword:/\b(?:break|catch|continue|do|else|finally|for|function|if|in|instanceof|new|null|return|throw|try|while)\b/,boolean:/\b(?:false|true)\b/,function:/\b\w+(?=\()/,number:/\b0x[\da-f]+\b|(?:\b\d+(?:\.\d*)?|\B\.\d+)(?:e[+-]?\d+)?/i,operator:/[&lt;&gt;]=?|[!=]=?=?|--?|\+\+?|&amp;&amp;?|\|\|?|[?*/~^%]/,punctuation:/[&#123;&#125;[\];(),.:]/&#125;;

// Código Smali ⬇️
Prism.languages.smali=&#123;comment:/#.*/,string:&#123;pattern:/"(?:[^\r\n\\"]|\\.)*"|'(?:[^\r\n\\']|\\(?:.|u[\da-fA-F]&#123;4&#125;))'/,greedy:!0&#125;,"class-name":&#123;pattern:/(^|[^L])L(?:(?:\w+|`[^`\r\n]*`)\/)*(?:[\w$]+|`[^`\r\n]*`)(?=\s*;)/,lookbehind:!0,inside:&#123;"class-name":&#123;pattern:/(^L|\/)(?:[\w$]+|`[^`\r\n]*`)$/,lookbehind:!0&#125;,namespace:&#123;pattern:/^(L)(?:(?:\w+|`[^`\r\n]*`)\/)+/,lookbehind:!0,inside:&#123;punctuation:/\//&#125;&#125;,builtin:/^L/&#125;&#125;,builtin:[&#123;pattern:/([();\[])[BCDFIJSVZ]+/,lookbehind:!0&#125;,&#123;pattern:/([\w$&gt;]:)[BCDFIJSVZ]/,lookbehind:!0&#125;],keyword:[&#123;pattern:/(\.end\s+)[\w-]+/,lookbehind:!0&#125;,&#123;pattern:/(^|[^\w.-])\.(?!\d)[\w-]+/,lookbehind:!0&#125;,&#123;pattern:/(^|[^\w.-])(?:abstract|annotation|bridge|constructor|enum|final|interface|private|protected|public|runtime|static|synthetic|system|transient)(?![\w.-])/,lookbehind:!0&#125;],function:&#123;pattern:/(^|[^\w.-])(?:\w+|&lt;[\w$-]+&gt;)(?=\()/,lookbehind:!0&#125;,field:&#123;pattern:/[\w$]+(?=:)/,alias:"variable"&#125;,register:&#123;pattern:/(^|[^\w.-])[vp]\d(?![\w.-])/,lookbehind:!0,alias:"variable"&#125;,boolean:&#123;pattern:/(^|[^\w.-])(?:false|true)(?![\w.-])/,lookbehind:!0&#125;,number:&#123;pattern:/(^|[^/\w.-])-?(?:NAN|INFINITY|0x(?:[\dA-F]+(?:\.[\dA-F]*)?|\.[\dA-F]+)(?:p[+-]?[\dA-F]+)?|(?:\d+(?:\.\d*)?|\.\d+)(?:e[+-]?\d+)?)[dflst]?(?![\w.-])/i,lookbehind:!0&#125;,label:&#123;pattern:/(:)\w+/,lookbehind:!0,alias:"property"&#125;,operator:/-&gt;|\.\.|[\[=]/,punctuation:/[&#123;&#125;(),;:]/&#125;;
</File>
  <p>
    Para usarlo, ahora podemos crear un componente de tipo <code>Code</code> donde
    <code>codeLang</code>
    sea <strong><code>smali</code></strong> 😄.
  </p>
  <h2>Atributos del bloque Code</h2>
  <ul>
    <li>
      <code>showLines</code>: <code>true</code> o <code>false</code>. Determina si se muestran las
      líneas junto al código. Por defecto, el valor es <code>true</code>.
    </li>
    <li>
      <code>codeLang</code>: Lenguaje o sintaxis que se quiera resaltar. Consulta el apartado
      superior <code>Añadiendo lenguajes al resaltado de sintaxis</code> para más información.
    </li>
    <li>
      <code>codeBlock</code>: Bloque de código a través del atributo <code>codeBlock</code> si no se
      ha utilizado desde dentro del propio componente <code>&lt;Code&gt;&lt;/Code&gt;</code>.
    </li>
  </ul>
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

  code {
    font-family: 'Courier New', Courier, monospace;
    font-size: 0.9rem;
    background-color: #f5f5f5;
    padding: 0.2rem 0.4rem;
    border-radius: 4px;
  }
</style>
