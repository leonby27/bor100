import initial from './default.json' with {type:'json'}

// Absolute window dimensions and furniture offsets remain relative to 01V.
// This keeps older JSON exports readable when the shared layout changes.
export const defaults=initial.poses
export function samePose(a,b){
 return a===b||!!(a&&b&&a.length===b.length&&a.every((v,i)=>v===b[i]))
}
export function sameLayout(a,b=defaults){
 return Object.keys(a).length===Object.keys(b).length&&Object.keys(a).every(id=>samePose(a[id],b[id]))
}
export function restored(state,ids,base=defaults){
 const next={...state}
 for(const id of ids){
  if(base[id])next[id]=base[id]
  else delete next[id]
 }
 return next
}
