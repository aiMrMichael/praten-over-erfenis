// Hoe voel jij je vandaag? Het invulveld op Home en de pagina gevoel.html.
// De tekst staat achter het # in het adres, gaat dus niet naar een server, en verdwijnt daar zodra de pagina hem heeft gelezen.
(function(){
  if(window.POE_GEVOEL_AAN)return;window.POE_GEVOEL_AAN=1;
  var d=window.POE_GEVOEL,form=document.querySelector('.gevoel'),veld=form.querySelector('input'),root=document.documentElement.lang==='en'?'../':'';
  form.addEventListener('submit',function(e){
    e.preventDefault();var t=veld.value.trim();
    if(d){if(t)lees(t);else veld.focus();}
    else location.href='gevoel.html'+(t?'#ik='+encodeURIComponent(t):'');
  });
  if(!d)return;
  var uit=document.getElementById('antwoord'),hulp=document.getElementById('gv-hulp'),visje=document.getElementById('gv-visje');
  function norm(t){return t.normalize('NFD').replace(/[\u0300-\u036f]/g,'').toLowerCase().replace(/[‘’]/g,"'").replace(/[^a-z0-9']+/g,' ').trim()}
  // "Niet boos" telt niet mee, "niet alleen boos" wel.
  function ontkend(voor){return /(?:^| )(?:niet|geen|nooit|not|no|never|[a-z]+n't) (?:[a-z']+ )?$/.test(voor)&&!/(?:niet (?:eens )?alleen|not (?:only|just)) (?:[a-z']+ )?$/.test(voor)}
  function zoek(tekst){
    var t=norm(tekst),raak=[];
    d.moods.forEach(function(m){
      var r=new RegExp("(?<![a-z'])(?:"+m.w+')','g'),x;
      while((x=r.exec(t)))if(!ontkend(t.slice(0,x.index))){raak.push({m:m,i:x.index});break}
    });
    return raak.sort(function(a,b){return a.i-b.i}).slice(0,3).map(function(x){return x.m});
  }
  function toon(moods,kop,tekst,citaat){
    hulp.hidden=true;visje.hidden=false;
    var ul=visje.querySelector('ul');ul.textContent='';ul.hidden=!moods.length;
    moods.forEach(function(m){
      var li=document.createElement('li'),img=new Image(),s=document.createElement('span');
      li.style.setProperty('--mc','#'+m.c);img.className='fish';img.alt='';img.width=img.height=150;img.src=root+'assets/moods/'+m.f+'.webp';s.textContent=m.l;li.append(img,s);ul.append(li);
    });
    var q=visje.querySelector('.gv-citaat');q.hidden=!citaat;q.textContent=citaat?d.t.wrote+': “'+citaat+'”':'';
    visje.querySelector('h2').textContent=kop;visje.querySelector('.gv-tekst').textContent=tekst;
    naar();
  }
  function naar(){uit.hidden=false;uit.focus({preventScroll:true});uit.scrollIntoView()}
  function lees(t){
    if(new RegExp('(?<![a-z])(?:'+d.help+')').test(norm(t))){visje.hidden=true;hulp.hidden=false;naar();return}
    var m=zoek(t);
    if(m.length)toon(m,m.length>1?d.t.more:d.t.one,d.reply[m[0].k],t);else toon([],d.t.none,d.t.noneText,t);
  }
  function hash(){
    var h=location.hash,m;
    try{
      if((m=h.match(/^#ik=(.+)/))){var t=decodeURIComponent(m[1]).slice(0,200);try{history.replaceState(null,'',location.pathname+location.search)}catch(e){}veld.value=t;lees(t)}
      else if((m=h.match(/^#visje=(\w+)/))){var v=d.moods.filter(function(x){return x.f===m[1]});if(v.length)toon(v,d.t.picked,d.reply[v[0].k])}
    }catch(e){}
  }
  addEventListener('hashchange',hash);
  // Hetzelfde visje nog eens kiezen geeft geen hashchange.
  document.addEventListener('click',function(e){var a=e.target.closest('a[href^="#visje="]');if(a&&a.getAttribute('href')===location.hash){e.preventDefault();hash()}});
  hash();
})();
