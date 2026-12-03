'use client';

import { Canvas, useFrame } from '@react-three/fiber';
import { useRef } from 'react';
import * as THREE from 'three';

function SmokePlane() {
  const material = useRef<THREE.ShaderMaterial>(null);
  useFrame(({ clock }) => {
    if (material.current) material.current.uniforms.uTime.value = clock.getElapsedTime();
  });
  return <mesh position={[0, 0, 0]} scale={[3.2, 2.2, 1]}>
    <planeGeometry args={[1, 1, 1, 1]} />
    <shaderMaterial ref={material} transparent depthWrite={false} uniforms={{ uTime: { value: 0 } }} vertexShader={`varying vec2 vUv; void main(){vUv=uv;gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.0);}`} fragmentShader={`
      precision highp float; varying vec2 vUv; uniform float uTime;
      float hash(vec2 p){return fract(sin(dot(p,vec2(127.1,311.7)))*43758.5453);}
      float noise(vec2 p){vec2 i=floor(p),f=fract(p);f=f*f*(3.0-2.0*f);return mix(mix(hash(i),hash(i+vec2(1.,0.)),f.x),mix(hash(i+vec2(0.,1.)),hash(i+vec2(1.,1.)),f.x),f.y);}
      float fbm(vec2 p){float v=0.,a=.5;for(int i=0;i<5;i++){v+=a*noise(p);p*=2.03;a*=.5;}return v;}
      void main(){vec2 uv=vUv;float rise=uTime*.075;vec2 p=uv*vec2(3.2,2.0);p.x+=sin(uv.y*5.0+uTime*.28)*.12;p.y-=rise;float n=fbm(p*2.2+vec2(0.,-uTime*.13));float plume=fbm(p*1.25+vec2(n*.8,-uTime*.08));float center=1.0-smoothstep(.05,.52,abs(uv.x-.5+sin(uv.y*5.0+uTime*.2)*.035));float base=smoothstep(.02,.42,uv.y)*(1.0-smoothstep(.68,1.0,uv.y));float density=smoothstep(.43,.82,plume+n*.28)*center*base;float alpha=density*.32;vec3 smoke=mix(vec3(.34,.32,.29),vec3(.82,.75,.63),plume);gl_FragColor=vec4(smoke,alpha);}
    `} />
  </mesh>;
}

export default function SmokeCanvas() {
  return <div className="smoke-layer" aria-hidden="true"><Canvas dpr={[1, 1.5]} camera={{ position: [0, 0, 3], fov: 50 }} gl={{ alpha: true, antialias: true }}><SmokePlane /></Canvas></div>;
}
