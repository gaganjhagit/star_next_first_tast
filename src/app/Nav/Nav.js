import React, { useEffect, useRef, useState } from 'react'
import gsap from 'gsap'

function Nav({ onNext, onPrev, activeIndex }) {
    const subtitleRef = useRef()
    const descRef = useRef()
    const linksRef = useRef([]) // Multiple links ke liye array ref
    const [prevIndex, setPrevIndex] = useState(activeIndex)

    const navData = [
        {
            subtitle: "best digital marketing in uttrakhand",
            description: "with the years of experiance in digital and development industry startnext softech delivering, fulfilling, and achieving thier costomers dream and needs.",
            btnColor: "bg-lime-400"
        },
        {
            subtitle: "Expert Social Media Strategies",
            description: "helping brands dominate the digital landscape with engaging content and data-driven marketing solutions.",
            btnColor: "bg-green-500"
        },
        {
            subtitle: "Creative Web Development",
            description: "building high-end, editorial websites that focus on user experience and brand storytelling.",
            btnColor: "bg-purple-600"
        },
        {
            subtitle: "Visual Excellence & UI/UX",
            description: "crafting unique visual identities and interactive digital experiences for modern brands.",
            btnColor: "bg-yellow-500"
        }
    ];

    useEffect(() => {
        // Direction logic: 1 for Next, -1 for Prev
        const isNext = activeIndex > prevIndex || (prevIndex === 3 && activeIndex === 0);
        const direction = isNext ? 1 : -1;

        const tl = gsap.timeline();

        // 1. Middle Texts Animation (Slide Out & In)
        tl.to([subtitleRef.current, descRef.current], {
            x: -100 * direction,
            opacity: 0,
            duration: 0.3,
            ease: "power2.in",
            onComplete: () => {
                gsap.set([subtitleRef.current, descRef.current], { x: 100 * direction });
                setPrevIndex(activeIndex);
            }
        });

        tl.to([subtitleRef.current, descRef.current], {
            x: 0,
            opacity: 1,
            duration: 0.6,
            ease: "power2.out"
        });

        // 2. Bottom Links Animation (Staggered Slide Up)
        // Har baar jab index change ho, links niche se upar aayenge
        tl.fromTo(linksRef.current, 
            { y: 20, opacity: 0 },
            { y: 0, opacity: 1, duration: 0.5, stagger: 0.1, ease: "power2.out" },
            "-=0.4" // Text animation ke khatam hone se thoda pehle shuru hoga
        );

    }, [activeIndex]);

    const current = navData[activeIndex];

    return (
        <div className='w-full h-screen z-30 top-0 left-0 fixed pointer-events-none font-["chivo_mono"] '>

            {/* Previous Arrow */}
            <div onClick={onPrev} className='flex items-center justify-center cursor-pointer z-10 top-1/2 -translate-y-1/2 rounded-full absolute left-5 pointer-events-auto'>
                <img src='/arrow.png' className='h-10 previos -rotate-180 hover:scale-110' alt="prev" />
            </div>

            {/* Next Arrow */}
            <div onClick={onNext} className='flex items-center justify-center cursor-pointer z-10 top-1/2 -translate-y-1/2 rounded-full absolute right-5 pointer-events-auto'>
                <img src='/arrow.png' className='h-10 rotate-0 next hover:scale-110' alt="next" />
            </div>

            <div className='absolute flex items-center w-full px-50 top-1/2 -translate-y-1/2 justify-between' >
                <div className='flex flex-col items-start gap-10'>
                    <p ref={subtitleRef} className='text-left text-xs text-[#aaaaaa] uppercase w-50'>
                        {current.subtitle}
                    </p>

                    <div className={`${current.btnColor} rounded-tl-xl font-medium text-white rounded-br-xl h-10 w-30 flex items-center justify-center uppercase pointer-events-auto cursor-pointer transition-colors duration-500`}>
                        Call Now
                    </div>
                </div>

                <p ref={descRef} className='text-right uppercase w-50 text-xs text-[#aaaaaa]'>
                    {current.description}
                </p>
            </div>

            {/* Bottom Links (Animated with Stagger) */}
            <div className='absolute flex flex-col items-start gap-2 bottom-10 px-50 pointer-events-auto' >
                {['digital marketing', 'website development', 'social media', 'graphics and video editings'].map((link, i) => (
                    <a 
                        key={link}
                        ref={el => linksRef.current[i] = el} // Array Ref setup
                        href='#' 
                        className='uppercase text-[#aaaaaa] hover:text-[#ffffff] text-[10px]'
                    >
                        {link}
                    </a>
                ))}
            </div>
        </div>
    )
}

export default Nav;