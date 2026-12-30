// Use the RAF timestamp as the clock. Carry the fractional remainder forward
// so e.g. a 144 Hz display does not turn a 60 Hz target into a 48 Hz limit.
export class FrameBudget {
  constructor(){this.reset()}
  reset(){
    this.last=null
    this.next=0
    this.rate=0
    this.lastMotion=-Infinity
    this.lastChange=null
    this.slow=0
    this.scale=1
    this.idleFrames=0
    this.motionFrames=0
  }
  plan(now,{dirty,moving,animated,adaptive}){
    if(moving)this.lastMotion=now
    const active=now-this.lastMotion<230
    if(this.lastChange===null||dirty||moving)this.lastChange=now
    // At rest only the slow wind and water change. Allow a second at 30 Hz
    // for the scene to settle, then halve the number of GPU submissions.
    const rate=active?60:now-this.lastChange<1200?30:15
    if(rate!==this.rate){
      this.next=now
      this.rate=rate
      this.idleFrames=0
    }
    if(!dirty&&now+.6<this.next)return null
    const interval=1000/rate
    this.next=Math.max(this.next+interval,now+interval*.5)
    if(dirty)this.next=now+interval
    const elapsed=this.last===null?0:Math.max(0,now-this.last)
    this.last=now

    // One small step only after sustained missed frames. Don't resize targets
    // on every keystroke or in response to a single shader compilation.
    const before=this.scale
    if(!active||!adaptive||dirty){
      this.slow=0
      this.scale=1
    }else if(moving&&elapsed>0){
      this.slow=Math.max(0,this.slow+Math.min(elapsed,50)-20)
      if(this.slow>=140)this.scale=.87
    }
    if(dirty||active||before!==this.scale)this.idleFrames=0
    const index=this.idleFrames++
    // Only on overloaded devices, reuse the previous reflection on alternate
    // motion frames. Always refresh on a jump, resolution change or stop.
    if(!moving||dirty||before!==this.scale)this.motionFrames=0
    const alternate=moving&&this.motionFrames++%2===1
    const skipMirror=alternate&&this.scale<1
    return {
      dt:moving&&!elapsed?1/60:Math.min(.09,elapsed/1000),
      scale:this.scale,active,
      // Blurred floor and TV reflections can reuse one frame on a turn.
      soft:!adaptive||!alternate,
      reflections:!skipMirror&&index%4===0,
      contact:index%2===0,
      keepGoing:active||animated
    }
  }
}
