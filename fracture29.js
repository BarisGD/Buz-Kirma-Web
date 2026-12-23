function fracture29(page){
 const replace=(before,after)=>{
 if(!page.includes(before))throw Error('Buz sürümü uyuşmuyor')
 page=page.replace(before,()=>after)
 }
 replace('float arc=a*4.',`float radial=length(local);
 float seed=dot(floor(scar.xyz*37.),vec3(.38,.73,.57));
 float growth=.12+1.08*scar.w;
 float arc=seed+a*4.`)
 replace('float fork=abs(sin(arc+max(0.,r-.2)*5.));',`float forkAt=.085+.09*(1.+sin(seed+a*3.));
 float fork=abs(sin(arc+max(0.,radial-forkAt)*(4.5+sin(a*5.))))+.035;
 float twig=abs(sin(arc-max(0.,radial-forkAt*1.7)*6.4))+.056;
 fork=min(fork,twig);
 r=max(radial,abs(dot(wn,rel))*.28);`)
 replace('(.14+scar.w*.99)*(.83+.17*cos(a*7.))','growth*(.80+.16*cos(a*7.+seed)+.08*sin(a*13.))')
 replace('ice*=1.-strength*.96',`float rim=abs(r-(.085+.25*scar.w)*(.92+.08*sin(9.*a+seed)));
 ice+=vec3(.18,.2,.21)*(1.-smoothstep(.0,.055,rim))*scar.w;
 ice*=1.-strength*.96`)
 replace('const cut=depth*.33*falloff','const cut=depth*(.23+.22*depth)*falloff')
 replace('(.029+.25*depth)','(.029+.36*depth)')
 replace('const m=Math.floor(q.mass*.32)','const m=Math.floor(q.mass*(.21+.2*rand()))')
 replace('g.drops.push({...q,mass:m,bonus:b,shape:3,vy:1.5,vx:-q.vx+1,vz:-q.vz-.65,spin:q.spin+1})',`const a=rand()*Math.PI*2,dx=Math.cos(a),dz=Math.sin(a)
 const vx=q.vx,vz=q.vz,f=m/(q.mass+m)
 q.vx-=dx*f*2.6;q.vz-=dz*f*2.6
 g.drops.push({...q,mass:m,bonus:b,shape:((q.shape||0)+1)%4,vy:1.5,vx:vx+dx*(1-f)*2.6,vz:vz+dz*(1-f)*2.6,spin:(q.spin||0)+1})`)
 replace('const gap=(r-d)*.52',`if(kick>5.1&&g.drops.length<1350){
 const smaller=q.mass<o.mass?q:o
 if(!smaller.split&&smaller.mass>=64&&smaller.t<1)splinter(smaller,live)
 }
 const gap=(r-d)*.52`)
 replace('function strike(i,t){',`const frostCount=160,frostXYZ=new Float32Array(frostCount*3),frostVelocity=new Float32Array(frostCount*3),frostAge=new Float32Array(frostCount)
 const frostGeo=new T.BufferGeometry()
 frostGeo.setAttribute('position',new T.BufferAttribute(frostXYZ,3))
 const frostCloud=new T.Points(frostGeo,new T.ShaderMaterial({
 transparent:true,depthWrite:false,uniforms:{screenScale:{value:1}},
 vertexShader:'attribute float life;varying float fade;uniform float screenScale;void main(){fade=life;vec4 p=modelViewMatrix*vec4(position,1.);gl_Position=projectionMatrix*p;gl_PointSize=clamp(screenScale*(.06+.14*(1.-life))/max(.35,-p.z),1.,70.);}',
 fragmentShader:'varying float fade;void main(){float soft=1.-smoothstep(.04,.5,length(gl_PointCoord-.5));gl_FragColor=vec4(.89,.97,1.,soft*soft*fade*.5);}' }))
 frostGeo.setAttribute('life',new T.BufferAttribute(frostAge,1))
 frostCloud.frustumCulled=false;frostCloud.visible=false;scene.add(frostCloud)
 let dustIndex=0
 function iceDust(broke){
 for(let j=0;j<(broke?46:14);j++){
 const i=dustIndex++%frostCount
 impact.toArray(frostXYZ,i*3)
 const v=new V(rand()-.5,rand()*.94,rand()-.5).addScaledVector(surfaceNormal,.35+rand()).multiplyScalar(broke?1.7:.84)
 v.toArray(frostVelocity,i*3);frostAge[i]=1
 }
 frostCloud.visible=true
 }
 function driftDust(dt){
 if(!frostCloud.visible)return
 frostCloud.visible=false
 for(let i=0;i<frostCount;i++){
 if(frostAge[i]<=0)continue
 frostCloud.visible=true
 frostAge[i]=Math.max(0,frostAge[i]-dt*1.9)
 for(let j=3*i;j<3*i+3;j++){frostXYZ[j]+=dt*frostVelocity[j];frostVelocity[j]*=Math.exp(-dt*2)}
 frostVelocity[i*3+1]-=dt*1.35
 }
 frostCloud.material.uniforms.screenScale.value=innerHeight
 frostGeo.attributes.position.needsUpdate=frostGeo.attributes.life.needsUpdate=true
 }
 function strike(i,t){`)
 replace('bits=bits.filter(({m,v})','driftDust(dt);bits=bits.filter(({m,v})')
 replace('if(broke)iceSound(2,1,.94)','iceDust(broke);if(broke)iceSound(2,.93+rand()*.12,.94);else if(g.dents[i]<=55)iceSound(2,1.5+.23*rand(),.18)')
 replace('recoil=broke?.012:.0035','recoil=broke?.012:.0035+Math.min(.005,power(activeTool())*.000065)')
 replace("+' ×'+rates[ore(i)]+'　'+(g.dents[i]??130)", "+' ×'+rates[ore(i)]+(g.dents[i]<=45?'　Kopmak üzere　':g.dents[i]?'　Çatladı　':'　')+(g.dents[i]??130)")
 return page
}