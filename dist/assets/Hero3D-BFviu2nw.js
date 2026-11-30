import{j as r,C as f,r as n,a as v,O as h,T as g,I as x,u as d,b as w,V as u,c as y}from"./three-BYEw6AeT.js";const j="varying vec2 vUv; void main(){ vUv=uv; gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.); }",M=`
uniform sampler2D map; uniform vec2 mouse; uniform float aspect; uniform float scroll;
varying vec2 vUv;
void main(){
  vec4 t = texture2D(map, vUv);
  float l = dot(t.rgb, vec3(.299,.587,.114));
  vec2 p = vUv * vec2(aspect,1.) * 120.;
  float a = .5236; mat2 r = mat2(cos(a),-sin(a),sin(a),cos(a));
  float d = length(fract(r*p) - .5);
  float rad = sqrt(clamp(l*1.15,0.,1.)) * .62;
  float dots = 1. - smoothstep(rad-.07, rad+.07, d);
  float m = distance(vUv*vec2(aspect,1.), mouse*vec2(aspect,1.));
  float reveal = (1. - smoothstep(.0,.2,m)) * (1.-scroll);
  vec3 col = mix(vec3(.92)*dots, t.rgb*.92, reveal);
  gl_FragColor = vec4(col, t.a * (1.-scroll*.8));
}`;function E(){const e=w(y,"/portrait.png"),t=n.useRef(),o=n.useRef(new u(.5,.5)),s=e.image.width/e.image.height,a=n.useMemo(()=>({map:{value:e},mouse:{value:new u(.5,.5)},aspect:{value:s},scroll:{value:0}}),[e,s]);return d(({pointer:c,viewport:i},l)=>{o.current.lerp(new u(c.x*.5+.5,c.y*.5+.5),1-Math.pow(.001,l)),a.mouse.value.copy(o.current);const m=Math.min(window.scrollY/window.innerHeight,1);a.scroll.value=m,t.current.rotation.y=(o.current.x-.5)*.25,t.current.rotation.x=-(o.current.y-.5)*.12,t.current.position.y=m*.8;const p=Math.min(4.2,i.width*.9/s);t.current.scale.set(p*s,p,1)}),r.jsxs("mesh",{ref:t,children:[r.jsx("planeGeometry",{args:[1,1]}),r.jsx("shaderMaterial",{vertexShader:j,fragmentShader:M,uniforms:a,transparent:!0})]})}function U(){const e=n.useRef(),t=n.useMemo(()=>[{geo:new v(.35,3.2,4),pos:[-2.6,-.3,-1.5],spd:.15},{geo:new v(.22,2.2,4),pos:[2.8,.4,-2],spd:.2},{geo:new h(.6),pos:[2.2,-1.4,.2],spd:.35},{geo:new g(2.4,.008,4,6),pos:[0,0,-2.5],spd:.05},{geo:new x(.9,0),pos:[-2.2,1.5,-.8],spd:.25}],[]);return d(({pointer:o,clock:s})=>{const a=s.elapsedTime,c=Math.min(window.scrollY/window.innerHeight,1.5);e.current.children.forEach((i,l)=>{i.rotation.y=a*t[l].spd,i.rotation.x=a*t[l].spd*.4}),e.current.position.x+=(o.x*.5-e.current.position.x)*.04,e.current.position.y+=(o.y*.3+c*1.5-e.current.position.y)*.04}),r.jsx("group",{ref:e,children:t.map((o,s)=>r.jsx("mesh",{geometry:o.geo,position:o.pos,children:r.jsx("meshBasicMaterial",{wireframe:!0,color:"#EAEAEA",transparent:!0,opacity:.22})},s))})}function C(){return r.jsxs(f,{dpr:[1,1.75],camera:{position:[0,0,6],fov:40},gl:{alpha:!0,antialias:!0},children:[r.jsx(U,{}),r.jsx(E,{})]})}export{C as default};
