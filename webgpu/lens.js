const rad=Math.PI/180
// Match the original walk camera. Off-axis framing keeps verticals parallel.
export function setLens(camera,w,h,desired,orbit){
  const aspect=w/h
  const limit=2*Math.atan(Math.tan(54*rad)*Math.min(1,aspect))/rad
  const horizontal=aspect<1?desired*limit/124:desired
  camera.aspect=aspect
  camera.fov=orbit?Math.min(96,54/Math.min(1,aspect)):
    Math.min(108,2*Math.atan(Math.tan(horizontal*rad/2)/aspect)/rad)
  if(orbit)camera.clearViewOffset()
  else camera.setViewOffset(w,h,0,h*.085,w,h)
  return Math.round(2*Math.atan(Math.tan(camera.fov*rad/2)*aspect)/rad)
}

// Keep some headroom for the multisampled scene and the photo buffers.
export function pixelRatio(mode,w,h,dpr){
  const [scale,limit]=mode==='fast'?[1,2200000]:
    mode==='fine'?[2,6200000]:[Math.min(1.65,Math.max(dpr,1.25)),4000000]
  return Math.min(scale,Math.sqrt(limit/(w*h)))
}
