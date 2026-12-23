function reality(page){
return page.replace('let sky=new',`const vista={value:0},frostReady={value:0}
function photo(file,flag){
 const tex=new T.TextureLoader().load(file,()=>{flag.value=1})
 tex.colorSpace=T.SRGBColorSpace
 tex.wrapS=tex.wrapT=T.MirroredRepeatWrapping
 return tex
}
const crystalMap=photo('./crystal.jpg',frostReady)
let sky=new`)
.replace('uniforms:{region:',"uniforms:{peaks:{value:photo('./peaks.jpg',vista)},vista,region:")
.replace('uniform float region;', 'uniform sampler2D peaks;uniform float vista;uniform float region;')
.replace('gl_FragColor=vec4(col,1.);',`vec2 uvPeak=vec2(.5+(.48-atan(-d.x,-d.z))/3.141593,clamp(.13+asin(clamp(d.y,-1.,1.))*1.1,.004,.996));
 vec3 snowPeaks=texture2D(peaks,uvPeak).rgb;
 col=mix(col,snowPeaks,vista*(1.-.78*blizzard)*smoothstep(.02,.85,daylight)*(1.-smoothstep(.69,.86,h)));
 gl_FragColor=vec4(col,1.);`)
.replace('slopes[1].visible=span<43','slopes.forEach(m=>m.visible=false);coast30.visible=false')
.replace('fieldMat.onBeforeCompile=shader=>{',`fieldMat.onBeforeCompile=shader=>{
 shader.uniforms.crystalMap={value:crystalMap}
 shader.uniforms.frostReady=frostReady
 shader.fragmentShader='uniform sampler2D crystalMap;uniform float frostReady;\\n'+shader.fragmentShader`)
.replace('if(scar.w>0.){',`vec3 prism=texture2D(crystalMap,inner*.112+.5).rgb;
 vec3 facet=prism*vec3(.74,.95,1.14)*(.48+.57*sunlight+.19*altitude);
 ice=mix(ice,facet+vec3(.55,.67,.72)*lace+fres*.26,frostReady*.54*(1.-cap*.83));
 if(scar.w>0.){`)
.replace("const woodCabin=addArt('Lodge',scene)",'')
.replace(/;const lodge=woodCabin[^}]+(?=})/,'')
.replace('g.viewAngles=[.48,.248]','g.viewAngles=[.525,.25]')
.replaceAll('yaw=.48;pitch=.248','yaw=.525;pitch=.25')
.replaceAll('pitch=.248;yaw=.48','pitch=.25;yaw=.525')
.replace('yaw=g.viewAngles?.[0]??.48,pitch=g.viewAngles?.[1]??.217','yaw=g.viewAngles?.[0]??.525,pitch=g.viewAngles?.[1]??.25')
.replace('ac,timer,saveOK=true','ac,timer,saveOK=true; if(yaw===.48&&pitch===.248){yaw=.525;pitch=.25}')
.replace("addArt('Lodge',scene,0,0,-5.6)", "const hutX=22,hutZ=-16;addArt('Lodge',scene,hutX,0,hutZ-5.6)")
.replaceAll(',-1.27,1.71,-',',hutX-1.27,1.71,hutZ-')
.replace(',-1.27,1.38,-4.09',',hutX-1.27,1.38,hutZ-4.09')
.replace('Math.abs(x)<3&&z<=-4&&z>=-7','Math.abs(x-hutX)<3&&z<=hutZ-4&&z>=hutZ-7')
.replace('Math.abs(x)<2.65&&z< -3.48&&z> -7.1','Math.abs(x-hutX)<2.65&&z<hutZ-3.48&&z>hutZ-7.1')
.replace('t=-pos.z-4.05','t=hutZ-pos.z-4.05')
.replace('Math.abs(pos.x+v.x*t/v.z)','Math.abs(pos.x-hutX+v.x*t/v.z)')
.replace('pos.set(0,1.55,-2.35)','pos.set(hutX,1.55,hutZ-2.35)')
.replaceAll('pos.x,pos.z+4.05','pos.x-hutX,pos.z-hutZ+4.05')
.replace(/const chips=\[dropBatch,[\s\S]*?\nfunction splinter/,'const chips=[dropBatch]\nfunction splinter')

.replace("function rebuild(t){","// Warp the shared mining grid onto a glacial ridge, keeping saved block IDs.\nfunction ridgeScale(X,Q){\n const u=(X+2+span*.5)/span,v=(Q-edgeCount%2)/span\n const a=u+.018*Math.sin(29*v+9*u),b=v+.017*Math.sin(17*u-21*v)\n function peak(x,z,h,s,w,lean){\n  const i=a-x,j=b-z-lean*i\n  return h-s*Math.max(Math.abs(i),Math.abs(j)*w,.72*(Math.abs(i)+Math.abs(j)*w))\n }\n const ridge=Math.max(peak(-.17,-.14,1.23,2.05,1.02,.32),peak(.20,-.13,1.04,2.35,1.14,-.44),peak(-.34,.14,.78,2.56,1.38,-.2),peak(.04,.21,.78,2.64,1.35,.56),peak(.31,.21,.58,2.3,1.32,-.44),peak(-.18,.34,.47,2.9,1.2,.3))\n const edge=Math.max(Math.abs(a),Math.abs(b),.78*(Math.abs(a)+Math.abs(b)))\n const skirt=.19+.08*Math.cos(28*a+14*b)+.055*Math.sin(31*b)\n return Math.max(.065,Math.min(1.16,Math.max(skirt,ridge)+.04*Math.sin(57*a-31*b)+.03*Math.cos(75*b+42*a)-Math.max(0,edge-.42)*1.55))\n}\nfunction rebuild(t){")
.replace("const n=edgeCount<8?6:edgeCount<13?4:3","const n=edgeCount<8?10:edgeCount<13?6:4")
.replace("cache.set(key,point);return point","point.y=Y===0?-.026:Math.max(.01,Y*ridgeScale(X,Q)+(rng(5)*.094)*Math.min(1,Y/H*4))\n point.x=X+.085*rng(1)+.08*Math.sin(Q*3+Y*.49)\n point.z=Q+.085*rng(3)+.07*Math.sin(X*2.7-Y*.67)\n cache.set(key,point);return point")
.replace("Math.floor((y+h)/2.4)","Math.floor((y+h)/(2.4*ridgeScale(x+dx,z+dz)))")
.replace(" erase(id);g.mined.push(id);"," if(where!==impact)where.y*=ridgeScale(where.x,where.z)\n erase(id);g.mined.push(id);")
.replace("if(scar.w>0.){","float ridgeFrost=smoothstep(.17,.58,wn.y+.26*(billow-.87)+.07*detail);\n ice=mix(ice*vec3(.34,.68,.88),vec3(.94,.98,1.)*(.65+.43*sunlight),ridgeFrost*.94);\n ice+=vec3(.21,.26,.3)*lace;\n if(scar.w>0.){")
.replace("const dropBatch=new T.InstancedMesh(shard,","const iceDice=new T.BoxGeometry(1.55,1.55,1.55)\nconst dropBatch=new T.InstancedMesh(iceDice,")
.replace("const o=chips[q.shape]||dropBatch","const o=dropBatch")
.replace("pebble.scale.set(size*1.26,size*.68,size*(.85+.25*Math.cos(spin)))","pebble.scale.setScalar(size)")
.replace("q.y+size*.55","q.y+size*.775")
.replace("q.t===1?.13:spin,spin,.21*Math.sin(spin)","q.t===1?0:spin,spin,q.t===1?0:.21*Math.sin(spin)")
.replace("let s=(broke?.077:.028)*(.33+rand())","let s=(broke?.095:.068)*(.57+rand())")
.replace("mesh(shard,j%2?snow:0xf7fcff,impact.x,impact.y,impact.z,s,s*1.2,s)","mesh(iceDice,j%2?0x95d5f8:0xf7fcff,impact.x,impact.y,impact.z,s,s,s)")
.replace("m.rotation.x+=dt*8;if(m.position.y>0)return true;","if(!m.landed)m.rotation.x+=dt*8;if(m.position.y>m.scale.x*.775)return true;\n m.position.y=m.scale.x*.775\n if(!m.bounced&&v.y<-.8){m.bounced=true;v.y*=-.26;v.x*=.53;v.z*=.53;return true}\n m.landed=true;m.rotation.x=0;v.set(0,0,0);m.life=(m.life??.68)-dt;if(m.life>0){if(m.life<.23)m.scale.multiplyScalar(Math.max(0,m.life/(m.life+dt)));return true}")
.replace("const center=new V(px(c),k*2.4+1.2,pz(c))","const center=new V(px(c),(k*2.4+1.2)*ridgeScale(px(c),pz(c)),pz(c))")
.replace("const k=Math.floor((q.y+.08)/2.4),h=col(q.x,q.z)","const h=col(q.x,q.z),k=Math.floor((q.y+.08)/(2.4*(height(h)?ridgeScale(q.x,q.z):1)))")
.replace("base=Math.floor(q.y/2.4),c=col(x,z)","c=col(x,z),stepHeight=height(c)?2.4*ridgeScale(x,z):2.4,base=Math.floor(q.y/stepHeight)")
.replace("solid(c,base-1)?base*2.4:0","solid(c,base-1)?base*stepHeight:0")
.replace(/const center=new V\(clamp\(X,-2-span[^]*?(?= point\.y=Y===0\?-\.026:Math\.max)/,'const rng=a=>{let v=Math.sin(x*8.731+y*17.27+z*28.72+a)*4481.87;return v-Math.floor(v)-.5}\n')
.replace("const masses=quotas.map(q=>q*800)","const masses=quotas.map(q=>q*8000)")
.replace("g.originalField?800:","g.originalField?8000:")
.replace("const bags=[100,200,400,800","const bags=[150,300,500,900")
.replace("[10,15,25,40,60,100,200,500,1000,1500,2200,2800,3600,4800]","[1,3,5,8,12,17,24,33,46,65,85,110,150,260]")
.replace("Math.round(damage[l]*(1+g.skills[0]*.1+g.prestige*.1))","Math.round(damage[l]*(10+g.skills[0]+g.prestige))/10")
.replace("(g.dents[i]??130)-power(activeTool())","Math.round(((g.dents[i]??130)-power(activeTool()))*10)/10")
.replace("if(g.dents[i]<=45)for","if(activeTool()>=2&&g.dents[i]<=45)for")
.replace("return period[m]*(1-.08*g.skills[2])","return period[m]*(1-.08*g.skills[2])*(1+4/Math.max(1,m))")
.replace("if(g.cubeVersion!==1)g.left=total()-unit*(g.skip+g.mined.length)","if(g.cubeVersion!==1)g.left=total()-unit*(g.skip+g.mined.length)\nelse if(!g.longCampaign){\n const before=masses.slice(0,g.stage).reduce((s,v)=>s+v,0)/10+total()/10-g.left\n g.legacyGoalCredit=Math.max(0,Math.round(before*9))\n g.left=Math.min(total(),Math.max(0,Math.round(g.left*10)))\n}\ng.longCampaign=true")
.replace("function resetField(){g.cubeVersion=0;","function resetField(){g.cubeVersion=0;g.longCampaign=true;")
.replace("['Buz sat',g.sold,.65]","['Buz sat',g.sold+(g.legacyGoalCredit||0),.65]")
.replace("'DAĞ '+(g.stage+1)+' / 12　•　'","'DAĞ '+(g.stage+1)+' / 12　•　30.000.000 TON　•　'")
.replace("Math.max(1.49,(span+22)/28),wide=Math.max(1.54,(span*.89+19)/21)","Math.max(3.4,(span+22)/28),wide=Math.max(4.2,(span*.89+19)/21)")
.replaceAll("-5-12*(stretch-1)","-6")
.replace("const m=environment[name],rot=rnd()*6.28","if(Math.hypot(x-hutX,z-hutZ+5.6)<9)return;const m=environment[name],rot=rnd()*6.28")
.replace('</html>','<link rel="stylesheet" href="./cabin.css?v=9"><script src="./cabin.js?v=9"></script></html>')
}

