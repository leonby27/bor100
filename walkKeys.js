export const motionKeys=new Set(['ArrowUp','ArrowDown','ArrowLeft','ArrowRight','KeyW','KeyS','KeyA','KeyD'])

// A browser shortcut (especially Command on macOS) can consume the keyup.
// After a reset only a fresh press may start walking, never an OS repeat.
export function bindWalkKeys({keys,enabled,start,stop,release,signal}){
  const capture={capture:true,signal}
  function interrupt(e){
    if(e.metaKey||e.ctrlKey||e.altKey||['Meta','Control','Alt','Tab','Escape'].includes(e.key))stop()
  }
  window.addEventListener('keydown',interrupt,capture)
  window.addEventListener('keydown',e=>{
    if(e.defaultPrevented||e.metaKey||e.ctrlKey||e.altKey||e.isComposing||document.hidden||!enabled())return
    if(e.target.isContentEditable||e.target.matches?.('input,textarea,select'))return
    const moving=motionKeys.has(e.code)
    if(!moving&&e.code!=='ShiftLeft'&&e.code!=='ShiftRight')return
    if(moving)e.preventDefault()
    if(e.repeat||keys.has(e.code))return
    keys.add(e.code)
    if(moving)start()
  },{signal})
  window.addEventListener('keyup',e=>{
    if(keys.has(e.code))release(e)
  },capture)
  for(const type of ['blur','pagehide','contextmenu'])window.addEventListener(type,stop,{signal})
  for(const type of ['visibilitychange','fullscreenchange','pointerlockchange','freeze'])document.addEventListener(type,stop,{signal})
  document.addEventListener('focusin',e=>{
    if(e.target.isContentEditable||e.target.matches('input,textarea,select,dialog,summary'))stop()
  },{signal})
}

// Camera rotation in radians, independent of pixel density and house width.
export function lookDelta(dx,dy,width){
  const scale=2.6/Math.max(350,width)
  return [dx*scale,-dy*scale]
}
