import {InstancedMesh,Matrix4,Color,PlaneGeometry,Vector3} from 'three'

// Match the curved, textured sprays in garden/finish.js with eight triangles
// instead of eighteen. Only use these for the forest beyond the walkable plot.
function forestCard(columns=2){
  const card=new PlaneGeometry(1,1,columns,2)
  const {position,normal}=card.attributes
  const n=new Vector3()
  for(let i=0;i<position.count;i++){
    const x=position.getX(i),y=position.getY(i)
    position.setZ(i,-.38*(x*x+y*y))
    n.set(2*x,2*y,.63).normalize()
    normal.setXYZ(i,n.x,n.y,n.z)
  }
  return card
}

// Frustum culling is per InstancedMesh. Split the largest plot-wide batches
// once so each camera (including reflections and shadows) culls independently.
export function partitionGarden(plot){
  const distant=[],simple=forestCard(),moving=forestCard(1)
  const transform=new Matrix4(),tint=new Color()
  for(const source of [...plot.children]){
    if(!source.isInstancedMesh||!['Foliage','Understory','Blooms','Pebbles'].includes(source.name))continue
    const sprays=source.name==='Foliage'&&source.material.map
    const cells=new Map()
    for(let i=0;i<source.count;i++){
      const data=source.instanceMatrix.array
      const x=data[i*16+12],z=data[i*16+14]
      const far=!!sprays&&(Math.abs(x)>40||Math.abs(z)>45)
      const size=far?64:sprays?36:26
      const key=[far,Math.floor(x/size),Math.floor(z/size)].join('/')
      if(!cells.has(key))cells.set(key,{far,ids:[]})
      cells.get(key).ids.push(i)
    }
    for(const {far,ids} of cells.values()){
      // A common matrix layout avoids one shader variant per visible cell size.
      const cell=new InstancedMesh(source.geometry,source.material,Math.max(1001,ids.length))
      cell.count=ids.length
      cell.name=source.name
      cell.castShadow=source.castShadow
      cell.receiveShadow=source.receiveShadow
      cell.renderOrder=source.renderOrder
      ids.forEach((id,j)=>{
        source.getMatrixAt(id,transform)
        cell.setMatrixAt(j,transform)
        if(source.instanceColor){
          source.getColorAt(id,tint)
          cell.setColorAt(j,tint)
        }
      })
      cell.computeBoundingSphere()
      cell.boundingSphere.radius+=.25 // allow for maximum breeze
      if(far)distant.push([cell,source.geometry])
      plot.add(cell)
    }
    plot.remove(source)
    source.dispose()
  }
  // Keep the original silhouettes nearby. Only the distant perimeter
  // uses four triangles per spray during interaction.
  let current=null
  return (detailed,motion=false)=>{
    const next=motion?moving:detailed?null:simple
    if(current===next)return
    current=next
    for(const [cell,original] of distant)cell.geometry=next??original
  }
}
