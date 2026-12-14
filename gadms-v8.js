/* GADMS v8 — Character & Graphics Studio engine (browser, no server cost).
   Original stylised characters drawn in code: football-player style and
   fighting-game style, customisable, animated poses, PNG export. */
window.GADMS8 = (function () {
  function esc(s){return String(s==null?"":s).replace(/[&<>"']/g,function(c){return {"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"}[c];});}
  function store(k,v){try{localStorage.setItem(k,JSON.stringify(v));}catch(e){}}
  function load(k,d){try{var v=JSON.parse(localStorage.getItem(k));return v==null?d:v;}catch(e){return d;}}
  function download(name,blob){var a=document.createElement("a");a.href=URL.createObjectURL(blob);a.download=name;document.body.appendChild(a);a.click();setTimeout(function(){URL.revokeObjectURL(a.href);a.remove();},400);}
  function shade(hex,amt){var n=parseInt(String(hex).replace("#",""),16);if(isNaN(n))return hex;var r=Math.max(0,Math.min(255,(n>>16)+amt)),g=Math.max(0,Math.min(255,((n>>8)&255)+amt)),b=Math.max(0,Math.min(255,(n&255)+amt));return "#"+((1<<24)+(r<<16)+(g<<8)+b).toString(16).slice(1);}

  /* Draw one original character. o: {skin,hair,hairStyle,kit,kit2,shorts,build,height,style:'football'|'fighter',number}
     pose: idle|run|kick|punch|guard|celebrate ; t = animation seconds */
  function drawCharacter(ctx,x,y,s,o,pose,t){
    o=o||{};var skin=o.skin||"#c68642",hair=o.hair||"#1a1a1a",kit=o.kit||"#0a7d4f",kit2=o.kit2||"#ffffff",shorts=o.shorts||"#10243e";
    var build=0.8+((+o.build||50)/100)*0.55, hgt=0.85+((+o.height||50)/100)*0.3;
    var bob=(pose==="run")?Math.abs(Math.sin(t*10))*6*s:(pose==="idle"?Math.sin(t*2)*2*s:0);
    var swing=(pose==="run")?Math.sin(t*10):0;
    ctx.save();ctx.translate(x,y-bob);ctx.scale(s*hgt,s*hgt);
    ctx.lineCap="round";
    function limb(x1,y1,x2,y2,w,col){ctx.strokeStyle=col;ctx.lineWidth=w;ctx.beginPath();ctx.moveTo(x1,y1);ctx.lineTo(x2,y2);ctx.stroke();}
    function circ(cx,cy,r,col){ctx.fillStyle=col;ctx.beginPath();ctx.arc(cx,cy,r,0,7);ctx.fill();}
    /* shadow */
    ctx.fillStyle="rgba(0,0,0,.25)";ctx.beginPath();ctx.ellipse(0,4,42*build,9,0,0,7);ctx.fill();
    var hipY=-92, shoY=-168, headY=-196;
    /* legs */
    var l1=[-14*build,hipY],l2=[14*build,hipY],f1,f2,k1,k2;
    if(pose==="kick"){k1=[-16*build,-52];f1=[-18*build,-6];k2=[34*build,-78];f2=[72*build,-58];}
    else if(pose==="run"){k1=[-14*build+swing*26,-52];f1=[-14*build+swing*44,-8-Math.max(0,swing)*16];k2=[14*build-swing*26,-52];f2=[14*build-swing*44,-8-Math.max(0,-swing)*16];}
    else if(pose==="guard"||pose==="punch"){k1=[-26*build,-50];f1=[-34*build,-4];k2=[24*build,-48];f2=[38*build,-4];}
    else if(pose==="celebrate"){k1=[-16*build,-50];f1=[-20*build,-4];k2=[16*build,-50];f2=[22*build,-4];}
    else{k1=[-15*build,-50];f1=[-17*build,-4];k2=[15*build,-50];f2=[18*build,-4];}
    limb(l1[0],l1[1],k1[0],k1[1],17*build,shorts);limb(k1[0],k1[1],f1[0],f1[1],13*build,skin);
    limb(l2[0],l2[1],k2[0],k2[1],17*build,shorts);limb(k2[0],k2[1],f2[0],f2[1],13*build,skin);
    /* socks + shoes */
    limb(k1[0],k1[1]+14,f1[0],f1[1],13.5*build,kit2);limb(k2[0],k2[1]+14,f2[0],f2[1],13.5*build,kit2);
    ctx.fillStyle="#111";ctx.beginPath();ctx.ellipse(f1[0]+4,f1[1]+2,13,6,0,0,7);ctx.fill();
    ctx.beginPath();ctx.ellipse(f2[0]+4,f2[1]+2,13,6,0,0,7);ctx.fill();
    /* torso kit */
    var tw=34*build;
    ctx.fillStyle=kit;ctx.beginPath();
    ctx.moveTo(-tw,shoY+8);ctx.lineTo(tw,shoY+8);ctx.lineTo(tw-6,hipY+16);ctx.lineTo(-tw+6,hipY+16);ctx.closePath();ctx.fill();
    ctx.fillStyle=kit2;ctx.fillRect(-tw+2,shoY+34,(tw-2)*2,10);
    ctx.fillStyle=shade(kit,-35);ctx.fillRect(-tw+4,hipY+2,(tw-4)*2,14);
    if(o.number){ctx.fillStyle="#fff";ctx.font="800 30px Arial";ctx.textAlign="center";ctx.fillText(String(o.number).slice(0,2),0,shoY+78);}
    /* arms */
    var s1=[-tw+4,shoY+16],s2=[tw-4,shoY+16],h1,h2,e1,e2;
    if(pose==="celebrate"){e1=[-tw-16,shoY-16];h1=[-tw-24,shoY-52];e2=[tw+16,shoY-16];h2=[tw+24,shoY-52];}
    else if(pose==="punch"){e1=[-tw-8,shoY+44];h1=[-tw+2,shoY+20];e2=[tw+30,shoY+22];h2=[tw+66,shoY+16];}
    else if(pose==="guard"){e1=[-tw-10,shoY+46];h1=[-16,shoY+18];e2=[tw+10,shoY+46];h2=[16,shoY+18];}
    else if(pose==="kick"){e1=[-tw-20,shoY+40];h1=[-tw-34,shoY+72];e2=[tw+18,shoY+34];h2=[tw+30,shoY+62];}
    else if(pose==="run"){e1=[-tw-12,shoY+42];h1=[-tw+2+swing*18,shoY+66];e2=[tw+12,shoY+42];h2=[tw-2-swing*18,shoY+66];}
    else{e1=[-tw-12,shoY+44];h1=[-tw-16,shoY+80];e2=[tw+12,shoY+44];h2=[tw+16,shoY+80];}
    limb(s1[0],s1[1],e1[0],e1[1],15*build,kit);limb(e1[0],e1[1],h1[0],h1[1],12*build,skin);
    limb(s2[0],s2[1],e2[0],e2[1],15*build,kit);limb(e2[0],e2[1],h2[0],h2[1],12*build,skin);
    if(o.style==="fighter"){circ(h1[0],h1[1],13,"#c62828");circ(h2[0],h2[1],13,"#c62828");}
    else{circ(h1[0],h1[1],8,skin);circ(h2[0],h2[1],8,skin);}
    /* neck + head */
    ctx.fillStyle=skin;ctx.fillRect(-8,shoY-14,16,20);
    circ(0,headY,27,skin);
    ctx.fillStyle="rgba(0,0,0,.75)";circ(-9,headY+2,3,"rgba(0,0,0,.8)");circ(9,headY+2,3,"rgba(0,0,0,.8)");
    ctx.strokeStyle="rgba(0,0,0,.55)";ctx.lineWidth=2.4;ctx.beginPath();ctx.arc(0,headY+9,8,0.15*Math.PI,0.85*Math.PI);ctx.stroke();
    /* hair styles */
    ctx.fillStyle=hair;
    var hs=o.hairStyle||"short";
    if(hs==="short"){ctx.beginPath();ctx.arc(0,headY-4,27,Math.PI,0);ctx.fill();ctx.fillRect(-27,headY-10,54,8);}
    else if(hs==="spiky"){for(var i=-2;i<=2;i++){ctx.beginPath();ctx.moveTo(i*11-8,headY-16);ctx.lineTo(i*11,headY-46-Math.abs(i)*-4);ctx.lineTo(i*11+8,headY-16);ctx.closePath();ctx.fill();}ctx.beginPath();ctx.arc(0,headY-6,26,Math.PI,0);ctx.fill();}
    else if(hs==="long"){ctx.fillRect(-30,headY-24,14,86);ctx.fillRect(16,headY-24,14,86);ctx.beginPath();ctx.arc(0,headY-4,28,Math.PI,0);ctx.fill();}
    else if(hs==="mohawk"){ctx.fillRect(-6,headY-52,12,34);ctx.beginPath();ctx.arc(0,headY-8,24,Math.PI,0);ctx.fill();}
    else if(hs==="cap"){ctx.fillStyle=kit;ctx.beginPath();ctx.arc(0,headY-6,28,Math.PI,0);ctx.fill();ctx.fillRect(-4,headY-12,42,7);}
    /* bald = nothing */
    /* ball */
    if(o.style!=="fighter"&&(pose==="kick"||pose==="idle")){
      var bx=pose==="kick"?f2[0]+34:f2[0]+30,by=pose==="kick"?f2[1]-16:-16;
      circ(bx,by,17,"#ffffff");ctx.strokeStyle="#222";ctx.lineWidth=2;ctx.beginPath();ctx.arc(bx,by,17,0,7);ctx.stroke();
      circ(bx,by,6,"#222");circ(bx-11,by-8,4,"#222");circ(bx+11,by-8,4,"#222");circ(bx-10,by+10,4,"#222");circ(bx+10,by+10,4,"#222");
    }
    ctx.restore();
  }

  function drawScene(ctx,w,h,scene,effects,t){
    var g;
    if(scene==="arena"){g=ctx.createLinearGradient(0,0,0,h);g.addColorStop(0,"#1a0533");g.addColorStop(.65,"#3b0f5e");g.addColorStop(1,"#12041f");}
    else if(scene==="neon"){g=ctx.createLinearGradient(0,0,0,h);g.addColorStop(0,"#02131f");g.addColorStop(.7,"#06304a");g.addColorStop(1,"#02131f");}
    else if(scene==="street"){g=ctx.createLinearGradient(0,0,0,h);g.addColorStop(0,"#f7b733");g.addColorStop(.6,"#fc4a1a");g.addColorStop(1,"#5e2129");}
    else{g=ctx.createLinearGradient(0,0,0,h);g.addColorStop(0,"#0b2a4a");g.addColorStop(.55,"#12507e");g.addColorStop(.56,"#1e7d46");g.addColorStop(1,"#145c33");}
    ctx.fillStyle=g;ctx.fillRect(0,0,w,h);
    var i,x,y;
    if(scene==="stadium"||!scene){
      ctx.fillStyle="rgba(255,255,255,.9)";
      for(i=0;i<70;i++){x=(i*97)%w;y=18+((i*53)%(h*0.34));ctx.globalAlpha=.35+((i*7)%60)/100;ctx.beginPath();ctx.arc(x,y,2.4,0,7);ctx.fill();}
      ctx.globalAlpha=1;
      /* floodlights */
      [w*0.08,w*0.92].forEach(function(fx){ctx.fillStyle="#e8f4ff";for(var r=0;r<3;r++)for(var c=0;c<4;c++){ctx.beginPath();ctx.arc(fx+c*14-21,34+r*14,5,0,7);ctx.fill();}});
      /* pitch lines */
      ctx.strokeStyle="rgba(255,255,255,.75)";ctx.lineWidth=4;
      ctx.beginPath();ctx.ellipse(w/2,h*0.86,w*0.20,h*0.10,0,0,7);ctx.stroke();
      ctx.beginPath();ctx.moveTo(0,h*0.86);ctx.lineTo(w,h*0.86);ctx.stroke();
      ctx.strokeRect(w*0.36,h*0.70,w*0.28,h*0.30);
    }else if(scene==="arena"){
      ctx.strokeStyle="rgba(255,80,200,.8)";ctx.lineWidth=5;ctx.strokeRect(w*0.14,h*0.52,w*0.72,h*0.40);
      ctx.strokeStyle="rgba(255,255,255,.5)";ctx.lineWidth=2;
      for(i=0;i<3;i++){ctx.beginPath();ctx.moveTo(w*0.14,h*(0.60+i*0.08));ctx.lineTo(w*0.86,h*(0.60+i*0.08));ctx.stroke();}
      ctx.fillStyle="rgba(255,210,80,.95)";ctx.font="800 "+Math.round(h*0.07)+"px Arial";ctx.textAlign="center";ctx.fillText("★ CHAMPION ARENA ★",w/2,h*0.20);
    }else if(scene==="neon"){
      ctx.strokeStyle="rgba(0,229,255,.55)";ctx.lineWidth=2;
      for(i=0;i<12;i++){ctx.beginPath();ctx.moveTo(w/2+(i-6)*w*0.02,h*0.62);ctx.lineTo(w/2+(i-6)*w*0.16,h);ctx.stroke();}
      for(i=0;i<5;i++){y=h*0.66+i*i*h*0.016;ctx.beginPath();ctx.moveTo(0,y);ctx.lineTo(w,y);ctx.stroke();}
      ctx.fillStyle="rgba(255,0,180,.9)";ctx.beginPath();ctx.arc(w/2,h*0.34,h*0.17,0,7);ctx.fill();
    }else if(scene==="street"){
      ctx.fillStyle="rgba(30,10,20,.85)";
      for(i=0;i<9;i++){var bw=w/9,bh=h*(0.28+((i*37)%30)/100);ctx.fillRect(i*bw+3,h*0.72-bh,bw-6,bh);}
      ctx.fillStyle="#ffd54f";
      for(i=0;i<60;i++){x=(i*83)%w;y=h*0.30+((i*47)%(h*0.36));ctx.fillRect(x,y,5,7);}
      ctx.fillStyle="#2b2b2b";ctx.fillRect(0,h*0.72,w,h*0.28);
      ctx.strokeStyle="#ffd54f";ctx.lineWidth=5;ctx.setLineDash([36,28]);ctx.beginPath();ctx.moveTo(0,h*0.87);ctx.lineTo(w,h*0.87);ctx.stroke();ctx.setLineDash([]);
    }
    if(effects==="confetti"||effects==="sparks"){
      var cols=effects==="confetti"?["#ff5252","#ffd740","#69f0ae","#40c4ff","#e040fb"]:["#fff59d","#ffd740","#ff9100"];
      for(i=0;i<90;i++){x=(i*137+((t||0)*40*(1+(i%3))))%w;y=((i*89)+((t||0)*70))%(h*0.85);ctx.fillStyle=cols[i%cols.length];ctx.save();ctx.translate(x,y);ctx.rotate(i+(t||0)*2);ctx.fillRect(-4,-2,8,4);ctx.restore();}
    }else if(effects==="glow"){
      var rg=ctx.createRadialGradient(w/2,h*0.55,10,w/2,h*0.55,w*0.45);rg.addColorStop(0,"rgba(255,240,170,.55)");rg.addColorStop(1,"rgba(255,240,170,0)");ctx.fillStyle=rg;ctx.fillRect(0,0,w,h);
    }
  }
  return {esc:esc,store:store,load:load,download:download,shade:shade,drawCharacter:drawCharacter,drawScene:drawScene};
})();
