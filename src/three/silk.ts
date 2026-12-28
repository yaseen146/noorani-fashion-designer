// Fold height and displaced surface normals share the same coordinate system.
export const vertexShader = `
uniform float time,offsetX,offsetY;
varying vec3 surfaceNormal;
varying vec2 tex;
vec3 surface(vec2 p){
  float u=p.x+offsetX;
  float v=p.y+offsetY;
  float drape=v+.38*sin(2.7*u+time*.55)+.23*u*u;
  float phase=9.*drape+1.3*sin(u*3.-time)+time;
  float height=.13*sin(phase)+.046*sin(phase*1.96+.5*u)+.012*cos(phase*3.8);
  return vec3(p.x*3.,p.y+height*.16,height);
}
void main(){
  vec2 p=position.xy;
  vec3 cloth=surface(p);
  vec3 tangent=surface(p+vec2(.002,0.))-cloth;
  vec3 bitangent=surface(p+vec2(0.,.002))-cloth;
  surfaceNormal=normalize(cross(tangent,bitangent));
  tex=uv;
  gl_Position=vec4(cloth.x/3.,cloth.y,cloth.z,1.);
}`
export const fragmentShader = `
varying vec3 surfaceNormal;
varying vec2 tex;
void main(){
  vec3 normal=normalize(surfaceNormal);
  vec3 light=normalize(vec3(-.4,.7,.65));
  float diffuse=.5+.5*dot(normal,light);
  float sheen=pow(max(dot(normal,normalize(light+vec3(0.,0.,1.))),0.),12.);
  vec3 shadow=vec3(.54,.41,.27);
  vec3 silk=mix(shadow,vec3(.99,.97,.93),smoothstep(.1,.96,diffuse));
  silk+=vec3(.18,.16,.12)*sheen;
  float edge=smoothstep(0.,.18,tex.y)*(1.-smoothstep(.72,1.,tex.y));
  gl_FragColor=vec4(silk,edge*.88);
}`
