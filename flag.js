(function(){
 const c=document.querySelector('.flag-band canvas'),band=c.parentElement;
 const g=c.getContext('2d'); if(!g)return;
 const reduced=window.matchMedia('(prefers-reduced-motion: reduce)');
 let w=1,h=1,last=0;
 function resize(){w=Math.min(900,Math.max(1,Math.round(band.clientWidth)));h=Math.min(220,Math.max(1,Math.round(band.clientHeight)));c.width=w;c.height=h;draw(0)}
 function draw(t){
  const edge=(x,n)=>h*n/3+Math.sin(x/w*Math.PI*5-t/1250)*h*.07+Math.sin(x/w*Math.PI*10-t/1800)*h*.02;
  g.fillStyle='#f3f6fe';g.fillRect(0,0,w,h);
  for(const [n,color] of [[1,'#0546a9'],[2,'#df1c35']]){
   g.beginPath();g.moveTo(0,edge(0,n));for(let x=4;x<w;x+=4)g.lineTo(x,edge(x,n));g.lineTo(w,edge(w,n));g.lineTo(w,h);g.lineTo(0,h);g.closePath();g.fillStyle=color;g.fill()
  }
  for(let x=0;x<w;x+=8){let l=Math.cos(x/w*Math.PI*5-t/1250)*.10;g.fillStyle=l>0?'rgba(255,255,255,'+l+')':'rgba(0,20,65,'+-l+')';g.fillRect(x,0,8,h)}
 }
 resize();window.addEventListener('resize',resize,{passive:true});
 function tick(t){if(!reduced.matches&&!document.hidden&&t-last>65){draw(t);last=t}requestAnimationFrame(tick)}
 if(!reduced.matches)requestAnimationFrame(tick);
})();
