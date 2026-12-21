{
  const photos=[
    ['cave-day.webp','The cave by day'],['cave-night.webp','Lantern-lit evenings'],['lovers-nest.webp',"The Lovers' Nest"],
    ['aerial.webp','Beach lounge from above'],['cave-day-2.webp','Under the coral roof'],['beach-terrace.webp','Beach terrace'],
    ['table.webp','Set for dinner'],['lanterns.webp','Night in the cave'],['romantic.webp','Celebrations']
  ];
  const reduce=matchMedia('(prefers-reduced-motion: reduce)').matches;
  const gal=document.getElementById('gal');
  if(gal){
  gal.innerHTML=photos.map(([f,c])=>`<figure><img src="img/${f}" alt="${c}" loading="lazy"><figcaption>${c}</figcaption></figure>`).join('');
  gal.insertAdjacentHTML('beforeend',photos.map(([f,c])=>`<figure aria-hidden="true"><img src="img/${f}" alt="" loading="lazy"><figcaption>${c}</figcaption></figure>`).join(''));
  let pos=0,last=0,gVisible=false,gHold=false,gResume,gManual=0;
  const half=()=>gal.children[photos.length].offsetLeft-gal.children[0].offsetLeft;
  const speed=45;
  const loop=t=>{
    const dt=last?Math.min(t-last,60):0;last=t;
    if(gVisible&&!gHold&&!reduce&&t>gManual){
      pos+=speed*dt/1000;
      if(pos>=half())pos-=half();
      gal.scrollLeft=pos;
    }else pos=gal.scrollLeft;
    requestAnimationFrame(loop);
  };
  requestAnimationFrame(loop);
  const step=d=>{
    const w=gal.querySelector('figure').offsetWidth+16;
    if(d<0&&gal.scrollLeft<w){gal.scrollLeft+=half();}
    gManual=performance.now()+900;
    gal.scrollBy({left:d*w,behavior:'smooth'});
  };
  const hold=()=>{gHold=true;clearTimeout(gResume)};
  const release=(ms=1500)=>{clearTimeout(gResume);gResume=setTimeout(()=>{pos=gal.scrollLeft%half();gHold=false},ms)};
  document.getElementById('prev').onclick=()=>step(-1);
  document.getElementById('next').onclick=()=>step(1);
  gal.tabIndex=0;gal.addEventListener('keydown',e=>{if(e.key==='ArrowLeft')step(-1);if(e.key==='ArrowRight')step(1)});
  gal.addEventListener('mouseenter',hold);gal.addEventListener('mouseleave',()=>release(600));
  gal.addEventListener('touchstart',hold,{passive:true});gal.addEventListener('touchend',()=>release(3000));
  const gio=new IntersectionObserver(es=>{gVisible=es[0].isIntersecting},{threshold:.1});
  gio.observe(gal);
  }

  const LOB=`<svg class="lob" viewBox="0 0 40 40" aria-hidden="true">
    <defs><linearGradient id="lg" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="#ff7a4d"/><stop offset="1" stop-color="#b3260f"/></linearGradient></defs>
    <g class="an" stroke="#b3260f" stroke-width="1" fill="none" stroke-linecap="round"><path d="M18 14C14 8 8 6 4 7"/><path d="M22 14c4-6 10-8 14-7"/></g>
    <g stroke="#b3260f" stroke-width="1.4" stroke-linecap="round"><path d="M16 21l-5 2M16 24l-5 3M24 21l5 2M24 24l5 3"/></g>
    <g class="cl"><path d="M17 17l-5-6" stroke="#c8361a" stroke-width="2.2" stroke-linecap="round"/><path d="M12 11c-5-1-7-6-4-9 1 3 3 4 5 4z" fill="url(#lg)"/><path class="jaw" d="M12 11c-1-3 0-6 3-7-1 3 0 5 1 6z" fill="#e2552b"/></g>
    <g class="cr"><path d="M23 17l5-6" stroke="#c8361a" stroke-width="2.2" stroke-linecap="round"/><path d="M28 11c5-1 7-6 4-9-1 3-3 4-5 4z" fill="url(#lg)"/><path class="jaw" d="M28 11c1-3 0-6-3-7 1 3 0 5-1 6z" fill="#e2552b"/></g>
    <ellipse cx="20" cy="21" rx="5" ry="7" fill="url(#lg)"/>
    <circle cx="18" cy="15.5" r="1" fill="#2a1a12"/><circle cx="22" cy="15.5" r="1" fill="#2a1a12"/>
    <g class="tl"><path d="M16.5 27h7l-1 3h-5zM17.5 30h5l-.8 3h-3.4zM18 33h4l2 4h-8z" fill="url(#lg)"/></g>
  </svg>`;
  document.querySelectorAll('.btn.gold').forEach(b=>b.insertAdjacentHTML('afterbegin',LOB));

  const wa=document.getElementById('wa');
  if(wa&&!reduce)setTimeout(()=>{wa.classList.add('open');setTimeout(()=>wa.classList.remove('open'),3500)},3000);

  const icons=document.getElementById('icons');
  const iio=new IntersectionObserver(es=>{if(es[0].isIntersecting){[...icons.children].forEach((a,k)=>setTimeout(()=>{a.classList.add('pop');setTimeout(()=>a.classList.remove('pop'),1400)},k*250));iio.disconnect()}},{threshold:.6});
  if(icons&&!reduce)iio.observe(icons);

  const FL=`<svg class="lf" viewBox="0 0 40 56" aria-hidden="true">
    <defs><linearGradient id="lfa" x1="0" y1="1" x2="0" y2="0"><stop offset="0" stop-color="#e8481c"/><stop offset=".55" stop-color="#f7941d"/><stop offset="1" stop-color="#ffd25a"/></linearGradient>
    <linearGradient id="lfb" x1="0" y1="1" x2="0" y2="0"><stop offset="0" stop-color="#ffb02e"/><stop offset="1" stop-color="#fff6c8"/></linearGradient></defs>
    <circle class="em e1" cx="16" cy="18" r="1.4" fill="#ffd25a" style="--x:-5px"/><circle class="em e2" cx="25" cy="16" r="1.2" fill="#ffb02e" style="--x:5px"/><circle class="em e3" cx="20" cy="10" r="1" fill="#fff3b0" style="--x:-2px"/>
    <g class="fl"><path d="M20 4c5 10 15 15 13 27-1 8-6 13-13 13S7 39 7 31c0-7 4-10 7-15 1 4 2 6 4 7-1-7 0-13 2-19z" fill="url(#lfa)"/>
    <path class="fi" d="M20 20c3 6 8 9 7 15-1 4-3 7-7 7s-7-3-7-7c0-4 2-6 4-9 1 2 2 3 2 4 0-4 0-7 1-10z" fill="url(#lfb)"/></g>
  </svg>`;
  document.querySelectorAll('img[src="img/logo.png"]').forEach(im=>{
    let host=im.parentElement;
    if(!host.classList.contains('logo-f')){const w=document.createElement('span');w.className='logo-f';w.style.marginBottom='16px';im.style.marginBottom='0';host.insertBefore(w,im);w.appendChild(im);host=w}
    host.insertAdjacentHTML('beforeend',FL);
  });

  const split=el=>{
    let i=0;const nodes=[...el.childNodes];el.textContent='';
    nodes.forEach(n=>{
      const host=n.nodeType===1?n.cloneNode(false):null;
      n.textContent.split(/(\s+)/).forEach(w=>{
        if(!w)return;
        if(/^\s+$/.test(w)){(host||el).appendChild(document.createTextNode(' '));return}
        const o=document.createElement('span');o.className='w';
        const s=document.createElement('span');s.style.setProperty('--i',i++);s.textContent=w;
        o.appendChild(s);(host||el).appendChild(o);
      });
      if(host)el.appendChild(host);
    });
    el.classList.add('sw');
  };
  document.querySelectorAll('h1,h2,.card h3,.moment h3').forEach(split);
  document.querySelectorAll('.eyebrow').forEach(e=>e.classList.add('fx'));
  const hero=document.getElementById('home');
  const hh=hero.querySelector('h1'),he=hero.querySelector('.eyebrow');
    requestAnimationFrame(()=>setTimeout(()=>{hero.classList.add('go');he.classList.add('shown');hh.classList.add('shown')},150));
  const hio=new IntersectionObserver(es=>es.forEach(e=>{if(e.isIntersecting){e.target.classList.add('shown');hio.unobserve(e.target)}}),{threshold:.3,rootMargin:'0px 0px -8% 0px'});
  document.querySelectorAll('.sw,.eyebrow.fx,.rule').forEach(el=>{if(!hero.contains(el))hio.observe(el)});

  const imgs=[...document.querySelectorAll('#slides img')],dots=document.getElementById('dots');
  let cur=0,timer;
  dots.innerHTML=imgs.map((_,i)=>`<button aria-label="Show photo ${i+1}"${i?'':' class="on"'}></button>`).join('');
  const show=i=>{imgs[cur].classList.remove('on');dots.children[cur].classList.remove('on');cur=(i+imgs.length)%imgs.length;imgs[cur].classList.add('on');dots.children[cur].classList.add('on')};
  const run=()=>{clearInterval(timer);if(!reduce)timer=setInterval(()=>show(cur+1),6000)};
  [...dots.children].forEach((b,i)=>b.onclick=()=>{show(i);run()});
  run();

  const hdr=document.getElementById('top');
  const onScroll=()=>hdr.classList.toggle('solid',scrollY>40);
  addEventListener('scroll',onScroll,{passive:true});onScroll();

  const nav=document.getElementById('nav'),mt=document.getElementById('menuT');
  mt.onclick=()=>{const o=nav.classList.toggle('open');mt.setAttribute('aria-expanded',o)};
  nav.querySelectorAll('a').forEach(a=>a.addEventListener('click',()=>{nav.classList.remove('open');mt.setAttribute('aria-expanded','false')}));

  const io=new IntersectionObserver(es=>es.forEach(e=>{if(e.isIntersecting){e.target.classList.add('shown');io.unobserve(e.target)}}),{threshold:.15});
  document.querySelectorAll('.reveal').forEach(el=>io.observe(el));

  const film=document.getElementById('film');
  if(film&&reduce){film.removeAttribute('autoplay');film.pause()}

  const hr=document.getElementById('heroReel');
  if(hr&&reduce){hr.removeAttribute('autoplay');hr.pause()}
  const reels=document.querySelectorAll('.reel video');
  if(reels.length&&!reduce){
    const vo=new IntersectionObserver(es=>es.forEach(e=>{const v=e.target;if(e.isIntersecting){v.preload='auto';const p=v.play();if(p)p.catch(()=>{})}else v.pause()}),{threshold:.35});
    reels.forEach(v=>vo.observe(v));
  }
}
