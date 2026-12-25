// Zoeken: het vergrootglas in de header en de pagina Uitgebreid zoeken (zoeken.html).
// Alles gebeurt in de browser. De index (zoek-nl.js / zoek-en.js) komt uit de build en laadt pas als iemand zoekt.
// De zoekwoorden staan achter het # in het adres en gaan dus niet naar een server.
(function(){
  var c=window.POE||{},en=c.lang==='en',root=en?'../':'';
  var box=document.querySelector('.zoek'),page=document.getElementById('zoek-form');
  if(!box)return;
  var T=en?{none:'Nothing found for',one:'1 result',many:' results',all:'See all ',error:'Search isn’t loading. Refresh the page and try again.',any:'Search for any of these words',soort:{pagina:'Page',vraag:'Question',product:'Shop',regels:'Terms and privacy',blog:'Blog'},kind:'Tick at least one part of the site.',only:'Fill in a word to search for.'}
    :{none:'Niets gevonden voor',one:'1 resultaat',many:' resultaten',all:'Bekijk alle ',error:'Het zoeken laadt niet. Ververs de pagina en probeer het opnieuw.',any:'Zoek op één van deze woorden',soort:{pagina:'Pagina',vraag:'Vraag',product:'Webshop',regels:'Voorwaarden en privacy',blog:'Blog'},kind:'Vink minstens één onderdeel van de site aan.',only:'Vul een woord in om op te zoeken.'};
  var STOP=(en?'a an and are at do does for how i in is it my of on or the to what when who with you your':'aan als bij dat de die dit een en er het hoe ik in is je kan met mijn naar of om op te van voor waar wanneer wat wie zijn').split(' ');

  function esc(t){return String(t).replace(/[&<>"']/g,function(m){return{'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[m]})}
  // Kleine letters zonder accenten, met behoud van lengte: posities blijven gelijk aan die in de tekst.
  function norm(t){return String(t).replace(/[A-Z\u00c0-\u024f]/g,function(m){return m.normalize('NFD')[0].toLowerCase()}).replace(/[‘’]/g,"'")}
  function words(t){return norm(String(t).normalize('NFC')).match(/[a-z0-9]+/g)||[]}
  // Kosten vindt ook kost, testamenten ook testament.
  function stem(w){return w.replace(en?/(?:ing|s)$/:/(?:en|e|s)$/,function(m,i){return i>=4?'':m})}
  function terms(q){
    var w=words(q).map(stem),k=w.filter(function(x){return STOP.indexOf(x)<0&&x.length>1});
    return (k.length?k:w).filter(function(x,i,a){return a.indexOf(x)===i});
  }
  // Vanaf vijf letters ook midden in een woord (belasting in erfbelasting), korter alleen aan het begin.
  function rx(w,flags){return new RegExp((w.length<5?'(?<![a-z0-9])':'')+w+'[a-z0-9]*',flags)}

  /* Index en blog, elk één keer geladen */
  var data=[],loading=null,blogDown=false;
  function add(list){list.forEach(function(e){e.H=norm(e.h);e.X=norm(e.x);e.P=norm(e.p+' '+(e.o||''));data.push(e)})}
  function text(html){return new DOMParser().parseFromString(html,'text/html').body.textContent.replace(/\s+/g,' ').trim().normalize('NFC')}
  function load(){
    return loading||(loading=new Promise(function(ok,mis){
      var s=document.createElement('script');s.src=root+'assets/zoek-'+(en?'en':'nl')+'.js';
      s.onload=function(){add(window.POE_INDEX||[]);ok();blog()};
      s.onerror=function(){loading=null;s.remove();mis()};
      document.head.appendChild(s);
    }));
  }
  function blog(){ // de honderd nieuwste artikelen uit WordPress
    if(!c.cms)return;
    fetch(c.cms.replace(/\/$/,'')+'/wp-json/wp/v2/posts?per_page=100&_fields=slug,title,content').then(function(r){if(!r.ok)throw 0;return r.json()}).then(function(posts){
      add(posts.map(function(p){return{u:'artikel.html?slug='+encodeURIComponent(p.slug),p:'Blog',h:text(p.title.rendered),x:text(p.content.rendered),s:'blog'}}));
    }).catch(function(){blogDown=true}).then(function(){document.dispatchEvent(new Event('zoek-blog'))});
  }

  /* o: q, wijze (alle, een, zin), niet, soort (lijst; leeg = alles) */
  function find(o){
    var zin=o.wijze==='zin'?words(o.q).join(' '):'',t=zin?[]:terms(o.q),no=words(o.niet||'').map(function(w){return new RegExp('(?<![a-z0-9])'+w)});
    var res=t.map(function(w){return rx(w,'g')}),pre=t.map(function(w){return new RegExp('(?<![a-z0-9])'+w)});
    if(zin)res=[new RegExp('(?<![a-z0-9])'+zin.split(' ').join('[^a-z0-9]+')+'(?![a-z0-9])','g')],pre=res.map(function(r){return new RegExp(r.source)});
    if(!res.length)return[];
    return data.map(function(e){
      if(o.soort&&o.soort.length&&o.soort.indexOf(e.s)<0)return 0;
      if(no.some(function(r){return r.test(e.H)||r.test(e.X)}))return 0;
      var score=0,hit=0,own=0;
      res.forEach(function(r,i){
        var h=e.H.match(r),x=e.X.match(r),p=e.P.match(r);
        if(!h&&!x&&!p)return;
        hit++;if(h||x)own++;
        score+=(h?(pre[i].test(e.H)?14:8):0)+(x?(pre[i].test(e.X)?3:1)+Math.min(x.length,4)/2:0)+(p?2:0);
      });
      // Alleen een treffer in de paginatitel telt niet: anders komt elk stukje van die pagina mee.
      if(!own||(o.wijze!=='een'&&hit<res.length))return 0;
      return{e:e,score:score+hit*20+(e.s==='vraag'?2:0)-(e.s==='regels'?4:0),res:res};
    }).filter(Boolean).sort(function(a,b){return b.score-a.score});
  }

  function mark(t,res,from,to){
    var n=norm(t),spans=[],out='',at=from;
    res.forEach(function(r){for(var m of n.matchAll(r))if(m.index<to&&m.index+m[0].length>from)spans.push([Math.max(from,m.index),Math.min(to,m.index+m[0].length)])});
    spans.sort(function(a,b){return a[0]-b[0]}).forEach(function(s){if(s[1]<=at)return;var b=Math.max(at,s[0]);out+=esc(t.slice(at,b))+'<mark>'+esc(t.slice(b,s[1]))+'</mark>';at=s[1]});
    return out+esc(t.slice(at,to));
  }
  function snippet(r,len){
    var t=r.e.x,first=Infinity,n=r.e.X;
    r.res.forEach(function(x){var i=n.search(new RegExp(x.source));if(i>=0)first=Math.min(first,i)});
    var from=first===Infinity||first<len/2?0:t.indexOf(' ',first-len/3)+1,to=Math.min(t.length,from+len);
    if(from>first)from=first;
    if(to<t.length){var sp=t.lastIndexOf(' ',to);if(sp>first+20||first===Infinity)to=sp}
    return(from?'… ':'')+mark(t,r.res,from,to)+(to<t.length?' …':'');
  }
  function item(r,len){
    var e=r.e,where=T.soort[e.s]+(e.p!==e.h&&e.s!=='blog'?' · '+esc(e.p):'')+(e.o?' · '+esc(e.o):'');
    return '<li><a href="'+esc(e.u)+'"><span class="z-waar">'+where+'</span><b>'+mark(e.h,r.res,0,e.h.length)+'</b>'+(e.x?'<span class="z-tekst">'+snippet(r,len)+'</span>':'')+'</a></li>';
  }
  function hash(o){
    var p=new URLSearchParams();
    ['q','wijze','niet'].forEach(function(k){if(o[k]&&o[k]!=='alle')p.set(k,o[k])});
    if(o.soort&&o.soort.length)p.set('soort',o.soort.join('.'));
    return p.toString();
  }
  function count(n){return n===1?T.one:n+T.many}

  /* Header: openen met de muis erop of met een klik */
  var btn=box.querySelector('.zoek-btn'),panel=box.querySelector('.zoek-paneel'),input=panel.querySelector('input'),list=panel.querySelector('.zoek-lijst'),status=panel.querySelector('.zoek-status'),more=panel.querySelector('.zoek-meer');
  var menu=document.getElementById('nav'),menuBtn=document.querySelector('.menu-btn'),timer,pinned=false;
  function isOpen(){return!panel.hidden}
  function open(focus){
    clearTimeout(timer);
    if(menu.classList.contains('open')){menu.classList.remove('open');menuBtn.setAttribute('aria-expanded','false')}
    panel.hidden=false;btn.setAttribute('aria-expanded','true');
    load().catch(function(){});
    if(focus){pinned=true;input.focus()}
  }
  function close(){clearTimeout(timer);pinned=false;panel.hidden=true;btn.setAttribute('aria-expanded','false')}
  btn.addEventListener('click',function(){if(isOpen()&&pinned)close();else open(true)});
  input.addEventListener('focus',function(){pinned=true});
  box.addEventListener('pointerenter',function(e){if(e.pointerType==='mouse'){clearTimeout(timer);if(!isOpen())timer=setTimeout(open,120)}});
  // Alleen zelf dichtgaan als de muis hem opende en er nog niets mee gedaan is.
  box.addEventListener('pointerleave',function(e){if(e.pointerType==='mouse'){clearTimeout(timer);if(!pinned)timer=setTimeout(close,350)}});
  document.addEventListener('pointerdown',function(e){if(isOpen()&&!box.contains(e.target))close()});
  box.addEventListener('focusout',function(e){if(e.relatedTarget&&!box.contains(e.relatedTarget))close()});
  box.addEventListener('keydown',function(e){
    if(e.key==='Escape'&&isOpen()){close();btn.focus();return}
    if(e.key!=='ArrowDown'&&e.key!=='ArrowUp')return;
    var a=[input].concat(Array.from(list.querySelectorAll('a'))),i=a.indexOf(document.activeElement);
    if(i<0)return;
    e.preventDefault();a[Math.max(0,Math.min(a.length-1,i+(e.key==='ArrowDown'?1:-1)))].focus();
  });
  menuBtn.addEventListener('click',close);
  function quick(){
    var q=input.value.trim();
    more.href='zoeken.html'+(q?'#'+hash({q:q}):'');
    if(q.length<2){list.innerHTML='';status.textContent='';return}
    load().then(function(){
      if(input.value.trim()!==q)return;
      var r=find({q:q});
      if(!r.length)r=find({q:q,wijze:'een'});
      var keep=list.contains(document.activeElement)&&document.activeElement.getAttribute('href');
      list.innerHTML=r.slice(0,5).map(function(x){return item(x,90)}).join('')+(r.length>5?'<li><a class="z-alle" href="zoeken.html#'+esc(hash({q:q}))+'">'+T.all+count(r.length)+'</a></li>':'');
      status.textContent=r.length?count(r.length):T.none+' “'+q+'”.';
      if(keep)list.querySelectorAll('a').forEach(function(a){if(a.getAttribute('href')===keep)a.focus()});
    },function(){status.textContent=T.error});
  }
  input.addEventListener('input',quick);
  document.addEventListener('zoek-blog',quick);
  // Een resultaat op dezelfde pagina laadt niets nieuws: dan moet het paneel zelf dicht.
  list.addEventListener('click',function(e){if(e.target.closest('a'))close()});
  more.addEventListener('click',close);
  panel.addEventListener('submit',function(e){e.preventDefault();var q=input.value.trim();close();location.href='zoeken.html'+(q?'#'+hash({q:q}):'')});

  /* Uitgebreid zoeken */
  if(page){
    var out=document.getElementById('zoek-uit'),stat=document.getElementById('zoek-aantal'),tips=document.getElementById('zoek-tips'),wait;
    var kinds=Array.from(page.querySelectorAll('[name=soort]'));
    var read=function(){return{q:page.elements.q.value.trim(),wijze:page.elements.wijze.value,niet:page.elements.niet.value.trim(),soort:kinds.every(function(k){return k.checked})?[]:kinds.filter(function(k){return k.checked}).map(function(k){return k.value})}};
    var show=function(){
      var o=read(),none=!kinds.some(function(k){return k.checked});
      tips.hidden=!!o.q;
      if(!o.q||none){out.innerHTML='';stat.textContent=none?T.kind:o.niet?T.only:'';return}
      load().then(function(){
        var now=read();if(hash(now)!==hash(o))return;
        var r=find(o);
        stat.textContent=r.length?count(r.length):T.none+' “'+o.q+'”.';
        document.getElementById('zoek-blogmis').hidden=!blogDown||(o.soort.length>0&&o.soort.indexOf('blog')<0);
        document.getElementById('zoek-niets').hidden=!!r.length;
        out.innerHTML=r.map(function(x){return item(x,220)}).join('');
        var anyBtn=document.getElementById('zoek-een');
        anyBtn.hidden=!!r.length||o.wijze==='een'||!find({q:o.q,wijze:'een',niet:o.niet,soort:o.soort}).length;
      },function(){stat.textContent=T.error});
    };
    var save=function(){history.replaceState(null,'','#'+hash(read()));show()};
    var fill=function(){
      var p=new URLSearchParams(location.hash.slice(1)),s=(p.get('soort')||'').split('.').filter(Boolean),w=p.get('wijze');
      page.elements.q.value=p.get('q')||'';page.elements.niet.value=p.get('niet')||'';
      page.elements.wijze.value=w==='een'||w==='zin'?w:'alle';
      kinds.forEach(function(k){k.checked=!s.length||s.indexOf(k.value)>=0});
      show();
    };
    page.addEventListener('submit',function(e){e.preventDefault();save()});
    page.addEventListener('input',function(){clearTimeout(wait);wait=setTimeout(save,150)});
    document.getElementById('zoek-een').addEventListener('click',function(){page.elements.wijze.value='een';save();page.elements.q.focus()});
    document.getElementById('zoek-wis').addEventListener('click',function(){page.elements.q.value=page.elements.niet.value='';page.elements.wijze.value='alle';kinds.forEach(function(k){k.checked=true});save();page.elements.q.focus()});
    window.addEventListener('hashchange',fill);
    document.addEventListener('zoek-blog',show);
    fill();
    // Op een klein scherm staan de opties boven de resultaten: dicht, tenzij er al iets gekozen is.
    var o=read();if(matchMedia('(max-width:900px)').matches&&o.wijze==='alle'&&!o.niet&&!o.soort.length)document.getElementById('zoek-opties').open=false;
  }

  /* Een resultaat dat naar een vraag wijst, klapt die vraag open */
  function unfold(){
    var id;try{id=decodeURIComponent(location.hash.slice(1))}catch(e){return}
    var el=id&&document.getElementById(id),d=el&&el.closest('details');
    if(d){d.open=true;el.scrollIntoView({behavior:'instant'})}
  }
  window.addEventListener('hashchange',unfold);
  // Pas na het laden: beelden erboven verschuiven anders de plek waar de vraag staat.
  if(document.readyState==='complete')unfold();else window.addEventListener('load',unfold);
})();
