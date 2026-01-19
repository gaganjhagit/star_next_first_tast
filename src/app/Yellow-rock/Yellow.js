import React, { useEffect, useRef } from 'react'
import gsap from 'gsap'

export default function Yellow() {
    const textRef = useRef()
    const globeRef = useRef()
    const onlineRef = useRef()
    const socialRef = useRef()
    const frontRockRef = useRef()
    const cameraRef = useRef()
    const containerRef = useRef()

    useEffect(() => {
        const tl = gsap.timeline();

        // 1. Initial State: Sabko hide aur position set karo
        gsap.set([socialRef.current, globeRef.current, onlineRef.current, cameraRef.current], { 
            opacity: 0, 
            x: 150 
        });
        gsap.set(textRef.current, { opacity: 0, scale: 0.8 });
        gsap.set(frontRockRef.current, { y: 500, opacity: 0 });

        // 2. ENTRY ANIMATION
        // Front Rock: Neeche se upar
        tl.to(frontRockRef.current, {
            y: 0,
            opacity: 1,
            duration: 1.2,
            ease: "power4.out"
        });

        // Floating Items: Side se slide hokar aana
        tl.to([socialRef.current, globeRef.current, onlineRef.current, cameraRef.current], {
            x: 0,
            opacity: 1,
            duration: 1,
            stagger: 0.1,
            ease: "power2.out"
        }, "-=0.8");

        // Background Text: Fade in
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

        gsap.to(cameraRef.current, {
            x: "+=30",
            duration: 4,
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

        return () => tl.kill();
    }, [])

    // --- MOUSE MOVE EFFECT ---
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
            <h1 ref={textRef} className='whitespace-nowrap uppercase absolute text-white font-bold top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 text-[15rem] select-none'>
                Starnext
            </h1>

            <div className='absolute z-20 top-1/2 left-1/2 -translate-y-1/2 -translate-x-1/2'>
                <img ref={globeRef} src='/production.png' className='absolute z-20 rounded-2xl -left-40 h-30' alt="Production" />
                <img ref={socialRef} src='/gimble.png' className='h-90 w-60' alt="Gimble" />
                <img ref={onlineRef} src='/graphic.png' className='absolute z-20 rounded-2xl bottom-0 -right-30 h-30' alt="Graphic" />
            </div>

            <img ref={cameraRef} src="/camera.png" className='absolute blur-[1px] left-[50%] h-30 top-20' alt="Camera" />

            <img 
                ref={frontRockRef} 
                src='/front-rock-4.png'
                className='blur-[2px] saturate-100 brightness-60 z-20 absolute scale-120 bottom-0 pointer-events-auto' 
                alt="Front Rock"
            />
        </div>
    )
}