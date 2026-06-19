/* ============================================================
   PHILIPPE SHANGTI — shared app shell (header, footer, overlays)
   Injected on every page. Exposes window.PS.openLightbox(list, i).
   ============================================================ */
(function(){
  var NAV = [
    { label:'Home', href:'index.html' },
    { label:'Fine Art', href:'fine-art.html', sub:[
      { label:'Photographs', href:'fine-art.html' },
      { label:'Tags', href:'fine-art.html?s=tag' },
      { label:'Sculptures', href:'sculptures.html' },
      { label:'Rarities', href:'rarities.html' },
    ]},
    { label:'Special Projects', href:'special-projects.html', sub:[
      { label:'Special Projects', href:'special-projects.html' },
      { label:'Creative Process', href:'special-projects.html#creative-process' },
    ]},
    { label:'Exhibitions', href:'exhibitions.html' },
    { label:'Store', href:'store.html' },
    { label:'News', href:'news.html' },
    { label:'Contact', href:'contact.html' },
    { label:'Bio', href:'bio.html' },
  ];
  var page = (location.pathname.split('/').pop() || 'index.html').toLowerCase();
  if(page==='') page='index.html';
  function isActive(href){ return href.split(/[?#]/)[0].toLowerCase()===page; }
  var caret = '<svg class="caret" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M6 9l6 6 6-6"/></svg>';

  /* ---- header ---- */
  var navItems = NAV.map(function(it){
    if(it.sub){
      var subs = it.sub.map(function(s){ return '<li><a href="'+s.href+'">'+s.label+'</a></li>'; }).join('');
      return '<li class="has-sub"><a href="'+it.href+'"'+(isActive(it.href)?' class="active"':'')+'>'+it.label+' '+caret+'</a><ul class="sub">'+subs+'</ul></li>';
    }
    return '<li><a href="'+it.href+'"'+(isActive(it.href)?' class="active"':'')+'>'+it.label+'</a></li>';
  }).join('');
  var header = document.getElementById('app-header');
  if(header){
    header.className='site-header';
    header.innerHTML =
      '<div class="header-inner wrap">'+
        '<div class="header-top">'+
          '<a href="index.html" class="wordmark">Philippe Shangti</a>'+
          '<button class="burger" id="ps-burger" aria-label="Menu"><span></span><span></span></button>'+
        '</div>'+
        '<nav class="mainnav" aria-label="Primary"><ul>'+navItems+'</ul>'+
          '<button class="search-btn" id="ps-search-btn" aria-label="Search"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.6"><circle cx="11" cy="11" r="7"/><path d="M21 21l-4.3-4.3"/></svg></button>'+
        '</nav>'+
      '</div>';
  }

  /* ---- footer ---- */
  var footer = document.getElementById('app-footer');
  if(footer){
    footer.outerHTML =
      '<footer><div class="wrap"><div class="fgrid">'+
        '<div class="fb"><a href="index.html" class="brand">Philippe Shangti</a><p>Contemporary fine art photography. Glamour, provocation, and the excesses of a modern world.</p></div>'+
        '<div class="fcol"><h4>Fine Art</h4><a href="fine-art.html">Photographs</a><a href="sculptures.html">Sculptures</a><a href="rarities.html">Rarities</a></div>'+
        '<div class="fcol"><h4>Studio</h4><a href="exhibitions.html">Exhibitions</a><a href="special-projects.html">Special Projects</a><a href="news.html">News</a></div>'+
        '<div class="fcol"><h4>Acquire</h4><a href="store.html">Store</a><a href="contact.html">Contact</a><a href="bio.html">Bio</a></div>'+
      '</div><div class="fbottom"><div>&copy; 2026 Philippe Shangti. All works shown courtesy of the artist\'s studio.</div>'+
        '<div class="fsocial"><a href="https://www.instagram.com/philippeshangti/" target="_blank" rel="noopener">Instagram</a><a href="https://www.facebook.com/PhilippeShangtiOfficiel/" target="_blank" rel="noopener">Facebook</a><a href="https://www.youtube.com/c/PhilippeShangti" target="_blank" rel="noopener">YouTube</a></div>'+
      '</div></div></footer>';
  }

  /* ---- overlays (mobile menu + search + lightbox) ---- */
  var mobileLinks='';
  NAV.forEach(function(it){
    if(it.sub){ mobileLinks+='<div class="grp">'+it.label+'</div>';
      it.sub.forEach(function(s){ mobileLinks+='<a class="sub-link" href="'+s.href+'">'+s.label+'</a>'; });
    } else { mobileLinks+='<a href="'+it.href+'">'+it.label+'</a>'; }
  });
  var ov = document.createElement('div');
  ov.innerHTML =
    '<div class="mmenu" id="ps-mmenu"><button class="mclose" id="ps-mclose" aria-label="Close"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.4"><path d="M6 6l12 12M18 6L6 18"/></svg></button>'+mobileLinks+'</div>'+
    '<div class="search-ov" id="ps-search" role="dialog" aria-modal="true" aria-label="Search"><button class="sx" id="ps-search-close" aria-label="Close"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.4"><path d="M6 6l12 12M18 6L6 18"/></svg></button>'+
      '<div class="slabel">Search the collection</div>'+
      '<div class="search-field"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.6"><circle cx="11" cy="11" r="7"/><path d="M21 21l-4.3-4.3"/></svg>'+
      '<input id="ps-search-input" type="text" placeholder="robot, luxury, dinner&hellip;" autocomplete="off" /></div>'+
      '<div class="search-hint">Press Enter to browse matching works in Fine Art.</div></div>'+
    '<div class="lb" id="ps-lb" role="dialog" aria-modal="true" aria-label="Artwork viewer"><div class="lb-counter" id="ps-lb-counter"></div>'+
      '<button class="lb-close" id="ps-lb-close" aria-label="Close"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.2"><path d="M6 6l12 12M18 6L6 18"/></svg></button>'+
      '<button class="lb-btn" id="ps-lb-prev" aria-label="Previous"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.4"><path d="M15 6l-6 6 6 6"/></svg></button>'+
      '<button class="lb-btn" id="ps-lb-next" aria-label="Next"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.4"><path d="M9 6l6 6-6 6"/></svg></button>'+
      '<figure><img id="ps-lb-img" src="" alt="" referrerpolicy="no-referrer" /><figcaption class="lb-cap"><div class="t" id="ps-lb-title"></div><div class="c" id="ps-lb-series"></div></figcaption></figure></div>';
  document.body.appendChild(ov);

  /* sticky sentinel for header state */
  var sent=document.createElement('div'); sent.style.cssText='position:absolute;top:0;height:1px;width:1px;';
  document.body.insertBefore(sent, document.body.firstChild);
  var hdr=document.getElementById('app-header');
  if(hdr) new IntersectionObserver(function(e){ hdr.classList.toggle('scrolled',!e[0].isIntersecting); },{threshold:0}).observe(sent);

  /* mobile menu */
  var burger=document.getElementById('ps-burger'), mm=document.getElementById('ps-mmenu');
  function setMenu(o){ if(burger) burger.classList.toggle('open',o); mm.classList.toggle('open',o); document.body.style.overflow=o?'hidden':''; }
  if(burger) burger.onclick=function(){ setMenu(!mm.classList.contains('open')); };
  document.getElementById('ps-mclose').onclick=function(){ setMenu(false); };
  mm.querySelectorAll('a').forEach(function(a){ a.addEventListener('click',function(){ setMenu(false); }); });

  /* search -> redirect to fine-art with ?s= */
  var sov=document.getElementById('ps-search'), sIn=document.getElementById('ps-search-input');
  var sBtn=document.getElementById('ps-search-btn');
  function openSearch(){ sov.classList.add('open'); document.body.style.overflow='hidden'; setTimeout(function(){ sIn.focus(); },120); }
  function closeSearch(){ sov.classList.remove('open'); document.body.style.overflow=''; }
  if(sBtn) sBtn.onclick=openSearch;
  document.getElementById('ps-search-close').onclick=closeSearch;
  sIn.addEventListener('keydown',function(e){
    if(e.key==='Enter'){ var q=sIn.value.trim(); location.href='fine-art.html'+(q?('?s='+encodeURIComponent(q)):''); }
    if(e.key==='Escape') closeSearch();
  });

  /* lightbox (shared) */
  var lb=document.getElementById('ps-lb'), img=document.getElementById('ps-lb-img'),
      t=document.getElementById('ps-lb-title'), s=document.getElementById('ps-lb-series'), cn=document.getElementById('ps-lb-counter'),
      list=[], pos=0;
  function show(i){ pos=(i+list.length)%list.length; var a=list[pos]; img.src=a.u; img.alt=a.t||''; t.textContent=a.t||''; s.textContent=a.c||''; cn.textContent=(pos+1)+' / '+list.length; }
  function open(l,i){ list=l; show(i); lb.classList.add('open'); document.body.style.overflow='hidden'; }
  function close(){ lb.classList.remove('open'); document.body.style.overflow=''; }
  document.getElementById('ps-lb-close').onclick=close;
  document.getElementById('ps-lb-prev').onclick=function(){ show(pos-1); };
  document.getElementById('ps-lb-next').onclick=function(){ show(pos+1); };
  lb.onclick=function(e){ if(e.target===lb) close(); };
  document.addEventListener('keydown',function(e){ if(lb.classList.contains('open')){ if(e.key==='Escape')close(); else if(e.key==='ArrowLeft')show(pos-1); else if(e.key==='ArrowRight')show(pos+1); } });
  window.PS = { openLightbox: open };

  /* scroll reveal */
  var io=new IntersectionObserver(function(es){ es.forEach(function(en){ if(en.isIntersecting){ en.target.classList.add('show'); io.unobserve(en.target); } }); },{threshold:0.1,rootMargin:'0px 0px -6% 0px'});
  window.PS.watch=function(el){ io.observe(el); };
  document.querySelectorAll('.anim').forEach(function(e){ io.observe(e); });
})();
