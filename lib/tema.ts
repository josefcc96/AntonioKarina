/**
 * Se ejecuta antes de pintar la página (ver app/layout.tsx): pone <html data-tema="…"> según lo que
 * la persona eligió con el botón o, si no ha elegido, según el modo de su teléfono o navegador.
 */
export const SCRIPT_TEMA = `(function(){var d=document.documentElement,m=window.matchMedia("(prefers-color-scheme: dark)");function g(){try{return localStorage.getItem("tema")}catch(e){return null}}function p(o){d.dataset.tema=o?"oscuro":"claro"}var t=g();p(t==="oscuro"||(t!=="claro"&&m.matches));var f=function(e){if(!g())p(e.matches)};if(m.addEventListener)m.addEventListener("change",f);else if(m.addListener)m.addListener(f)})();`;
