/* O carné en pequeno, na portada e na oficina. Conta tamén os días que se pasa por aquí */
(function(){
  var ls=function(k,v){try{return v===undefined?localStorage.getItem(k):localStorage.setItem(k,v)}catch(_){return null}},J=function(k){try{return JSON.parse(ls(k))||{}}catch(_){return {}}};
  var h=new Intl.DateTimeFormat('en-CA',{timeZone:'Europe/Madrid'}).format(new Date()),d=J('cag-dias');if(d.u!==h)ls('cag-dias',JSON.stringify({n:(d.n||0)+1,u:h}));
  var e=J('cag-eu'),m=ls('cag-mini'),ten=!!(e.u&&ls('cag-conta'));if(!/^data:image\/[a-z]+;base64,[A-Za-z0-9+/=]+$/.test(m||''))m=null;
  var svg='<svg viewBox="0 0 54 34"><rect width="54" height="34" rx="3" fill="#DEDEDA"/><path d="M0 3a3 3 0 0 1 3-3h48a3 3 0 0 1 3 3v4H0z" fill="#A9242C"/><rect x="3" y="10" width="16" height="20" rx="1" fill="'+(ten?'#BCD8E2':'#BFC0BB')+'"/>'+(ten?'<path d="M5 30q0-8 6-8t6 8z" fill="#43494D"/><circle cx="11" cy="17.500" r="4" fill="#43494D"/>':'<text x="11" y="26" text-anchor="middle" font-size="16" font-weight="900" fill="#FFFDF6">?</text>')+'<path d="M23 14h25M23 20h18M23 26h11" stroke="#1B1B1A" stroke-width="2.600" opacity=".55"/></svg>';
  window.carneMini=function(){return {ten:ten,usuario:ten?e.u:'',num:e.n,html:ten&&m?'<img src="'+m+'" alt="" width="108" height="68">':svg}};
  var c=document.querySelector('[data-carne]');if(c){c.innerHTML=carneMini().html;c.setAttribute('aria-label',ten?'O teu carné':'Fai o teu carné')}
})();
