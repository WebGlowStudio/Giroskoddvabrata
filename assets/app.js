(function(){
  var d=document,root=d.documentElement;
  root.classList.add('js');

  /* header: solid after scroll */
  var hd=d.getElementById('hd');
  function onScroll(){hd.classList.toggle('solid',window.scrollY>24)}
  onScroll();window.addEventListener('scroll',onScroll,{passive:true});

  /* mobile menu */
  var b=d.getElementById('burger'),nav=d.getElementById('nav');
  function setMenu(o){nav.classList.toggle('open',o);b.setAttribute('aria-expanded',o);b.setAttribute('aria-label',o?'Zatvori meni':'Otvori meni');hd.classList.toggle('menu-open',o)}
  b.addEventListener('click',function(){setMenu(!nav.classList.contains('open'))});
  nav.addEventListener('click',function(e){if(e.target.closest('a'))setMenu(false)});
  d.addEventListener('keydown',function(e){if(e.key==='Escape')setMenu(false)});

  /* reveal: one style, only for elements still below the fold */
  var items=[].slice.call(d.querySelectorAll('.rv'));
  var vh=window.innerHeight;
  var reduce=window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  if('IntersectionObserver' in window&&!reduce){
    var io=new IntersectionObserver(function(es){es.forEach(function(e){if(e.isIntersecting){e.target.classList.add('in');e.target.classList.remove('pre');io.unobserve(e.target)}})},{rootMargin:'0px 0px -8% 0px',threshold:.05});
    items.forEach(function(el){
      if(el.getBoundingClientRect().top>vh*0.92){el.classList.add('pre');io.observe(el)}else{el.classList.add('in')}
    });
  }else{items.forEach(function(el){el.classList.add('in')})}

  /* countdown to 13.01.2027 (00:00, Europe/Belgrade, UTC+1) */
  var target=new Date('2027-01-13T00:00:00+01:00').getTime();
  var eD=d.getElementById('cd-d'),eH=d.getElementById('cd-h'),eM=d.getElementById('cd-m'),eS=d.getElementById('cd-s'),note=d.getElementById('count-note');
  function p(n){return n<10?'0'+n:''+n}
  function tick(){
    var diff=target-Date.now();
    if(diff<=0){eD.textContent=eH.textContent=eM.textContent=eS.textContent='00';note.textContent='Dan izvlačenja je stigao. Rezultate pratite na Instagram profilu.';return false}
    var s=Math.floor(diff/1000);
    eD.textContent=Math.floor(s/86400);eH.textContent=p(Math.floor(s%86400/3600));eM.textContent=p(Math.floor(s%3600/60));eS.textContent=p(s%60);
    return true;
  }
  if(tick()){var t=setInterval(function(){if(!tick())clearInterval(t)},1000)}
})();
