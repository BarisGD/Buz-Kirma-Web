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
.replace("addArt('Lodge',scene,0,0,-5.6)", "const hutX=5,hutZ=-3;addArt('Lodge',scene,hutX,0,hutZ-5.6)")
.replaceAll(',-1.27,1.71,-',',hutX-1.27,1.71,hutZ-')
.replace(',-1.27,1.38,-4.09',',hutX-1.27,1.38,hutZ-4.09')
.replace('Math.abs(x)<3&&z<=-4&&z>=-7','Math.abs(x-hutX)<3&&z<=hutZ-4&&z>=hutZ-7')
.replace('Math.abs(x)<2.65&&z< -3.48&&z> -7.1','Math.abs(x-hutX)<2.65&&z<hutZ-3.48&&z>hutZ-7.1')
.replace('t=-pos.z-4.05','t=hutZ-pos.z-4.05')
.replace('Math.abs(pos.x+v.x*t/v.z)','Math.abs(pos.x-hutX+v.x*t/v.z)')
.replace('pos.set(0,1.55,-2.35)','pos.set(hutX,1.55,hutZ-2.35)')
.replaceAll('pos.x,pos.z+4.05','pos.x-hutX,pos.z-hutZ+4.05')
.replace('</html>','<link rel="stylesheet" href="./cabin.css?v=9"><script src="./cabin.js?v=9"></script></html>')
}
