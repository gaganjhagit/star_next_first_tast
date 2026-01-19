"use client";
import { useRef, useEffect, useMemo } from 'react';
import { Canvas, useLoader, useThree, useFrame } from '@react-three/fiber';
import * as THREE from 'three';
import gsap from 'gsap';
import './TransitionMaterial';

function Scene({ activeIndex }) {
  const materialRef = useRef();
  const { viewport } = useThree();
  const lastIndex = useRef(activeIndex);

  // Load textures once
  const [t1, t2, t3, t4, disp] = useLoader(THREE.TextureLoader, [
    '/blue-rock.jpg',
    '/green-rock.jpg',
    '/purple-rock.jpg',
    '/yellow-rock.jpg',
    '/transition.png'
  ]);

  // Memoize the texture array to prevent re-renders
  const textures = useMemo(() => [t1, t2, t3, t4], [t1, t2, t3, t4]);

  // Set up displacement wrapping once
  useEffect(() => {
    if (disp) {
      disp.wrapS = disp.wrapT = THREE.RepeatWrapping;
    }
  }, [disp]);

  // Handle high-frequency uniform updates
  useFrame((state) => {
    if (materialRef.current) {
      materialRef.current.uTime = state.clock.elapsedTime;
    }
  });

  // Handle Transition Logic
  useEffect(() => {
    const mat = materialRef.current;
    if (!mat) return;

    // Set textures and random seed for the new transition
    mat.uTex1 = textures[lastIndex.current];
    mat.uTex2 = textures[activeIndex];
    mat.uDisplacement = disp;
    mat.uSeed = Math.random();

    // Clean animation trigger
    const animation = gsap.fromTo(mat,
      { uProgress: 0 },
      {
        uProgress: 1,
        duration: 1.5,
        ease: "power2.inOut",
        onComplete: () => {
          lastIndex.current = activeIndex;
        }
      }
    );

    return () => animation.kill(); // Cleanup if index changes mid-animation
  }, [activeIndex, textures, disp]);

  return (
    <mesh scale={[viewport.width, viewport.height, 1]}>
      <planeGeometry args={[1, 1]} />
      <transitionMaterial ref={materialRef} transparent />
    </mesh>
  );
}

export default function BackgroundCanvas({ activeIndex }) {
  return (
    <div className="fixed inset-0 -z-10 pointer-events-none">
      <Canvas 
        camera={{ position: [0, 0, 1] }}
        gl={{ antialias: true, powerPreference: "high-performance" }}
      >
        <Scene activeIndex={activeIndex} />
      </Canvas>
    </div>
  );
}