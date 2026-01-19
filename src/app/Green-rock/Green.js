import React, { useEffect, useRef } from 'react'
import gsap from 'gsap'

export default function Green() {
  const textRef = useRef()
  const globeRef = useRef()
  const onlineRef = useRef()
  const socialRef = useRef() 
  const frontRockRef = useRef()
  const containerRef = useRef() 

  useEffect(() => {
    // --- ENTRY ANIMATION ---
    const tl = gsap.timeline();

    // 1. Initial State: Hide items and set slide start position
    gsap.set([socialRef.current, globeRef.current, onlineRef.current], { 
      opacity: 0, 
      x: 150 
    });
    gsap.set(textRef.current, { opacity: 0, scale: 0.8 });
    gsap.set(frontRockRef.current, { y: 500, opacity: 0 });

    // 2. Front Rock: Sliding up from the bottom
    tl.to(frontRockRef.current, {
      y: 0,
      opacity: 1,
      duration: 1.2,
      ease: "power4.out"
    });

    // 3. Middle Elements: Sliding in from the right
    tl.to([socialRef.current, globeRef.current, onlineRef.current], {
      x: 0,
      opacity: 1,
      duration: 1,
      stagger: 0.15,
      ease: "power2.out"
    }, "-=0.8");

    // 4. Background Text: Fading in smoothly
    tl.to(textRef.current, {
      opacity: 0.05,
      scale: 1,
      duration: 1.5,
      ease: "power2.out"
    }, "-=1");

    // --- INFINITE FLOATING ANIMATIONS ---
    gsap.to(globeRef.current, {
      y: -15,
      rotation: 5,
      duration: 3,
      repeat: -1,
      yoyo: true,
      ease: "sine.inOut"
    });

    gsap.to(onlineRef.current, {
      y: 12,
      rotation: -3,
      duration: 3.5,
      repeat: -1,
      yoyo: true,
      ease: "sine.inOut",
      delay: 0.5
    });

    gsap.to(textRef.current, {
      xPercent: 5,
      duration: 5,
      repeat: -1,
      yoyo: true,
      ease: "sine.inOut"
    });

    return () => tl.kill(); // Cleanup
  }, [])

  // --- MOUSE MOVE EFFECT (Parallax) ---
  useEffect(() => {
    const handleMouseMove = (e) => {
      const { clientX, clientY } = e;
      const centerX = window.innerWidth / 2;
      const centerY = window.innerHeight / 2;

      const moveX = (clientX - centerX) / 50;
      const moveY = (clientY - centerY) / 50;
      const rockMoveX = (clientX - centerX) / -80;

      gsap.to(socialRef.current, {
        x: moveX,
        y: moveY,
        duration: 1,
        ease: "power2.out"
      });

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
    <div ref={containerRef} className='flex absolute top-0 left-0 items-center justify-center overflow-hidden w-full h-screen font-["Montserrat"] pointer-events-none'>
      {/* Background Hero Text */}
      <h1 ref={textRef} className='whitespace-nowrap absolute text-white font-bold top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 text-[15rem] select-none'>
        STARNEXT
      </h1>

      {/* Floating Center Content */}
      <div className='absolute z-10 top-1/2 left-1/2 -translate-y-1/2 -translate-x-1/2'>
        <img ref={globeRef} src='/social-globe.png' className='absolute z-20 rounded-2xl -left-40 h-30' alt="Social Globe" />
        <img ref={socialRef} src='/social.png' className='h-80 w-50' alt="Social Main" />
        <img ref={onlineRef} src='/online.png' className='absolute z-20 rounded-2xl bottom-0 -right-30 h-30' alt="Online Badge" />
      </div>

      {/* Foreground Parallax Rock */}
      <img 
        ref={frontRockRef} 
        src='/front-rock.png' 
        className='blur-[3px] saturate-50 absolute scale-140 bottom-[-100px] pointer-events-auto' 
        alt="Front Rock"
      />
    </div>
  )
}