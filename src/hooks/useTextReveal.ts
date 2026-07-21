'use client';

import { useLayoutEffect, useRef } from 'react';
import SplitType from 'split-type';
import { gsap, ScrollTrigger } from '@/lib/gsap';

gsap.registerPlugin(ScrollTrigger);

export function useTextReveal(delay=0) {
    const ref = useRef<HTMLDivElement | null>(null);

    useLayoutEffect(() => {
        const el = ref.current;
        if (!el) return;

        const split = new SplitType(el, {
            types: 'chars',
        });

        gsap.set(split.chars, {
            opacity: 0,
            filter: 'blur(18px)',
            yPercent: 30,
            willChange: 'transform, filter, opacity',
            delay
        });

        const tl = gsap.timeline({
            scrollTrigger: {
                trigger: el,
                start: 'top 80%',
                end: 'bottom 45%',
                scrub: true,
            },
            delay
        });

        tl.to(split.chars, {
            opacity: 1,
            filter: 'blur(0px)',
            yPercent: 0,
            stagger: {
                each: 0.03,
            },
            ease: 'none',
            delay
        });

        return () => {
            split.revert();
            ScrollTrigger.getAll().forEach((t) => t.kill());
        };
    }, [delay]);

    return ref;
}