import React, { useEffect, useRef } from 'react'
import gsap from 'gsap'

function Blue() {
  const berryRollRef = useRef()
  const berryFloatRef = useRef()
  const textRef = useRef()
  const frontRockRef = useRef()
  const logoRef = useRef()
  const containerRef = useRef()
  const berryblur = useRef()

  useEffect(() => {
    // Ek hi timeline mein saari entry animations
    const tl = gsap.timeline();

    // 1. Initial State: Sabko hide karo taaki "jerk" na dikhe
    gsap.set([logoRef.current, berryFloatRef.current, berryRollRef.current], { opacity: 0, x: 100 });
    gsap.set(textRef.current, { opacity: 0, scale: 0.8 });
    gsap.set(frontRockRef.current, { y: 500, opacity: 0 });

    // 2. Front Rock Animation: Neeche se upar aana
    tl.to(frontRockRef.current, {
      y: 0,
      opacity: 1,
      duration: 1.2,
      ease: "power4.out"
    });

    // 3. Floating Items Sliding Entry: Side se slide hokar aana
    // Stagger use karne se items ek ke baad ek aayenge
    tl.to([logoRef.current, berryFloatRef.current, berryRollRef.current], {
      x: 0,
      opacity: 1,
      duration: 1,
      stagger: 0.15,
      ease: "power2.out"
    }, "-=0.8"); // Rock ke khatam hone se thoda pehle shuru hoga

    // 4. Background Text Fade-in
    tl.to(textRef.current, {
      opacity: 0.05,
      scale: 1,
      duration: 1.5,
      ease: "power2.out"
    }, "-=1");

    // --- INFINITE LOOPS (Floating & Rotating) ---

    // Berry Floating
    gsap.to(berryFloatRef.current, {
      x: "+=40",
      duration: 4,
      repeat: -1,
      yoyo: true,
      ease: "sine.inOut"
    });

    // Berry Rolling
    gsap.to(berryRollRef.current, {
      rotation: 360,
      duration: 25,
      ease: 'linear',
      repeat: -1
    });

    // 1. Initial State: Screen ke bahar rakho
    gsap.set(berryblur.current, { x: 200, opacity: 0 });
    // 2. ENTRY: Side se slide-in hona
    gsap.to(berryblur.current, {
      x: 0,
      opacity: 1,
      duration: 1.5,
      ease: "power3.out",
      onComplete: () => {
        // 3. IDLE: Slide hone ke baad floating shuru karna
        gsap.to(berryblur.current, {
          x: 20, // Subtle horizontal sway
          y: -15, // Subtle vertical float
          duration: 4,
          repeat: -1,
          yoyo: true,
          ease: "sine.inOut"
        });
      }
    });
    // Text Subtle Sway
    gsap.to(textRef.current, {
      xPercent: 5,
      duration: 5,
      repeat: -1,
      yoyo: true,
      ease: "sine.inOut"
    });

    return () => tl.kill(); // Cleanup on unmount
  }, []);

  // --- MOUSE MOVE EFFECT ---
  useEffect(() => {
    const handleMouseMove = (e) => {
      const { clientX } = e;
      const centerX = window.innerWidth / 2;

      // Rock moves opposite to mouse for parallax feel
      const rockMoveX = (clientX - centerX) / -80;

      gsap.to(frontRockRef.current, {
        x: rockMoveX,
        duration: 1.2,
        ease: "power2.out"
      });
    };

    window.addEventListener('mousemove', handleMouseMove);
    return () => window.removeEventListener('mousemove', handleMouseMove);
  }, []);

  return (
    <div ref={containerRef} className='absolute top-0 left-0 overflow-hidden w-full h-screen font-["Montserrat"] pointer-events-none'>
      {/* Background Big Text */}
      <h1 ref={textRef} className='whitespace-nowrap absolute text-white font-bold top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 text-[15rem] select-none'>
        STARNEXT
      </h1>

      {/* Main Logo */}
      <img ref={logoRef} src='/logo.png' className='h-50 absolute top-1/3 left-1/2 -translate-x-1/2 -translate-y-1/3' alt="Logo" />

      {/* Static blurred berry in far background */}
      <img ref={berryblur} src="/berry-blur.png" className='absolute blur-xs left-[80%] h-10 top-1/4' alt="Berry Blur" />

      {/* Floating berry */}
      <img ref={berryFloatRef} src="/berry-blur.png" className='blur-[2px] absolute left-[30%] top-[30%]' alt="Berry Float" />

      {/* Rotating berry */}
      <img ref={berryRollRef} src="/berry-3.png" className='h-10 absolute left-[70%] top-[15%]' alt="Berry Roll" />

      {/* Foreground Rock (Clickable layer) */}
      <img
        ref={frontRockRef}
        src='/front-rock-3.png'
        className='blur-[3px] saturate-150 absolute scale-140 bottom-0 pointer-events-auto'
        alt="Front Rock"
      />
    </div>
  )
}

export default Blue;