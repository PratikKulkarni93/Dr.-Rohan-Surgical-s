var NUM="919257021049",WM="Hello Dr. Rohan Surgical’s, I would like to inquire about ";
var PR=[
{n:"Nitrile · 100 pcs",s:"Powder free · Non-sterile",k:"n",w:3.3,img:"images/product-1-thumb.jpg",full:"images/product-1-box.jpg",blurb:"Blue nitrile examination gloves, sizes XS to L."},
{n:"Nitrile · 20 pcs",s:"Powder free · Pocket pack",k:"n",w:2.3,img:"images/product-2-thumb.jpg",full:"images/product-2-box.jpg",blurb:"Compact 20-piece pack for clinics and homes."},
{n:"Latex · 100 pcs",s:"Powdered · Size medium",k:"l",w:3.3,img:"images/product-3-thumb.jpg",full:"images/product-3-box.jpg",blurb:"Snug powdered latex gloves, 100 per box."},
{n:"Latex · 20 pcs",s:"Powdered · Size medium",k:"l",w:2.3,img:"images/product-4-thumb.jpg",full:"images/product-4-box.jpg",blurb:"Handy 20-piece latex pack in size medium."}];
document.querySelectorAll("[data-wa]").forEach(function(a){a.href="https://wa.me/"+NUM+"?text="+encodeURIComponent(WM+"your products.");a.target="_blank";a.rel="noopener"});
document.getElementById("cards").innerHTML=PR.map(function(p,i){return '<article class="pc rv"><img src="'+p.full+'" alt="'+p.n+' gloves box" loading="lazy"><div><h3>'+p.n+'</h3><p>'+p.blurb+'</p><div class="row"><button class="btn" data-i="'+i+'">View in 3D</button><a class="btn ghost" data-q="'+i+'" href="#" target="_blank" rel="noopener">Get quote</a></div></div></article>'}).join("");
document.querySelectorAll("[data-q]").forEach(function(a){a.href="https://wa.me/"+NUM+"?text="+encodeURIComponent(WM+PR[a.dataset.q].n+" gloves.")});
var rail=document.getElementById("rail");rail.innerHTML=PR.map(function(p,i){return '<button data-i="'+i+'" aria-label="'+p.n+'" aria-pressed="false"><img src="'+p.img+'" alt=""></button>'}).join("");
