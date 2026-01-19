import * as THREE from 'three';
import { shaderMaterial } from '@react-three/drei';
import { extend } from '@react-three/fiber';

const TransitionMaterial = shaderMaterial(
  { 
    uProgress: 0, 
    uTime: 0, 
    uSeed: Math.random(), // Har baar naya seed
    uTex1: null, 
    uTex2: null, 
    uDisplacement: null 
  },
  // Vertex Shader
  `varying vec2 vUv;
   void main() { 
     vUv = uv; 
     gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0); 
   }`,
  // Fragment Shader
  `uniform float uProgress;
   uniform float uTime;
   uniform float uSeed;
   uniform sampler2D uTex1;
   uniform sampler2D uTex2;
   uniform sampler2D uDisplacement;
   varying vec2 vUv;

   // Function to rotate coordinates based on seed
   vec2 rotate(vec2 v, float a) {
     float s = sin(a);
     float c = cos(a);
     mat2 m = mat2(c, -s, s, c);
     return m * v;
   }

   void main() {
     float intensity = sin(uProgress * 3.14159265);

     // Seed based rotation aur scaling taaki har baar noise alag dikhe
     vec2 rotatedUv = rotate(vUv, uSeed * 6.28); 
     
     // Movement logic with randomness
     vec2 movement = fract(vec2(uTime * 0.05 + uSeed, uTime * 0.04 - uSeed));
     vec2 reverseMovement = fract(vec2(uTime * -0.02 - uSeed, uTime * -0.05 + uSeed));

     vec4 pattern1 = texture2D(uDisplacement, rotatedUv + movement);
     vec4 pattern2 = texture2D(uDisplacement, rotatedUv + reverseMovement);

     // Combined offsets (intensity control ensures static start/end)
     vec2 offset = (pattern1.rg + pattern2.rg - 1.0) * (0.2 * intensity); 
     
     // Randomizing the transition edge based on seed
     float noise = (pattern1.r * uSeed + pattern2.g * (1.0 - uSeed)) * 0.5;
     float p = smoothstep(0.0, 1.0, (uProgress * 1.3 - noise * 0.3));

     vec2 flowUv = vUv + offset;
     
     vec4 t1 = texture2D(uTex1, flowUv);
     vec4 t2 = texture2D(uTex2, flowUv);

     gl_FragColor = mix(t1, t2, p);
   }`
);

extend({ TransitionMaterial });
export default TransitionMaterial;