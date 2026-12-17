(function(){
  var b=document.querySelector('.menu-btn'),n=document.getElementById('nav');
  if(b&&n)b.addEventListener('click',function(){var o=n.classList.toggle('open');b.setAttribute('aria-expanded',o)});
  var c=window.POE||{},en=c.lang==='en';
  function esc(t){return String(t).replace(/[&<>"']/g,function(m){return{'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[m]})}
  // HubSpot-formulier: alleen laden met numeriek portal-ID en volledige form-ID (UUID)
  var box=document.getElementById('hubspot-form');
  if(box){
    if(!/^\d+$/.test(c.portal)||!/^[0-9a-f]{8}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{12}$/i.test(c.form)){
      box.innerHTML='<p class="muted">'+(en?'Contact form coming soon. Until then, please email, call or WhatsApp us.':'Het contactformulier volgt binnenkort. Mail, bel of app ons in de tussentijd.')+'</p><span class="ph-tag">HubSpot form</span>';
    }else{
      box.innerHTML='<div class="hs-form-frame" data-region="'+esc(c.region)+'" data-form-id="'+esc(c.form)+'" data-portal-id="'+esc(c.portal)+'"></div>';
      var s=document.createElement('script');s.src='https://js.hsforms.net/forms/embed/'+encodeURIComponent(c.portal)+'.js';s.defer=true;
      document.head.appendChild(s);
    }
  }
  if(!c.cms)return;
  var api=c.cms.replace(/\/$/,'')+'/wp-json/wp/v2/posts';
  var list=document.getElementById('wp-posts');
  if(list){
    fetch(api+'?per_page=9&_embed').then(function(r){return r.json()}).then(function(posts){
      if(!Array.isArray(posts)||!posts.length){list.innerHTML='<p class="muted">'+(en?'No articles yet.':'Nog geen artikelen.')+'</p>';return;}
      list.innerHTML=posts.map(function(p){
        var m=p._embedded&&p._embedded['wp:featuredmedia']&&p._embedded['wp:featuredmedia'][0];
        var img=m&&m.source_url?'<img class="thumb-img" src="'+esc(m.source_url)+'" alt="">':'<div class="thumb ph-orange"></div>';
        return '<article class="card post">'+img+'<h3>'+p.title.rendered+'</h3>'+p.excerpt.rendered+'<a class="link" href="artikel.html?slug='+encodeURIComponent(p.slug)+'">'+(en?'Read more →':'Lees verder →')+'</a></article>';
      }).join('');
    }).catch(function(){});
  }
  var art=document.getElementById('wp-article');
  if(art){
    var slug=new URLSearchParams(location.search).get('slug')||'';
    fetch(api+'?slug='+encodeURIComponent(slug)+'&_embed').then(function(r){return r.json()}).then(function(a){
      var p=a&&a[0]; if(!p){art.innerHTML='<p class="muted">'+(en?'Article not found.':'Artikel niet gevonden.')+'</p>';return;}
      document.title=p.title.rendered.replace(/<[^>]+>/g,'')+' | Praten over Erfenis';
      art.innerHTML='<h1>'+p.title.rendered+'</h1><p class="muted">'+new Date(p.date).toLocaleDateString(en?'en-GB':'nl-NL',{day:'numeric',month:'long',year:'numeric'})+'</p><div class="wp-content">'+p.content.rendered+'</div>';
    });
  }
})();
