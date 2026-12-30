import {ensureCatalogue} from './house108/interior.js'
import {stage} from './house108/stage.js'
import {applied} from './house108/placement.js'
import {decode} from './house108/lighting/decode.js'

// Share the decoded vertex data between visits. Texture objects themselves
// belong to the renderer and are released when switching views.
const lights={
 '108':()=>import('./house108/lighting/indirect.js'),
 '36':()=>import('./house108/lighting/starter-indirect.js'),
 left:()=>import('./house108/lighting/left-indirect.js'),
 right:()=>import('./house108/lighting/right-indirect.js')
}
const empty={
 '108':()=>import('./house108/lighting/shell.js'),
 '36':()=>import('./house108/lighting/starter-shell.js'),
 left:()=>import('./house108/lighting/left-shell.js'),
 right:()=>import('./house108/lighting/right-shell.js')
}
export const assets={}
let base,neutral
export async function sceneAssets(){
 base??=Promise.all([import('./lighting/materials.js'),import('./garden/surfaces.js'),lights[stage]()])
  .then(([indoor,outdoor,light])=>{
   assets.textures={...outdoor.default,...indoor.default}
   assets.light=decode(light.default)
  }).catch(e=>{base=null;throw e})
 // A deep link into the walk bypasses the plan, which normally restores saved edits.
 ensureCatalogue()
 if(Object.keys(applied).length){
  neutral??=empty[stage]().then(({default:data})=>{
   assets.shell=Object.fromEntries(Object.entries(data).map(([key,v])=>[key,decode(v)]))
  }).catch(e=>{neutral=null;throw e})
 }
 await Promise.all([base,neutral])
}
