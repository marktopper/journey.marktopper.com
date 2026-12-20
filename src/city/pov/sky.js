import * as T from 'three';

// Directional sky so the sun stays over the same bank as the road turns.
export function sky() {
  const material = new T.ShaderMaterial({
    side: T.BackSide,
    depthWrite: false,
    uniforms: { night: { value: 0 } },
    vertexShader: `
      varying vec3 ray;
      void main(){
        ray=position;
        gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);
      }`,
    fragmentShader: `
      varying vec3 ray;
      uniform float night;
      float hash(vec2 p){return fract(sin(dot(p,vec2(71.1,13.7)))*4375.32);}
      void main(){
        vec3 dir=normalize(ray);
        float h=max(dir.y,0.);
        float d=distance(dir,normalize(vec3(.32,.213,-1.)));
        vec3 sunset=mix(vec3(1.,.62,.35),vec3(.87,.33,.41),smoothstep(.0,.32,h));
        sunset=mix(sunset,vec3(.22,.15,.41),smoothstep(.17,.61,h));
        vec3 dusk=mix(vec3(.42,.28,.53),vec3(.053,.046,.18),smoothstep(.0,.5,h));
        vec3 c=mix(sunset,dusk,night);
        vec2 uv=vec2(atan(dir.x,-dir.z),h);
        vec2 band=floor(uv*vec2(4.,65.));
        float w=fract(uv.x*4.);
        float streak=step(.73,hash(band))*step(abs(w-.5),.03+.42*hash(band+3.));
        c+=streak*vec3(.12,.12,.08)*(1.-night*.7)*smoothstep(.04,.25,h);
        vec2 star=uv*90.;
        c+=step(.985,hash(floor(star)))*step(length(fract(star)-.5),.085)*night;
        c+=mix(vec3(.5,.4,.06),vec3(.15,.16,.28),night)*exp(-d*7.);
        float disk=mix(.086,.045,night);
        c=mix(c,mix(vec3(1.,.96,.68),vec3(.97,.92,.82),night),1.-smoothstep(disk,disk+.002,d));
        gl_FragColor=vec4(c,1.);
      }`,
  });
  const dome = new T.Mesh(new T.SphereGeometry(145, 32, 16), material);
  dome.renderOrder = -2;
  return dome;
}
