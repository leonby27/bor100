import * as T from 'three'
export function groundMaps(root){
 foliage(root)
 const textures={}
 for(let {material:m} of root.children){
   let k=m.name
   if(k!=='grass'&&k!=='gravel')continue
   if(!textures[k]){
     let size=512,a=new Uint8Array(size*size*4),seed=32
     for(let i=0;i<size*size;i++){
       let x=i%size/size*Math.PI*2,y=Math.floor(i/size)/size*Math.PI*2
       seed=(1664525*seed+1013904223)>>>0
       let w=seed/4294967296,s=k==='grass'?159+70*w+7*Math.sin(2*y+Math.cos(x*3))+6*Math.sin(6*x+Math.sin(7*y))*Math.sin(9*y):122+w*133
       a.set([s,s,s,255],i*4)
     }
     let t=textures[k]=new T.DataTexture(a,size,size)
     t.wrapS=t.wrapT=T.RepeatWrapping;t.magFilter=T.LinearFilter;t.minFilter=T.LinearMipmapLinearFilter;t.generateMipmaps=true;t.anisotropy=4;t.needsUpdate=true
   }
   m.map=textures[k]
 }
}

// Crossed sprays of leaves for the real-time view. Exchange files use solid crowns.
function foliage(root){
 const data=root.userData.clusters
 if(!data?.length)return
 let seed=762
 const rnd=()=>((seed=Math.imul(seed,1664525)+1013904223>>>0)/4294967296)
 const canvas=document.createElement('canvas')
 canvas.width=canvas.height=256
 const ctx=canvas.getContext('2d')
 for(let j=0;j<68;j++){
   let t=j*2.39,r=95*Math.sqrt(rnd()),x=128+r*Math.sin(t),y=128+r*Math.cos(t)
   for(let i=0;i<42;i++){
     let a=rnd()*Math.PI*2,l=Math.sqrt(rnd())*26
     let b=.34+.66*rnd()
     ctx.fillStyle='rgb('+Math.round(250*b)+','+Math.round(250*b)+','+Math.round(222*b)+')'
     ctx.beginPath();ctx.ellipse(x+Math.sin(a)*l,y+Math.cos(a)*l,2+rnd()*3,1+rnd()*2,-a,0,Math.PI*2);ctx.fill()
   }
 }
 const map=new T.CanvasTexture(canvas);map.colorSpace=T.SRGBColorSpace
 const mat=new T.MeshStandardMaterial({map,alphaTest:.32,side:T.DoubleSide,roughness:1})
 const sprays=new T.InstancedMesh(new T.PlaneGeometry(),mat,data.length*4)
 const tmp=new T.Object3D()
 let i=0
 for(let {X,y,Z,s,k,c,a} of data){
   let col=new T.Color(c).multiplyScalar(1.38)
   for(let j=0;j<4;j++){
     tmp.position.set(X,y,Z)
     tmp.rotation.set(j===3?-1.49:(rnd()-.5)*.8,a+j*Math.PI/3,0,'YXZ')
     tmp.scale.set(s*2.65,s*(j===3?1:k)*2.65,1)
     tmp.updateMatrix();sprays.setMatrixAt(i,tmp.matrix);sprays.setColorAt(i++,col)
   }
 }
 sprays.castShadow=sprays.receiveShadow=true
 sprays.name='Foliage';root.add(sprays)
}
