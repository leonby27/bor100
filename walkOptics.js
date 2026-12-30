import * as T from 'three'

// Screen-space contact shadows supplement the coarse vertex lighting. All
// distances in this pass are metres, independent of the current lens shift.
const vertexShader=`
varying vec2 coord;
void main(){
  coord=uv;
  gl_Position=vec4(position.xy,0.,1.);
}`
const common=`
varying vec2 coord;
uniform sampler2D depthMap;
uniform mat4 invP;
uniform vec2 pixel;
vec3 positionAt(vec2 uv){
  vec4 p=invP*vec4(uv*2.-1.,texture2D(depthMap,uv).r*2.-1.,1.);
  return p.xyz/p.w;
}`
const contact=common+`
vec3 slope(vec2 axis,vec3 p){
  vec3 a=p-positionAt(coord-axis), b=positionAt(coord+axis)-p;
  return abs(a.z)<abs(b.z)?a:b;
}
void main(){
  vec3 p=positionAt(coord);
  if(p.z < -11.){gl_FragColor=vec4(0.);return;}
  vec3 n=normalize(cross(slope(vec2(pixel.x,0.),p),slope(vec2(0.,pixel.y),p)));
  vec2 radius=min(vec2(.26),.125/(-p.z*vec2(invP[0].x,invP[1].y)));
  float theta=6.283*fract(52.982*fract(dot(gl_FragCoord.xy,vec2(.06711,.005837))));
  vec2 dir=vec2(cos(theta),sin(theta));
  float blocked=0.;
  for(int j=0;j<20;j++){
    float s=(float(j)+1.)*.05;
    vec2 uv=coord+floor(dir*radius*s*s/pixel+.5)*pixel;
    vec3 dp=positionAt(uv)-p;
    float d2=dot(dp,dp)+.000004;
    float cosA=max(0.,(dot(n,dp)-.0012)*inversesqrt(d2)-.075);
    blocked+=cosA*max(0.,1.-d2*15.);
    dir=mat2(-.73737,.67549,-.67549,-.73737)*dir;
  }
  gl_FragColor=vec4(min(.84,.152*blocked)*(1.-smoothstep(6.,11.,-p.z)),0.,0.,1.);
}`

// Filter occlusion across surfaces at similar depths. Keep the colour in
// linear HDR until the final pass, including the small highlight diffusion.
const finish=common+`
uniform sampler2D imageMap;
uniform sampler2D contactMap;
void main(){
  float z=positionAt(coord).z;
  float weight=0.,occ=0.;
  for(int y=-1;y<=1;y++)for(int x=-1;x<=1;x++){
    vec2 tap=vec2(x,y);
    vec2 uv=coord+tap*pixel*1.35;
    float w=(1.-.24*dot(tap,tap))/(1.+125.*abs(positionAt(uv).z-z));
    occ+=w*texture2D(contactMap,uv).r;
    weight+=w;
  }
  vec3 c=texture2D(imageMap,coord).rgb;
  float l=dot(c,vec3(.21,.72,.07));
  c*=1.-occ/weight*(.97-.54*smoothstep(.35,1.9,l));
  vec3 haze=.42*textureLod(imageMap,coord,3.).rgb+.58*textureLod(imageMap,coord,5.).rgb;
  c+=.068*max(vec3(0.),haze-.91);
  vec2 edge=coord-.5;
  c*=1.08-.42*dot(edge,edge);
  gl_FragColor=vec4(c,1.);
  #include <tonemapping_fragment>
  #include <colorspace_fragment>
}`

export function walkOptics(){
  const size=new T.Vector2()
  const color=new T.WebGLRenderTarget(1,1,{
    type:T.HalfFloatType,depthTexture:new T.DepthTexture(1,1,T.UnsignedIntType),
    minFilter:T.LinearMipmapLinearFilter,generateMipmaps:true,samples:4
  })
  color.walkPrimary=true
  const ao=new T.WebGLRenderTarget(1,1,{depthBuffer:false,format:T.RedFormat})
  const uniforms={
    depthMap:{value:color.depthTexture},imageMap:{value:color.texture},
    contactMap:{value:ao.texture},invP:{value:new T.Matrix4()},pixel:{value:new T.Vector2()}
  }
  const screen=new T.OrthographicCamera(-1,1,1,-1,0,1)
  const quad=new T.PlaneGeometry(2,2)
  function pass(fragmentShader,toneMapped){
    const material=new T.ShaderMaterial({vertexShader,fragmentShader,uniforms,toneMapped,depthTest:false,depthWrite:false})
    return new T.Mesh(quad,material)
  }
  const shadow=pass(contact,false),composite=pass(finish,true)
  return {
    prepare(renderer,scene,camera){
      // Interior passes target linear HDR instead of the sRGB canvas.
      // Queue both program variants before any doorway can be crossed.
      renderer.compile(scene,camera)
      if(!renderer.extensions.has('EXT_color_buffer_float'))return
      const previous=renderer.getRenderTarget()
      try{
        renderer.setRenderTarget(color)
        renderer.compile(scene,camera)
        renderer.compile(shadow,screen)
      }finally{renderer.setRenderTarget(previous)}
      renderer.compile(composite,screen)
    },
    render(renderer,camera,renderWalk,still){
      if(!renderer.extensions.has('EXT_color_buffer_float'))return renderWalk(renderer,camera,still)
      renderer.getDrawingBufferSize(size)
      if(!size.x||!size.y)return false
      color.setSize(size.x,size.y)
      ao.setSize(size.x,size.y)
      uniforms.pixel.value.set(1/size.x,1/size.y)
      uniforms.invP.value.copy(camera.projectionMatrixInverse)
      renderer.setRenderTarget(color)
      const pond=renderWalk(renderer,camera,still)
      renderer.setRenderTarget(ao)
      renderer.render(shadow,screen)
      renderer.setRenderTarget(null)
      renderer.render(composite,screen)
      return pond
    },
    dispose(){
      quad.dispose()
      shadow.material.dispose()
      composite.material.dispose()
      ao.dispose()
      color.dispose()
    }
  }
}
