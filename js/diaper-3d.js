(function(){if(!window.THREE)return;var dc=document.getElementById("dg");if(!dc)return;document.querySelector(".dsv").style.display="none";dc.style.display="block";
var RM2=matchMedia("(prefers-reduced-motion:reduce)").matches,DR=new THREE.WebGLRenderer({canvas:dc,antialias:true,alpha:true});DR.outputEncoding=THREE.sRGBEncoding;DR.setPixelRatio(Math.min(devicePixelRatio,2));
var DS=new THREE.Scene(),DC=new THREE.PerspectiveCamera(30,1,.1,50);DS.add(new THREE.HemisphereLight(0xffffff,0x9cc9d4,1.15));var a1=new THREE.DirectionalLight(0xffffff,.9);a1.position.set(3,6,5);DS.add(a1);var a2=new THREE.DirectionalLight(0x4fd1c5,.6);a2.position.set(-4,2,-3);DS.add(a2);
var DG=new THREE.Group();DS.add(DG);var Rr=1.3,TM=1.9,NU=36,NL=48;
function surf(off,inner){var pos=[],col=[],idx=[],cr=new THREE.Color(),i,j;for(i=0;i<=NL;i++){var th=(i/NL*2-1)*TM,c=Math.cos(th),s=Math.sin(th),wd=(.55+.45*Math.pow(th/TM,2))*1.5;for(j=0;j<=NU;j++){var u=j/NU*2-1,R2=Rr+off-.22*u*u;pos.push(u*wd,-R2*c,R2*s);if(Math.abs(u)>.88)cr.set(0x8fd6cf);else if(inner&&Math.abs(u)<.55&&Math.abs(th)<TM*.82)cr.set(0xcfe8f2);else cr.set(0xffffff);col.push(cr.r,cr.g,cr.b)}}
for(i=0;i<NL;i++)for(j=0;j<NU;j++){var p=i*(NU+1)+j,q=p+NU+1;idx.push(p,q,p+1,q,q+1,p+1)}
var g=new THREE.BufferGeometry();g.setAttribute("position",new THREE.Float32BufferAttribute(pos,3));g.setAttribute("color",new THREE.Float32BufferAttribute(col,3));g.setIndex(idx);g.computeVertexNormals();return new THREE.Mesh(g,new THREE.MeshStandardMaterial({vertexColors:true,side:THREE.DoubleSide,roughness:.75}))}
DG.add(surf(0,true),surf(.06,false));
var tm=new THREE.MeshStandardMaterial({color:0x0d8f86,roughness:.5});[-1,1].forEach(function(sd){var tb=new THREE.Mesh(new THREE.BoxGeometry(.75,.28,.05),tm);tb.position.set(sd*1.85,.5,1.2);tb.rotation.y=sd*-.3;DG.add(tb);var pt=new THREE.Mesh(new THREE.BoxGeometry(.3,.2,.06),new THREE.MeshStandardMaterial({color:0xffffff}));pt.position.set(sd*1.7,.5,1.2);pt.rotation.y=sd*-.3;DG.add(pt)});
DG.rotation.x=.3;DG.position.y=-.1;DC.position.set(0,1.4,6.4);DC.lookAt(0,-.15,0);
var dv=true,dy=.7,dty=.7,dd=null;new IntersectionObserver(function(e){dv=e[0].isIntersecting}).observe(dc);
function dfit(){var W=dc.clientWidth||300,H=dc.clientHeight||300;DR.setSize(W,H,false);DC.aspect=W/H;DC.updateProjectionMatrix()}new ResizeObserver(dfit).observe(dc);
dc.addEventListener("pointerdown",function(e){dd=e.clientX;dc.setPointerCapture(e.pointerId)});dc.addEventListener("pointermove",function(e){if(dd===null)return;dty+=(e.clientX-dd)*.011;dd=e.clientX});dc.addEventListener("pointerup",function(){dd=null});
(function lp(){requestAnimationFrame(lp);if(!dv)return;if(dd===null&&!RM2)dty+=.007;dy+=(dty-dy)*.1;DG.rotation.y=dy;DR.render(DS,DC)})();
})();
