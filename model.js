import * as THREE from 'three'
import {OrbitControls} from 'three/addons/controls/OrbitControls.js'
import {GLTFExporter} from 'three/addons/exporters/GLTFExporter.js'
import {walls,items} from './geometry.js'
export function model(roof=false,furn=true,cut=true,walk=null){
 const house=new THREE.Group(), mats={}, geometries={}
 house.scale.setScalar(.01)
 house.name='Бор 100'
 const layers=['Основание','Стены и проёмы','Кровля','Обстановка'].map(name=>{let g=new THREE.Group();g.name=name;house.add(g);return g})
 let current=0
 const dark=0x32383b,white=0xf5f2ea,timber=0xcc9965,linen=0xe6dfd0,green=0x889781
 function box(x,z,y,w,l,h,c=white,round=0){
 if(w<=0||l<=0||h<=0)return
 let mat=mats[c]??=new THREE.MeshStandardMaterial({color:c,roughness:.84,transparent:c===0x98c6d9,opacity:c===0x98c6d9?.44:1})
 let geo=geometries[round]??=(round?new THREE.CylinderGeometry(.5,.5,1,24):new THREE.BoxGeometry())
 let b=new THREE.Mesh(geo,mat)
 b.scale.set(w,h,l);b.position.set(x+w/2-625,y+h/2,z+l/2-400);b.castShadow=b.receiveShadow=!mat.transparent
 layers[current].add(b);return b}
 box(0,0,-28,1250,800,26,0x948a7e)
 for(let i=0;i<40;i++)box(0,i*20,-2,1250,20,2,[0xe4c7a2,0xe9d0af,0xe5ccab][i%3])
 box(355,30,0,625,270,1,0xcacbc6);box(985,30,0,235,165,1,0xcacbc6)
 current=1;walls.forEach(([axis,start,at,end,t,holes],id)=>{
 let a=start,H=roof||!cut?280:116
 function part(x,w,base,top,c,offset=0,d=t){
 if(top<=base||base>=H||w<=0)return
 let y=Math.min(top,H)-base
 let q=axis=='x'?[x,at+offset,base,w,d,y]:[at+offset,x,base,d,w,y]
 box(...q,c)
 if(c===white&&id<4){
 let row=[-1.6,t,-1.6,t][id]
 part(x,w,base,top,timber,row,1.6)
 for(let i=x+2;i<x+w;i+=14)part(i,1,base,top,0x996c44,row+(row<0?-.3:1.55),.45)}
 if(c===white&&top>=H){q[2]=H;q[5]=1.4;box(...q,dark)}
 }
 for(let [x,w,s,h,type] of [...holes,[end,0]]){
 part(a,x-a,0,H,white);a=x+w;if(!w)break
 part(x,w,0,s,white);part(x,w,s+h,H,white)
 if(!type||type=='patio'){
 if(walk && type==='patio'){
 for(let a of [x,x+2*w/3])part(a,w/3,s,s+h,0x98c6d9,14,2)
 }else part(x,w,s,s+h,0x98c6d9,14,2)
 part(x,w,s,s+6,dark,10,10);part(x,w,s+h-6,s+h,dark,10,10)
 let n=w>220?3:w>100?2:1
 for(let j=0;j<=n;j++)part(x+(w-6)*j/n,6,s,s+h,dark,10,10)
 }else if(walk){
 const edge=id===0?dark:0xb78a60
 for(let side of [-1,1]){
 const offset=side<0?-1.5:t
 for(let j of [x-6,x+w-2])part(j,8,0,h+6,edge,offset,1.5)
 part(x+2,w-4,h-2,h+6,edge,offset,1.5)
 }
 for(let j of [x,x+w-2])part(j,2,0,h,edge)
 part(x,w,h-2,h,edge)
 }else if(id===0)part(x,w,0,h,0x605447,12,7)
 }})
 current=2;if(roof){
 let ang=26*Math.PI/180
 for(let i of [-1,1]){
 let slope=440/Math.cos(ang)
 let slab=box(-40,400+i*220-slope/2,280+180*Math.tan(ang),1330,slope,12,dark)
 slab.rotation.x=i*ang
 for(let j=0;j<26;j++){
 let rib=box(-6+j*50,400+i*220-slope/2,280+180*Math.tan(ang)+10,2.2,slope,4,0x41494b)
 rib.rotation.x=i*ang
 }
 for(let j=0;j<29;j++){
 let z=i===1?400+j*14:400-(j+1)*14
 let height=Math.max(0,Math.tan(ang)*(400-j*14))
 for(let a of [-1.6,1250])box(a,z,280,1.6,14,height,timber)
 }
 let tri=new THREE.Shape();tri.moveTo(-400,280);tri.lineTo(0,280+400*Math.tan(ang));tri.lineTo(400,280);tri.closePath()
 let wall=new THREE.Mesh(new THREE.ExtrudeGeometry(tri,{depth:28,bevelEnabled:false}),mats[timber]);wall.rotation.y=Math.PI/2;wall.position.x=i<0?-625:597;wall.castShadow=true;layers[2].add(wall)
 }}
 current=3;if(furn)for(let [k,x,z,w,l,a] of items){
 let b=(y,h,c,r=0)=>box(x,z,y,w,l,h,c,r)
 if(k=='rug'){if(!walk)b(0,2,0xc9bead)}
 else if(k=='plant'){b(1,38,0xc08d62,1);for(let i=0;i<8;i++){let f=box(x+w*.28,z+l*.33,31,w*.45,l*.35,36+(i%3)*8,i%2?0x688552:0x526138,1);f.rotation.order='YXZ';f.rotation.y=i*2.39;f.rotation.x=.24+i/8;f.position.x+=Math.sin(i*2.39)*w*.28;f.position.z+=Math.cos(i*2.39)*l*.28}}
 else if(k=='bed'||k=='child'){
 b(2,34,timber);b(36,18,white)
 if(k=='bed'){box(x+71,z,54,w-71,l,7,green);box(x+14,z+9,54,38,67,13);box(x+14,z+85,54,38,67,13)}
 else{box(x,z+61,54,w,l-61,7,0xd19c7a);box(x+10,z+9,54,w-20,34,11)}}
 else if(k=='sofa'){b(0,40,linen);box(x+(a==90?0:w-18),z,40,18,l,43,0xcfc4b4);for(let v of [z,z+l-14])box(x,v,40,w,14,21,linen);for(let j=0;j<3;j++)box(x+(a==90?18:0),z+15+j*(l-28)/3,40,w-18,(l-28)/3-2,9,0xefe9dc)}
 else if(['desk','chair','coffee','table','bench'].includes(k)){
 let y=k=='desk'||k=='table'?71:40;b(y,6,k=='chair'?0xd9ba98:timber,k=='coffee'||k=='table'?1:0)
 for(let i of [.21,.79])for(let j of [.21,.79])box(x+w*i-2,z+l*j-2,0,4,4,y,0x725440)
 if(k=='chair'){let q=box(x,z+l/2-2,46,w,4,38,timber);q.rotation.y=-a*Math.PI/180||0;q.position.z+=Math.cos((a||0)*Math.PI/180)*l*.43;q.position.x-=Math.sin((a||0)*Math.PI/180)*w*.43}
 if(k=='desk')box(x+32,z+9,77,64,5,39,dark)}
 else if(k=='tank'||k=='toilet')b(0,k=='tank'?145:42,white,1)
 else if(k=='shower'){b(0,6,white);box(x+w-2,z,7,2,l,170,0x98c6d9)}
 else if(k=='tv'){b(0,38,timber);box(x+5,z+15,46,6,l-30,85,dark)}
 else if(k=='cab'||k=='fridge')b(1,roof||!cut?210:103,k=='cab'?0xd4b997:0xbfc6c3)
 else if(k=='night')b(0,44,timber)
 else{b(1,83,0xddd4c6);b(84,5,white)
 if(k=='counter')box(x+6,z+32,89,47,63,2,dark)
 if(k=='kitchen')box(x+19,z+9,89,69,40,2,0x879a9d)}
 }
 if(walk)walk({house,layers,box})
 return house
}
export async function glb(){let obj=model(true,true,false);return new GLTFExporter().parseAsync(obj,{binary:true})}
export function display(container,state,report){
 const renderer=new THREE.WebGLRenderer({antialias:true,alpha:true,preserveDrawingBuffer:true}),canvas=renderer.domElement
 renderer.setPixelRatio(Math.min(window.devicePixelRatio,2));container.replaceChildren(canvas)
 renderer.shadowMap.enabled=true;renderer.shadowMap.type=THREE.PCFSoftShadowMap
 let scene=new THREE.Scene(),camera=new THREE.OrthographicCamera(-9,9,7,-7,.1,150)
 let obj=model(state.roof,state.furn,state.cut)
 scene.add(obj,new THREE.HemisphereLight(0xfffaff,0xffeee0,2.1))
 let sun=new THREE.DirectionalLight(0xfff1df,2.12);sun.position.set(-5,12,7);sun.castShadow=true;sun.shadow.mapSize.set(2048,2048)
 Object.assign(sun.shadow.camera,{left:-11,right:11,top:11,bottom:-11,near:.1,far:47});sun.shadow.normalBias=.018;scene.add(sun)
 let plane=new THREE.Mesh(new THREE.PlaneGeometry(90,90),new THREE.ShadowMaterial({opacity:.12}));plane.rotation.x=-Math.PI/2;plane.position.y=-.29;plane.receiveShadow=true;scene.add(plane)
 let ctl=new OrbitControls(camera,canvas);ctl.maxPolarAngle=1.53;ctl.minZoom=.42;ctl.maxZoom=5
 function draw(){renderer.render(scene,camera);report(camera.zoom)}
 function home(){camera.position.set(8,state.roof?8:21,16);ctl.target.set(0,state.roof?1.7:.6,0);camera.zoom=1;camera.updateProjectionMatrix();ctl.update();draw()}
 function fit(){let w=container.clientWidth,h=container.clientHeight,r=w/h,d=Math.max(15.8/r,state.roof?11:13.6)/2;Object.assign(camera,{top:d,bottom:-d,left:-d*r,right:d*r});camera.updateProjectionMatrix();renderer.setSize(w,h);draw()}
 ctl.addEventListener('change',draw);let obs=new ResizeObserver(fit);obs.observe(container);home();fit()
 return {home,scale(f){camera.zoom=Math.min(5,Math.max(.42,camera.zoom*f));camera.updateProjectionMatrix();draw()},dispose(){obs.disconnect();ctl.dispose();scene.traverse(o=>{o.geometry?.dispose();o.material?.dispose()});sun.shadow.dispose();renderer.dispose()}}
}
