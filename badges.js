/* BS WOLD Jeux — fête des niveaux et badges (chargé après abo.js, avant la page) */
(function(){
  if(!window.supabase || !window.supabase.createClient) return;
  var orig = window.supabase.createClient;           // déjà enveloppé par abo.js
  var client = null, busy = false, timer = null;
  var ACTIONS = /^(quiz_repondre|quiz_demarrer|foot_parier|missions_reclamer|missions_pub_confirmer|code_utiliser|tache_soumettre|parrainage_verifier_moi|idee_envoyer|abonnement_etat)$/;
  var reduit = window.matchMedia && matchMedia("(prefers-reduced-motion: reduce)").matches;

  var css = document.createElement("style");
  css.textContent =
    ".bj-ov{position:fixed;inset:0;z-index:300;display:flex;align-items:center;justify-content:center;padding:20px;background:radial-gradient(circle at 50% 45%,var(--bj-c2,#1b2a55) 0%,#050914 70%);opacity:0;transition:opacity .25s;overflow:hidden;font-family:-apple-system,'Segoe UI',Roboto,Arial,sans-serif;color:#fff}" +
    ".bj-ov.on{opacity:1}" +
    ".bj-ov canvas{position:absolute;inset:0;width:100%;height:100%;pointer-events:none}" +
    ".bj-flash{position:absolute;inset:0;background:#fff;opacity:0;pointer-events:none}" +
    ".bj-ring{position:absolute;left:50%;top:45%;width:40px;height:40px;margin:-20px 0 0 -20px;border-radius:50%;border:4px solid var(--bj-c,#ff8a1f);box-shadow:0 0 30px var(--bj-c,#ff8a1f),inset 0 0 30px var(--bj-c,#ff8a1f);opacity:0;pointer-events:none}" +
    ".bj-box{position:relative;text-align:center;max-width:340px;width:100%}" +
    ".bj-med{width:150px;height:150px;margin:0 auto 18px;border-radius:50%;display:grid;place-items:center;font-size:76px;line-height:1;background:radial-gradient(circle at 35% 30%,rgba(255,255,255,.35),rgba(255,255,255,0) 45%),var(--bj-c,#ff8a1f);box-shadow:0 0 0 6px rgba(255,255,255,.12),0 0 60px var(--bj-c,#ff8a1f),0 0 140px var(--bj-c,#ff8a1f);transform:scale(0);filter:drop-shadow(0 8px 14px rgba(0,0,0,.5))}" +
    ".bj-box.pop .bj-med{animation:bjpop .7s cubic-bezier(.2,1.6,.4,1) forwards}" +
    ".bj-med.small{width:110px;height:110px;font-size:54px}" +
    ".bj-k{font-size:14px;font-weight:700;color:var(--bj-c,#ff8a1f);letter-spacing:.3px;opacity:0;transform:translateY(8px)}" +
    ".bj-t{font-size:34px;font-weight:900;line-height:1.1;margin:6px 0 8px;text-shadow:0 0 24px var(--bj-c,#ff8a1f);opacity:0;transform:translateY(8px)}" +
    ".bj-t.sm{font-size:26px}" +
    ".bj-d{font-size:14px;color:#c4cde4;line-height:1.5;margin-bottom:22px;opacity:0;transform:translateY(8px)}" +
    ".bj-b{display:block;width:100%;border:0;border-radius:12px;padding:14px;font:inherit;font-weight:800;font-size:15px;color:#1a0b00;background:linear-gradient(90deg,#ffb04d,#ff8a1f);cursor:pointer;opacity:0;transform:translateY(8px)}" +
    ".bj-b:focus-visible{outline:3px solid #fff;outline-offset:3px}" +
    ".bj-box.pop .bj-k{animation:bjup .5s .55s forwards}.bj-box.pop .bj-t{animation:bjup .5s .7s forwards}.bj-box.pop .bj-d{animation:bjup .5s .85s forwards}.bj-box.pop .bj-b{animation:bjup .5s 1.05s forwards}" +
    ".bj-ov.shake{animation:bjshake .6s}" +
    ".bj-ov.big.shake{animation:bjshake2 .9s}" +
    "@keyframes bjpop{0%{transform:scale(0) rotate(-25deg)}60%{transform:scale(1.18) rotate(6deg)}100%{transform:scale(1) rotate(0)}}" +
    "@keyframes bjup{to{opacity:1;transform:none}}" +
    "@keyframes bjring{0%{opacity:.95;transform:scale(1)}100%{opacity:0;transform:scale(26)}}" +
    "@keyframes bjflash{0%{opacity:.95}100%{opacity:0}}" +
    "@keyframes bjshake{0%,100%{transform:translate(0)}15%{transform:translate(-9px,5px)}30%{transform:translate(8px,-6px)}45%{transform:translate(-6px,-4px)}60%{transform:translate(5px,5px)}80%{transform:translate(-2px,2px)}}" +
    "@keyframes bjshake2{0%,100%{transform:translate(0)}10%{transform:translate(-16px,9px)}20%{transform:translate(15px,-11px)}30%{transform:translate(-13px,-8px)}40%{transform:translate(11px,10px)}55%{transform:translate(-8px,5px)}70%{transform:translate(5px,-4px)}85%{transform:translate(-2px,2px)}}" +
    "@media (prefers-reduced-motion:reduce){.bj-ov.shake,.bj-ov.big.shake{animation:none}.bj-ring,.bj-flash{display:none}}";
  document.head.appendChild(css);

  function hex2rgb(h){ h = h.replace("#",""); return [parseInt(h.substr(0,2),16), parseInt(h.substr(2,2),16), parseInt(h.substr(4,2),16)]; }
  function dark(h, k){ var c = hex2rgb(h); return "rgb(" + Math.round(c[0]*k) + "," + Math.round(c[1]*k) + "," + Math.round(c[2]*k) + ")"; }

  // Petit "bim" synthétisé : un grondement grave + un souffle
  function boom(grand){
    try{
      var AC = window.AudioContext || window.webkitAudioContext; if(!AC) return;
      var ctx = new AC(), t = ctx.currentTime;
      var o = ctx.createOscillator(), g = ctx.createGain();
      o.type = "sine"; o.frequency.setValueAtTime(grand ? 120 : 160, t); o.frequency.exponentialRampToValueAtTime(30, t + (grand ? 0.9 : 0.5));
      g.gain.setValueAtTime(grand ? 0.9 : 0.6, t); g.gain.exponentialRampToValueAtTime(0.001, t + (grand ? 1.1 : 0.6));
      o.connect(g); g.connect(ctx.destination); o.start(t); o.stop(t + 1.2);
      var n = ctx.createBuffer(1, ctx.sampleRate * 0.6, ctx.sampleRate), d = n.getChannelData(0);
      for(var i = 0; i < d.length; i++) d[i] = (Math.random()*2 - 1) * Math.pow(1 - i/d.length, 2.5);
      var s = ctx.createBufferSource(), g2 = ctx.createGain(); s.buffer = n; g2.gain.value = grand ? 0.55 : 0.35;
      s.connect(g2); g2.connect(ctx.destination); s.start(t);
      setTimeout(function(){ try{ ctx.close(); }catch(e){} }, 1800);
    }catch(e){}
  }

  function burst(canvas, couleur, nb, force){
    var ctx = canvas.getContext("2d"), dpr = window.devicePixelRatio || 1;
    var W = canvas.width = canvas.clientWidth * dpr, H = canvas.height = canvas.clientHeight * dpr;
    var cx = W / 2, cy = H * 0.45, base = hex2rgb(couleur), ps = [];
    var teintes = [base, [255,255,255], [255,200,80], base];
    for(var i = 0; i < nb; i++){
      var a = Math.random() * Math.PI * 2, v = (Math.random() * 0.8 + 0.2) * force * dpr;
      ps.push({ x: cx, y: cy, vx: Math.cos(a) * v, vy: Math.sin(a) * v, r: (Math.random() * 3 + 1.5) * dpr,
                c: teintes[i % teintes.length], vie: 1, d: Math.random() * 0.012 + 0.008, trait: Math.random() < 0.35 });
    }
    var fin = false;
    (function frame(){
      ctx.clearRect(0, 0, W, H); ctx.globalCompositeOperation = "lighter"; var vivant = 0;
      ps.forEach(function(p){
        if(p.vie <= 0) return; vivant++;
        p.x += p.vx; p.y += p.vy; p.vx *= 0.975; p.vy = p.vy * 0.975 + 0.06 * dpr; p.vie -= p.d;
        ctx.fillStyle = "rgba(" + p.c[0] + "," + p.c[1] + "," + p.c[2] + "," + Math.max(0, p.vie) + ")";
        if(p.trait){ ctx.fillRect(p.x, p.y, p.vx * 1.6 || 1, p.r * 0.7); }
        else { ctx.beginPath(); ctx.arc(p.x, p.y, p.r, 0, 6.283); ctx.fill(); }
      });
      if(vivant && !fin && document.body.contains(canvas)) requestAnimationFrame(frame);
    })();
    return function(){ fin = true; };
  }

  // Une fête : { type:'niveau'|'badge', nom, emoji, couleur, descr }
  function fete(item){
    return new Promise(function(fini){
      var niv = item.type === "niveau", grand = niv && item.num >= 4, couleur = item.couleur;
      var ov = document.createElement("div"); ov.className = "bj-ov" + (grand ? " big" : "");
      ov.style.setProperty("--bj-c", couleur); ov.style.setProperty("--bj-c2", dark(couleur, 0.32));
      ov.setAttribute("role", "dialog"); ov.setAttribute("aria-modal", "true");
      var cv = document.createElement("canvas"), fl = document.createElement("div"); fl.className = "bj-flash";
      var r1 = document.createElement("div"); r1.className = "bj-ring";
      var r2 = document.createElement("div"); r2.className = "bj-ring";
      var box = document.createElement("div"); box.className = "bj-box";
      var med = document.createElement("div"); med.className = "bj-med" + (niv ? "" : " small"); med.textContent = item.emoji;
      var k = document.createElement("div"); k.className = "bj-k"; k.textContent = niv ? "Nouveau niveau débloqué" : "Nouveau badge débloqué";
      var t = document.createElement("div"); t.className = "bj-t" + (niv ? "" : " sm"); t.textContent = item.nom;
      var d = document.createElement("div"); d.className = "bj-d"; d.textContent = item.descr;
      var b = document.createElement("button"); b.type = "button"; b.className = "bj-b"; b.textContent = "Continuer";
      box.append(med, k, t, d, b); ov.append(cv, fl, r1, r2, box); document.body.appendChild(ov);
      requestAnimationFrame(function(){ ov.classList.add("on"); });
      var stop = function(){};
      setTimeout(function(){
        boom(grand); try{ if(navigator.vibrate) navigator.vibrate(grand ? [80,40,160,40,240] : [70,40,110]); }catch(e){}
        box.classList.add("pop");
        if(!reduit){
          ov.classList.add("shake");
          fl.style.animation = "bjflash " + (grand ? ".9s" : ".5s") + " ease-out forwards";
          r1.style.animation = "bjring " + (grand ? "1.3s" : "1s") + " ease-out forwards";
          if(grand) r2.style.animation = "bjring 1.6s .25s ease-out forwards";
          stop = burst(cv, couleur, grand ? 420 : niv ? 260 : 150, grand ? 15 : niv ? 12 : 9);
        }
        b.focus({ preventScroll: true });
      }, 260);
      function fermer(){ stop(); ov.classList.remove("on"); setTimeout(function(){ ov.remove(); fini(); }, 220); }
      b.onclick = fermer;
    });
  }

  function jouer(file, i, fin){
    if(i >= file.length){ fin(); return; }
    fete(file[i]).then(function(){ jouer(file, i + 1, fin); });
  }

  window.badgesCheck = function(){
    if(busy || !client || document.getElementById("abo-ov")) return;
    busy = true;
    Promise.resolve(client.rpc("badges_verifier")).then(function(res){
      var d = res && res.data;
      if(!d || d.erreur){ busy = false; return; }
      var file = [];
      if(d.niveau) file.push({ type: "niveau", num: d.niveau.num, nom: d.niveau.nom, emoji: d.niveau.emoji, couleur: d.niveau.couleur,
                                descr: "Tu as gagné " + d.niveau.seuil.toLocaleString("fr-FR") + " points en jouant. Continue, le prochain niveau t'attend." });
      (d.badges || []).forEach(function(x){ file.push({ type: "badge", nom: x.nom, emoji: x.emoji, couleur: "#ff8a1f", descr: x.descr }); });
      if(!file.length){ busy = false; return; }
      jouer(file, 0, function(){
        Promise.resolve(client.rpc("badges_marquer_vu")).then(function(){ busy = false; }, function(){ busy = false; });
      });
    }, function(){ busy = false; });
  };

  window.supabase.createClient = function(){
    var cl = orig.apply(null, arguments);
    client = cl;
    var r = cl.rpc.bind(cl);
    cl.rpc = function(name){
      var q = r.apply(null, arguments);
      if(typeof name === "string" && ACTIONS.test(name)){
        Promise.resolve(q).then(function(res){
          if(res && res.data && !res.data.erreur){ clearTimeout(timer); timer = setTimeout(window.badgesCheck, 1400); }
        }, function(){});
      }
      return q;
    };
    return cl;
  };

  window.addEventListener("load", function(){ setTimeout(window.badgesCheck, 1800); });
})();
