import * as T from 'three'
// The sun subtends a finite angle. Estimate blocker distance in the orthographic
// shadow map before filtering so a chair leg stays sharp where it meets the floor.
export const sunFilter=T.ShaderChunk.shadowmap_pars_fragment.replace(
  /#elif defined\( SHADOWMAP_TYPE_PCF_SOFT \)[\s\S]*?(?=#elif defined\( SHADOWMAP_TYPE_VSM \))/,
  `#elif defined( SHADOWMAP_TYPE_PCF_SOFT )
    vec2 stepUV=1./shadowMapSize;
    float phase=6.283*fract(52.982*fract(dot(gl_FragCoord.xy,vec2(.06711,.005837))));
    vec2 dir=vec2(cos(phase),sin(phase));
    mat2 rot=mat2(-.73737,.67549,-.67549,-.73737);
    float gap=0.;
    float blockers=0.;
    for(int i=0;i<7;i++){
      vec2 uv=shadowCoord.xy+dir*stepUV*(float(i)+.25);
      float delta=shadowCoord.z-unpackRGBAToDepth(texture2D(shadowMap,uv));
      if(delta>.0015){gap+=delta;blockers++;}
      dir=rot*dir;
    }
    float radius=clamp(.98+gap/max(1.,blockers)*108.,1.,7.);
    shadow=0.;
    for(int i=0;i<20;i++){
      float r=radius*sqrt((float(i)+.5)/20.);
      shadow+=texture2DCompare(shadowMap,shadowCoord.xy+stepUV*dir*r,shadowCoord.z-r*.000095);
      dir=rot*dir;
    }
    shadow*=.05;
  `)
