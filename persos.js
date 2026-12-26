/* ============================================================
   BS WOLD JEUX · PERSONNAGES (unités de base)
   Bibliothèque de dessin : Persos.draw(ctx, genre, options)
   Aucune image : tout est dessiné en code, donc léger et modifiable.
   Taille 1 = environ 125 px de haut. Les pieds sont posés à (x, y).
   ============================================================ */
(function(){
  const INK = '#2a2420';           // trait des stickmen
  const SKIN = '#efe6d6';          // tête
  const KINDS = {
    paysan:  { nom:'Paysan',  role:'Base · travailleur',  atq:2, def:1, vit:2, pv:10, note:'Faible. Pour récolter / construire.' },
    garde:   { nom:'Garde',   role:'Base · corps à corps', atq:4, def:3, vit:2, pv:20, note:'Faible. Mêlée de base.' },
    archer:  { nom:'Archer',  role:'Base · distance',      atq:4, def:1, vit:2, pv:14, note:'Faible. Portée courte, fragile.' },
    lancier: { nom:'Lancier', role:'Base · allonge',       atq:5, def:2, vit:2, pv:18, note:'Faible. Lance longue, lent.' },
    epeiste: { nom:'Épéiste', role:'Base · duel',          atq:5, def:2, vit:3, pv:18, note:'Faible. Épée courte basique.' },
    bouclier:{ nom:'Bouclier',role:'Base · défense',       atq:3, def:5, vit:1, pv:26, note:'Faible. Bouge peu, encaisse.' }
  };
  const TUNIC = { paysan:'#6b5a4a', garde:'#6f8197', archer:'#6f7f45', lancier:'#7a6755', epeiste:'#7a6755', bouclier:'#7a6755' };

  const sin = Math.sin, cos = Math.cos, PI = Math.PI;
  const pt = (o, a, l) => ({ x:o.x + sin(a)*l, y:o.y + cos(a)*l });   // a = angle depuis le bas, + vers l'avant
  const ease = x => x<0?0:x>1?1:x*x*(3-2*x);
  const lerp = (a,b,k)=>a+(b-a)*k;

  function line(c, pts, w, col){ c.strokeStyle = col||INK; c.lineWidth = w||3.4; c.lineCap='round'; c.lineJoin='round'; c.beginPath(); pts.forEach((p,i)=>i?c.lineTo(p.x,p.y):c.moveTo(p.x,p.y)); c.stroke(); }
  function dot(c,p,r,col){ c.fillStyle=col||INK; c.beginPath(); c.arc(p.x,p.y,r,0,7); c.fill(); }

  /* ----- objets ----- */
  function spear(c, a, b, tip){ // a = bas du manche, b = haut ; pointe au bout
    line(c,[a,b],4.2,'#6b4a2b');
    const ang = Math.atan2(b.y-a.y,b.x-a.x), L = tip||20;
    c.save(); c.translate(b.x,b.y); c.rotate(ang);
    c.fillStyle='#8c939c'; c.strokeStyle=INK; c.lineWidth=1.6; c.beginPath(); c.moveTo(L,0); c.lineTo(-2,-6); c.lineTo(2,0); c.lineTo(-2,6); c.closePath(); c.fill(); c.stroke(); c.restore();
  }
  function sword(c, h, ang, len){ // main en h, lame dans la direction ang (angle trigonométrique)
    c.save(); c.translate(h.x,h.y); c.rotate(ang);
    c.fillStyle='#3a2f28'; c.fillRect(-7,-2.4,9,4.8); c.fillStyle='#4a3b30'; c.fillRect(1,-7,3.4,14);
    c.fillStyle='#b9c0c9'; c.strokeStyle=INK; c.lineWidth=1.4; c.beginPath(); c.moveTo(4,-3.2); c.lineTo(len,-1.4); c.lineTo(len+5,0); c.lineTo(len,1.4); c.lineTo(4,3.2); c.closePath(); c.fill(); c.stroke();
    c.strokeStyle='rgba(255,255,255,.55)'; c.lineWidth=1; c.beginPath(); c.moveTo(6,-.6); c.lineTo(len-2,-.4); c.stroke(); c.restore();
  }
  function fork(c, a, b){
    line(c,[a,b],4,'#6b4a2b');
    const ang = Math.atan2(b.y-a.y,b.x-a.x); c.save(); c.translate(b.x,b.y); c.rotate(ang);
    c.strokeStyle='#8c939c'; c.lineWidth=2.8; c.lineCap='round'; [-7,0,7].forEach(o=>{c.beginPath();c.moveTo(0,o*.8);c.lineTo(20,o);c.stroke()}); c.beginPath(); c.moveTo(0,-8); c.lineTo(0,8); c.stroke(); c.restore();
  }
  function shield(c, p, s){
    c.save(); c.translate(p.x,p.y); c.scale(s||1,s||1);
    c.fillStyle='#7d5b3a'; c.strokeStyle='#3a2a1a'; c.lineWidth=2.4;
    c.beginPath(); c.moveTo(-17,-26); c.quadraticCurveTo(0,-32,17,-26); c.lineTo(17,6); c.quadraticCurveTo(15,24,0,34); c.quadraticCurveTo(-15,24,-17,6); c.closePath(); c.fill(); c.stroke();
    c.strokeStyle='rgba(30,20,10,.45)'; c.lineWidth=1; for(let i=-12;i<=12;i+=8){c.beginPath();c.moveTo(i,-28);c.lineTo(i*.85,28);c.stroke()}
    c.strokeStyle='#d5cfc3'; c.lineWidth=3.6; c.beginPath(); c.moveTo(0,-20); c.lineTo(0,18); c.moveTo(-10,-6); c.lineTo(10,-6); c.stroke();
    c.strokeStyle='#3a2a1a'; c.lineWidth=1.2; c.stroke(); c.restore();
  }
  function helmet(c, h, r){
    c.fillStyle='#8d949e'; c.strokeStyle=INK; c.lineWidth=1.8;
    c.beginPath(); c.arc(h.x,h.y-1,r+2,PI,PI*2); c.lineTo(h.x+r+2,h.y+4); c.quadraticCurveTo(h.x+r-1,h.y+8,h.x+r-5,h.y+4); c.lineTo(h.x-r+1,h.y+4); c.quadraticCurveTo(h.x-r-2,h.y+12,h.x-r-3,h.y+5); c.closePath(); c.fill(); c.stroke();
    c.fillStyle='#a9afb8'; c.beginPath(); c.arc(h.x-3,h.y-6,r*.55,PI*1.05,PI*1.7); c.lineTo(h.x,h.y-3); c.fill();
    c.strokeStyle='#6c727b'; c.lineWidth=2; c.beginPath(); c.moveTo(h.x-r-2,h.y-1); c.lineTo(h.x+r+2,h.y-1); c.stroke();
  }
  function cap(c, h, r){
    c.fillStyle='#6a4a30'; c.strokeStyle=INK; c.lineWidth=1.8; c.beginPath(); c.arc(h.x,h.y-2,r+1.5,PI*1.02,PI*1.98); c.closePath(); c.fill(); c.stroke();
    c.beginPath(); c.moveTo(h.x+2,h.y-r+4); c.quadraticCurveTo(h.x+r+8,h.y-r+4,h.x+r+10,h.y-r+9); c.lineTo(h.x+3,h.y-r+9); c.closePath(); c.fill(); c.stroke();
  }
  function hood(c, h, r){
    c.fillStyle='#6f7f45'; c.strokeStyle=INK; c.lineWidth=1.8; c.beginPath(); c.arc(h.x,h.y,r+5,0,7); c.fill(); c.stroke();
    c.beginPath(); c.moveTo(h.x-r-4,h.y+2); c.quadraticCurveTo(h.x-r-14,h.y+12,h.x-r-8,h.y+24); c.lineTo(h.x-r+4,h.y+12); c.closePath(); c.fill(); c.stroke();
    c.fillStyle=SKIN; c.strokeStyle=INK; c.beginPath(); c.arc(h.x+3,h.y+2,r*.82,0,7); c.fill(); c.stroke();
    c.strokeStyle='#59683a'; c.lineWidth=3; c.beginPath(); c.arc(h.x,h.y,r+4,PI*1.1,PI*1.9); c.stroke();
  }
  function bow(c, h, draw){ // arc tenu en h, corde tirée de "draw" (0..1)
    c.strokeStyle='#6b4a2b'; c.lineWidth=3.6; c.lineCap='round'; c.beginPath(); c.arc(h.x-8,h.y,26,-1.15,1.15); c.stroke();
    const t = {x:h.x-8+26*cos(-1.15),y:h.y+26*sin(-1.15)}, b = {x:h.x-8+26*cos(1.15),y:h.y+26*sin(1.15)};
    const mid = {x:h.x-8+26-draw*22, y:h.y};
    c.strokeStyle='rgba(40,30,20,.85)'; c.lineWidth=1.2; c.beginPath(); c.moveTo(t.x,t.y); c.lineTo(mid.x,mid.y); c.lineTo(b.x,b.y); c.stroke();
    return mid;
  }
  function arrow(c, p, ang, len){
    c.save(); c.translate(p.x,p.y); c.rotate(ang); c.strokeStyle='#6b4a2b'; c.lineWidth=2.4; c.beginPath(); c.moveTo(0,0); c.lineTo(len,0); c.stroke();
    c.fillStyle='#8c939c'; c.strokeStyle=INK; c.lineWidth=1; c.beginPath(); c.moveTo(len+8,0); c.lineTo(len-3,-4); c.lineTo(len-3,4); c.closePath(); c.fill(); c.stroke();
    c.strokeStyle='#cfd6a8'; c.lineWidth=2; c.beginPath(); c.moveTo(1,0); c.lineTo(-4,-3.5); c.moveTo(1,0); c.lineTo(-4,3.5); c.stroke(); c.restore();
  }
  function quiver(c, sh){
    c.save(); c.translate(sh.x-6,sh.y+6); c.rotate(-.4);
    c.strokeStyle='#cfd6a8'; c.lineWidth=2; [-5,0,5].forEach((o,i)=>{c.beginPath();c.moveTo(o,-4);c.lineTo(o-3,-20-i*2);c.stroke(); c.fillStyle='#8c939c'; c.beginPath(); c.arc(o-3,-21-i*2,2,0,7); c.fill()});
    c.fillStyle='#5a3d27'; c.strokeStyle=INK; c.lineWidth=1.6; c.beginPath(); c.moveTo(-9,-8); c.lineTo(9,-8); c.lineTo(7,24); c.lineTo(-7,24); c.closePath(); c.fill(); c.stroke(); c.restore();
  }

  /* ----- le personnage ----- */
  // options : x, y, s (taille), t (secondes), state ('repos'|'marche'|'attaque'), face (1 / -1), band (couleur d'équipe ou null)
  function draw(c, kind, o){
    o = o||{}; const s=o.s||1, t=o.t||0, st=o.state||'repos', face=o.face||1;
    const walk = st==='marche', atk = st==='attaque';
    const ph = t*7.2, bob = walk ? Math.abs(sin(ph))*2.6 : sin(t*2.1)*1.1;
    const k = atk ? ((t%1.3)/1.3) : 0;            // cycle d'attaque
    c.save(); c.translate(o.x||0, o.y||0); c.scale(s*face, s);
    // ombre
    c.fillStyle='rgba(60,50,40,.20)'; c.beginPath(); c.ellipse(0,1,34,7,0,0,7); c.fill();

    const hip={x:0,y:-50-bob}, sh={x:walk?3:0,y:-87-bob*1.1}, head={x:sh.x+(walk?2:1),y:sh.y-19};
    const tun = TUNIC[kind];
    // décalages d'attaque du corps
    let lean=0, push=0;
    if(atk){
      if(kind==='lancier'||kind==='garde'||kind==='paysan'){ const th=ease(k<.35?k/.35:k<.55?1:1-(k-.55)/.45); push=th*14; lean=th*.1; }
      if(kind==='epeiste'){ lean = sin(k*PI)*.12; push = sin(k*PI)*4; }
      if(kind==='bouclier'){ const th=ease(k<.3?k/.3:k<.5?1:1-(k-.5)/.5); push=th*10; lean=th*.1; }
      if(kind==='archer'){ lean = -.03; }
    }
    const H={x:hip.x+push*.3,y:hip.y}, S={x:sh.x+push*.8+lean*8,y:sh.y}, Hd={x:head.x+push*.9+lean*10,y:head.y};

    // jambes
    const a1 = walk? sin(ph)*.75 : (atk?.28:.14), a2 = walk? -sin(ph)*.75 : (atk?-.35:-.14);
    function leg(a, back){
      const hp={x:H.x+(back?-2:2),y:H.y}, kn=pt(hp,a,25), b2=a-(walk?.55*Math.max(0,sin(ph+(back?3.14:0))):.0), ft=pt(kn,b2,25);
      const f={x:ft.x,y:Math.min(0,ft.y)};
      const col = kind==='paysan'?'#4b4a35':INK, w = kind==='paysan'?6:3.4;
      line(c,[hp,kn,f],w,col); if(kind==='paysan') line(c,[hp,kn,f],w+1.2,'rgba(0,0,0,.0)');
      c.fillStyle=INK; c.beginPath(); c.ellipse(f.x+3,f.y-1,7,3.2,0,0,7); c.fill();
    }
    leg(a2,true);
    // bras arrière (derrière le corps)
    const rear = walk ? -sin(ph)*.7 : .16;
    let rearHand = null;
    function armBack(){ const e=pt(S,rear,19), h=pt(e,rear+.25,17); line(c,[S,e,h]); dot(c,h,3.2); rearHand=h; }
    if(kind!=='archer'&&kind!=='lancier'&&kind!=='bouclier') armBack();
    if(kind==='archer') quiver(c,S);
    // torse (tunique)
    c.fillStyle=tun; c.strokeStyle=INK; c.lineWidth=2;
    c.beginPath(); c.moveTo(S.x-11,S.y+1); c.quadraticCurveTo(S.x,S.y-4,S.x+11,S.y+1); c.lineTo(H.x+16,H.y+14); c.quadraticCurveTo(H.x,H.y+19,H.x-16,H.y+14); c.closePath(); c.fill(); c.stroke();
    c.fillStyle='rgba(0,0,0,.14)'; c.beginPath(); c.moveTo(S.x+4,S.y+2); c.lineTo(S.x+11,S.y+1); c.lineTo(H.x+16,H.y+14); c.lineTo(H.x+4,H.y+16); c.closePath(); c.fill();
    c.strokeStyle='#3b3028'; c.lineWidth=3; c.beginPath(); c.moveTo(H.x-14,H.y+3); c.quadraticCurveTo(H.x,H.y+8,H.x+14,H.y+3); c.stroke();
    c.fillStyle=SKIN; c.beginPath(); c.moveTo(S.x-4,S.y+1); c.lineTo(S.x+4,S.y+1); c.lineTo(S.x,S.y+9); c.closePath(); c.fill();
    if(o.band){ c.fillStyle=o.band; c.strokeStyle=INK; c.lineWidth=1.3; c.beginPath(); c.moveTo(S.x-12,S.y+4); c.lineTo(S.x-6,S.y+6); c.lineTo(S.x-5,S.y+15); c.lineTo(S.x-13,S.y+13); c.closePath(); c.fill(); c.stroke(); }
    leg(a1,false);

    // tête
    c.fillStyle=SKIN; c.strokeStyle=INK; c.lineWidth=2.2; c.beginPath(); c.arc(Hd.x,Hd.y,15,0,7); c.fill(); c.stroke();
    if(kind==='garde'||kind==='lancier'||kind==='bouclier') helmet(c,Hd,15);
    if(kind==='paysan') cap(c,Hd,15);
    if(kind==='archer') hood(c,Hd,15);

    // bras avant + objet
    const F = S;                                            // épaule avant
    if(kind==='paysan'){
      let hand, a,b;
      if(atk){ const th=ease(k<.35?k/.35:k<.55?1:1-(k-.55)/.45); hand={x:F.x+14+th*26,y:F.y+30-th*14}; a={x:hand.x-26+th*0,y:hand.y+ (1-th)*50}; b={x:hand.x+44,y:hand.y-8+th*6- (1-th)*60}; if(th>.2){ a={x:hand.x-30,y:hand.y+6}; b={x:hand.x+50,y:hand.y-4} } }
      else { hand={x:F.x+20,y:F.y+36}; a={x:hand.x+2,y:-2}; b={x:hand.x+2-sin(.06)*0,y:-124+bob}; if(walk){a.x+=sin(ph)*3;b.x+=sin(ph)*3;} }
      fork(c,a,b);
      const e={x:(F.x+hand.x)/2+3,y:(F.y+hand.y)/2+6}; line(c,[F,e,hand]); dot(c,hand,3.4);
      c.save(); c.restore();
    }
    else if(kind==='garde'){
      let hand,a,b;
      if(atk){ const th=ease(k<.35?k/.35:k<.55?1:1-(k-.55)/.45); hand={x:F.x+16+th*20,y:F.y+30-th*4}; const ang=-1.25*(1-th)-.05*th; const dir={x:cos(ang),y:sin(ang)}; a={x:hand.x-dir.x*(50*th+0)-(1-th)*0,y:hand.y-dir.y*(50*th)}; if(th<.05){a={x:hand.x-4,y:-2}} b={x:hand.x+dir.x*(th*70+ (1-th)*0)+ (1-th)*4,y:hand.y+dir.y*(th*70)- (1-th)*(hand.y+112)}; if(th<.05) b={x:hand.x+2,y:-122} }
      else { hand={x:F.x-14+(walk?sin(ph)*2:0),y:F.y+34}; a={x:hand.x-2,y:-4}; b={x:hand.x-2,y:-126+bob}; }
      spear(c,a,b,20);
      const e={x:(F.x+hand.x)/2+2,y:(F.y+hand.y)/2+6}; line(c,[F,e,hand]); dot(c,hand,3.4);
    }
    else if(kind==='lancier'){
      // lance en diagonale tenue à deux mains
      let th = 0; if(atk) th=ease(k<.35?k/.35:k<.55?1:1-(k-.55)/.45);
      const hand1={x:F.x+16+th*20,y:F.y+28+th*6}, hand2={x:H.x+6+th*4,y:H.y+4+th*0};
      const ang=lerp(-1.18,-.05,th); const dir={x:cos(ang),y:sin(ang)};
      const a={x:hand2.x-dir.x*44,y:hand2.y-dir.y*44}, b={x:hand2.x+dir.x*104,y:hand2.y+dir.y*104};
      if(walk){a.y+=sin(ph)*2;b.y+=sin(ph)*2}
      // bras arrière (main du bas)
      line(c,[S,{x:(S.x+hand2.x)/2-6,y:(S.y+hand2.y)/2},hand2]); dot(c,hand2,3.4);
      spear(c,a,b,22);
      line(c,[F,{x:(F.x+hand1.x)/2+2,y:(F.y+hand1.y)/2+8},hand1]); dot(c,hand1,3.4);
    }
    else if(kind==='epeiste'){
      let ang, hand;
      if(atk){ const sw = k<.25? k/.25*-.2 : k<.7? -.2+ease((k-.25)/.45)*1.0 : .8-(ease((k-.7)/.3))*.8; hand={x:F.x+18+sin(sw*2)*10,y:F.y+30-sw*30}; ang=lerp(-2.3,0.9,ease(clampK(k))); }
      else { hand={x:F.x+16,y:F.y+34}; ang=1.05+(walk?sin(ph)*.12:0); }
      const e={x:(F.x+hand.x)/2+2,y:(F.y+hand.y)/2+8}; line(c,[F,e,hand]); sword(c,hand,ang,38); dot(c,hand,3.4);
      if(atk&&k>.25&&k<.7){ c.strokeStyle='rgba(255,255,255,.55)'; c.lineWidth=3; c.beginPath(); c.arc(hand.x,hand.y,40,-2.2,ang); c.stroke(); }
    }
    else if(kind==='bouclier'){
      let th=0; if(atk) th=ease(k<.3?k/.3:k<.5?1:1-(k-.5)/.5);
      const hand={x:F.x+18+th*12,y:F.y+32}, sp={x:hand.x+10+th*4,y:hand.y-12};
      // épée dans la main arrière
      const rh={x:S.x-6+(walk?-sin(ph)*8:0)+(atk?th*8:0),y:H.y-2};
      line(c,[S,{x:(S.x+rh.x)/2-4,y:(S.y+rh.y)/2},rh]); dot(c,rh,3.4);
      sword(c,rh,atk?lerp(1.3,.15,th):1.45,28);
      shield(c,sp,1.0);
      line(c,[F,{x:(F.x+hand.x)/2,y:(F.y+hand.y)/2+8},hand]); dot(c,hand,3.4);
    }
    else if(kind==='archer'){
      let pull=0, rel=false;
      if(atk){ pull = k<.18? k/.18*.1 : k<.72? .1+ease((k-.18)/.54)*.9 : 1-ease((k-.72)/.1)*1; rel = k>=.72; }
      const up = atk ? .85 : 0;
      const hand={x:F.x+(atk?26:14),y:F.y+(atk?3:36)-up*0}; // main de l'arc
      const e={x:(F.x+hand.x)/2+2,y:(F.y+hand.y)/2+(atk?0:8)}; line(c,[F,e,hand]);
      const mid = bow(c,hand,atk?pull:0);
      dot(c,hand,3.4);
      if(atk){
        if(!rel){ arrow(c,{x:mid.x,y:mid.y},0,38+ (0)); }
        else { const fly=(k-.72)/.28; arrow(c,{x:hand.x+8+fly*210,y:hand.y+fly*8},.04,38); }
        // bras qui tire
        const h2={x:mid.x+(rel?0:0),y:mid.y}; line(c,[S,{x:(S.x+h2.x)/2,y:S.y+7},h2]); dot(c,h2,3.4);
      } else { const h2={x:S.x-4,y:S.y+30}; line(c,[S,{x:S.x-6,y:S.y+16},h2]); dot(c,h2,3.4); }
    }
    c.restore();
  }
  function clampK(k){ return k<.25?0:k>.7?1:(k-.25)/.45 }

  window.Persos = { draw, KINDS, ORDRE:['paysan','garde','archer','lancier','epeiste','bouclier'] };
})();
