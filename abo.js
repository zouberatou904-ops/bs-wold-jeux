/* BS WOLD Jeux — message discret "abonnement requis" (chargé après supabase-js, avant la page) */
(function(){
  if(!window.supabase || !window.supabase.createClient) return;
  var orig = window.supabase.createClient.bind(window.supabase);
  var css = document.createElement("style");
  css.textContent =
    ".abo-ov{position:fixed;inset:0;z-index:200;background:rgba(5,9,20,.72);display:flex;align-items:flex-end;justify-content:center;padding:14px}" +
    ".abo-card{width:100%;max-width:420px;background:#111a30;border:1px solid rgba(255,255,255,.1);border-radius:16px;padding:20px 18px;color:#e8ecf6;font-family:-apple-system,'Segoe UI',Roboto,Arial,sans-serif;box-shadow:0 20px 50px rgba(0,0,0,.5);margin-bottom:max(0px,env(safe-area-inset-bottom))}" +
    ".abo-card b{display:block;font-size:17px;margin-bottom:6px}" +
    ".abo-card p{color:#8a97b5;font-size:13.5px;line-height:1.55;margin-bottom:14px}" +
    ".abo-card a,.abo-card button{display:block;width:100%;text-align:center;border:0;border-radius:10px;padding:12px;font:inherit;font-weight:800;font-size:14px;cursor:pointer;text-decoration:none}" +
    ".abo-card a{background:linear-gradient(90deg,#ffb04d,#ff8a1f);color:#1a0b00}" +
    ".abo-card button{background:transparent;color:#8a97b5;margin-top:6px;font-weight:600}";
  document.head.appendChild(css);

  window.aboModal = function(){
    if(document.getElementById("abo-ov")) return;
    var ov = document.createElement("div"); ov.className = "abo-ov"; ov.id = "abo-ov";
    var c = document.createElement("div"); c.className = "abo-card";
    var t = document.createElement("b"); t.textContent = "Fonction réservée aux abonnés";
    var p = document.createElement("p");
    p.textContent = "Pour jouer, gagner des points et participer, active ton compte avec l'abonnement unique de 500 F, valable à vie. Tu reçois ensuite ton pack de départ.";
    var a = document.createElement("a"); a.href = "abonnement.html"; a.textContent = "S'abonner";
    var x = document.createElement("button"); x.type = "button"; x.textContent = "Plus tard";
    x.onclick = function(){ ov.remove(); };
    ov.onclick = function(e){ if(e.target === ov) ov.remove(); };
    c.append(t, p, a, x); ov.appendChild(c); document.body.appendChild(ov);
  };

  window.supabase.createClient = function(){
    var cl = orig.apply(null, arguments);
    var r = cl.rpc.bind(cl);
    cl.rpc = function(){
      var q = r.apply(null, arguments);
      return Promise.resolve(q).then(function(res){
        if(res && res.data && res.data.erreur === "abonnement") window.aboModal();
        return res;
      });
    };
    return cl;
  };
})();
