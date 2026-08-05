'use client';

import { useLayoutEffect, useRef } from 'react';
import SplitType from 'split-type';
import { gsap, ScrollTrigger } from '@/lib/gsap';
import { isLoaderDone, LOADER_DONE_EVENT } from '@/lib/loader';

gsap.registerPlugin(ScrollTrigger);

/** `immediate` plays the reveal once on mount instead of scrubbing with scroll -
 * use for text that's already visible in the first viewport on load. */
export function useTextReveal(delay = 0, immediate = false) {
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
        });

        if (immediate) {
            const play = () => {
                gsap.to(split.chars, {
                    opacity: 1,
                    filter: 'blur(0px)',
                    yPercent: 0,
                    stagger: {
                        each: 0.03,
                    },
                    duration: 1,
                    ease: 'power2.out',
                    delay,
                });
            };

            // The boot loader overlay covers the first paint - starting the reveal
            // before it clears means it finishes unseen behind the curtain.
            if (isLoaderDone()) {
                play();
            } else {
                window.addEventListener(LOADER_DONE_EVENT, play, { once: true });
            }

            return () => {
                window.removeEventListener(LOADER_DONE_EVENT, play);
                split.revert();
            };
        }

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
    }, [delay, immediate]);

    return ref;
}