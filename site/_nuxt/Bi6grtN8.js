function c(i){const r=t=>t.replace(/[-_\s]+(.)?/g,(n,e)=>e?e.toUpperCase():"").replace(/^(.)/,n=>n.toLowerCase());return{getSection:(t,{matchTitle:n=!1}={})=>{const e=i.sections?.find(o=>n&&o.internalTitle&&r(o.internalTitle)===t||o._type==t);return e&&(e.consoleSnippet?.code?{...e,"data-console-snippet":JSON.stringify(e.consoleSnippet)}:e)}}}export{c as u};
//# sourceMappingURL=Bi6grtN8.js.map
