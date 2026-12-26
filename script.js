(function(){
  "use strict";
  var realReduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  var reduced = realReduced || /[?&]still=1/.test(location.search);
  var finePointer = window.matchMedia("(pointer: fine)").matches;

  if (/[?&]still=1/.test(location.search)) { var heroEl = document.querySelector(".hero"); if (heroEl) heroEl.style.minHeight = "auto"; }

  /* scroll progress + nav shade */
  var bar = document.getElementById("scrollProgress"), nav = document.getElementById("topNav");
  function onScroll(){
    var h = document.documentElement, max = h.scrollHeight - h.clientHeight;
    bar.style.width = (max > 0 ? (h.scrollTop / max) * 100 : 0) + "%";
    nav.classList.toggle("scrolled", h.scrollTop > 24);
  }
  document.addEventListener("scroll", onScroll, {passive:true}); onScroll();

  /* mobile menu */
  var btn = document.getElementById("menuBtn"), links = document.getElementById("navLinks");
  btn.addEventListener("click", function(){
    var open = links.classList.toggle("open");
    btn.setAttribute("aria-expanded", open ? "true" : "false");
    btn.setAttribute("aria-label", open ? "Close menu" : "Open menu");
  });
  links.addEventListener("click", function(e){
    if (e.target.closest("a")) { links.classList.remove("open"); btn.setAttribute("aria-expanded","false"); }
  });

  /* reveal on scroll */
  var revealIO = ("IntersectionObserver" in window) ? new IntersectionObserver(function(es){
    es.forEach(function(en){ if (en.isIntersecting){ en.target.classList.add("in"); revealIO.unobserve(en.target); } });
  }, {threshold:.12, rootMargin:"0px 0px -6% 0px"}) : null;
  document.querySelectorAll(".reveal").forEach(function(el){
    if (reduced || !revealIO) { el.classList.add("in"); return; }
    if (el.dataset.delay) el.style.transitionDelay = el.dataset.delay + "ms";
    revealIO.observe(el);
  });

  /* animated counters */
  function animateCount(el){
    var target = parseInt(el.dataset.target, 10) || 0;
    if (reduced) { el.textContent = target; return; }
    var t0 = null, dur = 1400;
    function step(ts){
      if (!t0) t0 = ts;
      var p = Math.min((ts - t0) / dur, 1), eased = 1 - Math.pow(1 - p, 3);
      el.textContent = Math.round(target * eased);
      if (p < 1) requestAnimationFrame(step);
    }
    requestAnimationFrame(step);
  }
  var countIO = ("IntersectionObserver" in window) ? new IntersectionObserver(function(es){
    es.forEach(function(en){ if (en.isIntersecting){ animateCount(en.target); countIO.unobserve(en.target); } });
  }, {threshold:.4}) : null;
  document.querySelectorAll(".count").forEach(function(el){
    if (countIO && !reduced) countIO.observe(el); else animateCount(el);
  });

  /* typing roles */
  var typed = document.getElementById("typed");
  if (typed && !reduced){
    var words = ["backends","secure systems","AI tools","animated learning","open source"];
    var wi = 0, ci = words[0].length, deleting = true;
    (function tick(){
      var word = words[wi];
      if (deleting){
        ci--; typed.textContent = word.slice(0, Math.max(ci,0));
        if (ci <= 0){ deleting = false; wi = (wi + 1) % words.length; setTimeout(tick, 180); return; }
        setTimeout(tick, 45);
      } else {
        word = words[wi]; ci++; typed.textContent = word.slice(0, ci);
        if (ci >= word.length){ deleting = true; setTimeout(tick, 1600); return; }
        setTimeout(tick, 85);
      }
    })();
  }

  /* skills marquee content (duplicated for seamless loop) */
  var track = document.getElementById("marquee");
  if (track){
    var items = ["Java","Spring Boot","Python","FastAPI","C","SQL / Postgres","Next.js","React","TypeScript","ManimGL","Docker","GitHub Actions","Cloudflare","Cybersecurity","Better Auth"];
    var html = items.map(function(s){ return "<span><b>✦</b> " + s + "</span>"; }).join("");
    track.innerHTML = html + html;
  }

  /* 3D tilt on cards (fine pointers only) */
  if (finePointer && !reduced){
    document.querySelectorAll(".tilt").forEach(function(card){
      card.addEventListener("pointermove", function(e){
        var r = card.getBoundingClientRect();
        var x = (e.clientX - r.left) / r.width - .5, y = (e.clientY - r.top) / r.height - .5;
        card.style.transform = "perspective(900px) rotateX(" + (-y*5).toFixed(2) + "deg) rotateY(" + (x*6).toFixed(2) + "deg) translateY(-2px)";
      });
      card.addEventListener("pointerleave", function(){ card.style.transform = ""; });
    });
  }

  /* magnetic primary buttons */
  if (finePointer && !reduced){
    document.querySelectorAll(".magnetic").forEach(function(el){
      el.addEventListener("pointermove", function(e){
        var r = el.getBoundingClientRect();
        var x = e.clientX - r.left - r.width/2, y = e.clientY - r.top - r.height/2;
        el.style.transform = "translate(" + (x*.16) + "px," + (y*.22) + "px)";
      });
      el.addEventListener("pointerleave", function(){ el.style.transform = ""; });
    });
  }

  /* cursor glow */
  var glow = document.getElementById("cursorGlow");
  if (glow && finePointer && !reduced){
    var gx = innerWidth/2, gy = innerHeight/3, tx = gx, ty = gy;
    document.addEventListener("pointermove", function(e){ tx = e.clientX; ty = e.clientY; }, {passive:true});
    (function follow(){ gx += (tx-gx)*.08; gy += (ty-gy)*.08; glow.style.left = gx+"px"; glow.style.top = gy+"px"; requestAnimationFrame(follow); })();
  }

  /* background video: respect reduced motion + save data */
  var video = document.getElementById("bgVideo");
  var saveData = navigator.connection && navigator.connection.saveData;
  if (video && (realReduced || saveData)){
    try { video.pause(); video.removeAttribute("autoplay"); } catch(e){}
    video.style.display = "none";
  }

  /* particle network canvas over the video */
  var canvas = document.getElementById("bgCanvas");
  if (canvas && !reduced){
    var ctx = canvas.getContext("2d"), W, H, pts = [], mouse = {x:-9999,y:-9999};
    function resize(){
      W = canvas.width = Math.min(innerWidth, 1600);
      H = canvas.height = Math.min(innerHeight, 1000);
      var n = Math.round((W*H) / 22000);
      pts = [];
      for (var i=0;i<n;i++) pts.push({x:Math.random()*W, y:Math.random()*H, vx:(Math.random()-.5)*.35, vy:(Math.random()-.5)*.35, r:Math.random()*1.6+.6});
    }
    resize(); addEventListener("resize", resize);
    if (finePointer) document.addEventListener("pointermove", function(e){ mouse.x = e.clientX * (W/innerWidth); mouse.y = e.clientY * (H/innerHeight); }, {passive:true});
    var running = true;
    document.addEventListener("visibilitychange", function(){ running = !document.hidden; if (running) loop(); });
    function loop(){
      if (!running) return;
      ctx.clearRect(0,0,W,H);
      var i, j, p, q, dx, dy, d2;
      for (i=0;i<pts.length;i++){
        p = pts[i];
        p.x += p.vx; p.y += p.vy;
        if (p.x < 0 || p.x > W) p.vx *= -1;
        if (p.y < 0 || p.y > H) p.vy *= -1;
        dx = p.x - mouse.x; dy = p.y - mouse.y; d2 = dx*dx + dy*dy;
        if (d2 < 12000 && d2 > 0){ var dist = Math.sqrt(d2); p.x += (dx/dist)*.7; p.y += (dy/dist)*.7; }
        ctx.beginPath(); ctx.arc(p.x, p.y, p.r, 0, 6.2832);
        ctx.fillStyle = "rgba(255,190,140,.75)"; ctx.fill();
      }
      for (i=0;i<pts.length;i++) for (j=i+1;j<pts.length;j++){
        p = pts[i]; q = pts[j]; dx = p.x-q.x; dy = p.y-q.y; d2 = dx*dx+dy*dy;
        if (d2 < 120*120){
          ctx.beginPath(); ctx.moveTo(p.x,p.y); ctx.lineTo(q.x,q.y);
          ctx.strokeStyle = "rgba(251,146,60," + ((1 - Math.sqrt(d2)/120) * .22).toFixed(3) + ")";
          ctx.lineWidth = 1; ctx.stroke();
        }
      }
      requestAnimationFrame(loop);
    }
    loop();
  }
})();
