import React, { useEffect, useRef, useState } from 'react'
import gsap from 'gsap'

export default function Purple() {
    const textRef = useRef()
    const globeRef = useRef()
    const onlineRef = useRef()
    const socialRef = useRef()
    const frontRockRef = useRef()
    const containerRef = useRef()
    const berryblur = useRef()
    const [screenSize, setScreenSize] = useState({
        width: typeof window !== 'undefined' ? window.innerWidth : 1024,
        height: typeof window !== 'undefined' ? window.innerHeight : 768
    })

    useEffect(() => {
        const handleResize = () => {
            setScreenSize({
                width: window.innerWidth,
                height: window.innerHeight
            })
        }

        window.addEventListener('resize', handleResize)
        return () => window.removeEventListener('resize', handleResize)
    }, [])

    useEffect(() => {
        const tl = gsap.timeline();
        
        // Responsive values based on screen size
        const isMobile = screenSize.width < 640;
        const isTablet = screenSize.width >= 640 && screenSize.width < 768;
        const isSmallMobile = screenSize.width < 475;
        const slideDistance = isSmallMobile ? 60 : (isMobile ? 80 : (isTablet ? 120 : 150));
        const floatDistance = isSmallMobile ? 5 : (isMobile ? 8 : (isTablet ? 12 : 15));
        const initialY = screenSize.height < 600 ? 300 : 500;

        // 1. Initial State: Items ko hide aur right side me position karo
        gsap.set([socialRef.current, globeRef.current, onlineRef.current], {
            opacity: 0,
            x: slideDistance
        });
        gsap.set(textRef.current, { opacity: 0, scale: 0.8 });
        gsap.set(frontRockRef.current, { y: initialY, opacity: 0 });

        // 2. ENTRY ANIMATION
        // Front Rock: Neeche se smoothly upar aana
        tl.to(frontRockRef.current, {
            y: 0,
            opacity: 1,
            duration: 1.2,
            ease: "power4.out"
        });

        // Icons: Right se slide hokar apni jagah aana
        tl.to([socialRef.current, globeRef.current, onlineRef.current], {
            x: 0,
            opacity: 1,
            duration: 1,
            stagger: 0.15,
            ease: "power2.out"
        }, "-=0.8");

        // STARNEXT Text: Fade in animation
        tl.to(textRef.current, {
            opacity: 0.05,
            scale: 1,
            duration: 1.5,
            ease: "power2.out"
        }, "-=1");

        // --- INFINITE FLOATING ANIMATIONS ---
        gsap.to(globeRef.current, {
            y: -floatDistance,
            rotation: 5,
            duration: 3,
            repeat: -1,
            yoyo: true,
            ease: "sine.inOut"
        });

        // 1. Initial State: Screen ke bahar rakho
        const berryX = isSmallMobile ? 150 : 200;
        gsap.set(berryblur.current, { x: berryX, opacity: 0 });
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
                    y: -floatDistance, // Subtle vertical float
                    duration: 4,
                    repeat: -1,
                    yoyo: true,
                    ease: "sine.inOut"
                });
            }
        });

        gsap.to(onlineRef.current, {
            y: floatDistance - 3,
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
    }, [screenSize])

    // --- MOUSE MOVE EFFECT (Parallax) ---
    useEffect(() => {
        const handleMouseMove = (e) => {
            const { clientX, clientY } = e;
            const centerX = screenSize.width / 2;
            const centerY = screenSize.height / 2;
            
            // Responsive sensitivity based on screen size
            const isMobile = screenSize.width < 640;
            const isTablet = screenSize.width >= 640 && screenSize.width < 768;
            const isSmallMobile = screenSize.width < 475;
            const sensitivity = isSmallMobile ? 150 : (isMobile ? 100 : (isTablet ? 75 : 50));
            const rockSensitivity = isSmallMobile ? -150 : (isMobile ? -120 : (isTablet ? -100 : -80));

            const moveX = (clientX - centerX) / sensitivity;
            const moveY = (clientY - centerY) / sensitivity;
            const rockMoveX = (clientX - centerX) / rockSensitivity;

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

        // Only add mouse move listener on desktop/tablet
        if (screenSize.width >= 768) {
            window.addEventListener('mousemove', handleMouseMove);
        }
        return () => window.removeEventListener('mousemove', handleMouseMove);
    }, [screenSize]);

    return (
        <div ref={containerRef} className='flex absolute top-0 left-0 items-center justify-center overflow-hidden w-full h-screen font-["Montserrat"] pointer-events-none'>
            {/* Background Big Text */}
            <h1 ref={textRef} className='whitespace-nowrap absolute text-white font-bold top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 text-[15rem] xl:text-[13rem] lg:text-[11rem] md:text-[9rem] sm:text-[7rem] xs:text-[5rem] select-none leading-none'>
                STARNEXT
            </h1>

            {/* Icons Group */}
            <div className='absolute z-10 top-1/2 left-1/2 -translate-y-1/2 -translate-x-1/2'>
                <img 
                    ref={globeRef} 
                    src='/programing.png' 
                    className='absolute z-20 rounded-2xl -left-40 xl:-left-36 lg:-left-32 md:-left-28 sm:-left-24 xs:-left-20 h-30 xl:h-28 lg:h-26 md:h-24 sm:h-20 xs:h-16 object-contain' 
                    alt="Programming" 
                />
                <img 
                    ref={socialRef} 
                    src='/coding.png' 
                    className='h-90 w-50 xl:h-80 xl:w-44 lg:h-70 lg:w-38 md:h-60 md:w-32 sm:h-48 sm:w-28 xs:h-36 xs:w-20 object-contain' 
                    alt="Coding" 
                />
                <img 
                    ref={onlineRef} 
                    src='/software.png' 
                    className='absolute z-20 rounded-2xl bottom-0 -right-30 xl:-right-28 lg:-right-26 md:-right-24 sm:-right-20 xs:-right-16 h-30 xl:h-28 lg:h-26 md:h-24 sm:h-20 xs:h-16 object-contain' 
                    alt="Software" 
                />
            </div>

            {/* Blurred Decorative Element */}
            <img 
                ref={berryblur} 
                src="/berry-blur.png" 
                className='absolute blur-xs left-[75%] xl:left-[72%] lg:left-[70%] md:left-[68%] sm:left-[65%] xs:left-[60%] h-10 xl:h-9 lg:h-8 md:h-7 sm:h-6 xs:h-5 top-1/5 md:top-1/4 object-contain' 
                alt="Decorative" 
            />

            {/* Foreground Rock */}
            <img
                ref={frontRockRef}
                src='/front-rock-2.png'
                className='saturate-100 brightness-60 absolute scale-140 xl:scale-130 lg:scale-120 md:scale-110 sm:scale-95 xs:scale-80 bottom-0 pointer-events-auto w-full max-w-none object-cover'
                alt="Front Rock"
            />
        </div>
    )
}