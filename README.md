# Menu di Natale per 6 persone

Dataviz Radar – QN: quanto costa un pranzo di Natale per 6 persone a Bologna (ottobre 2021, 2025 e 2026), con il prezzo dei singoli prodotti.

- Pagina: https://cosimofire.github.io/menu-natale/pranzo/
- Dati: `data/menu-natale.csv` (separatore `;`, virgola decimale)

## Metodo

Per ogni prodotto si parte dall'ultima rilevazione disponibile (Osservaprezzi MIMIT, provincia di Bologna, ottobre 2026 o dicembre 2025; gas: Eurostat, I semestre 2026; cappone: volantino Conad; panettone: supermercati 2026) e si va a ritroso con gli indici dei prezzi della categoria (IPCA ISTAT, ECOICOP v2, base 2025=100, via Eurostat `prc_hicp_minr`). Quantità del menu e consumi di gas sono ipotesi della redazione. Le cifre sono stime.

## Snippet per il CMS

```html
<iframe src="https://cosimofire.github.io/menu-natale/pranzo/" width="100%" height="2600" frameborder="0" scrolling="no" title="Il pranzo di Natale per 6 persone: quanto costa nel 2026"></iframe>
<script>
(function(){if(window.__radarQNv2)return;window.__radarQNv2=1;var O="https://cosimofire.github.io";var MQ=window.matchMedia("(prefers-color-scheme:dark)");function frames(){return Array.prototype.filter.call(document.getElementsByTagName("iframe"),function(f){return(f.getAttribute("src")||"").indexOf(O+"/")===0;});}function theme(){var t=document.documentElement.getAttribute("data-theme");return t==="dark"||t==="light"?t:(MQ.matches?"dark":"light");}function bgOf(el){for(;el&&el.nodeType===1;el=el.parentElement){var c=getComputedStyle(el).backgroundColor;if(c&&c !=="transparent"&&!/rgba\([^)]*,\s*0\)$/.test(c))return c;}return null;}function send(f){try{f.contentWindow.postMessage({sentinel:"radar-qn",type:"theme",theme:theme(),bg:bgOf(f.parentElement)},O);}catch(e){}}function sendAll(){frames().forEach(send);}window.addEventListener("message",function(e){if(e.origin !==O)return;var d=e.data;if(!d||d.sentinel !=="radar-qn"||d.type !=="height")return;frames().forEach(function(f){if(f.contentWindow !==e.source)return;var h=Math.ceil(+d.height);if(h > 0&&20000 > h)f.style.height=h+"px";send(f);});});new MutationObserver(function(){sendAll();setTimeout(sendAll,400);}).observe(document.documentElement,{attributes:true,attributeFilter:["data-theme"]});if(MQ.addEventListener)MQ.addEventListener("change",sendAll);})();
</script>
```
