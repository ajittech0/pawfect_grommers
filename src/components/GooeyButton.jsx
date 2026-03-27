import React, { useEffect, useRef } from 'react';
import gsap from 'gsap';
import './GooeyButton.css';
import { Link } from 'react-router-dom';

const GooeyButton = ({ to, children, className = '' }) => {
  const containerRef = useRef(null);

  useEffect(() => {
    const container = containerRef.current;
    if (!container) return;

    const circlesTopLeft = container.querySelectorAll('.circle.top-left');
    const circlesBottomRight = container.querySelectorAll('.circle.bottom-right');
    const effectButton = container.querySelector('.effect-button');

    const btTl = gsap.timeline({ paused: true, timeScale: 2.6 });
    
    // Top Left
    const tl = gsap.timeline();
    tl.to(circlesTopLeft, { duration: 1.2, x: -25, y: -25, scaleY: 2, ease: "power1.inOut" });
    tl.to(circlesTopLeft[0], { duration: 0.1, scale: 0.2, x: '+=6', y: '-=2' });
    tl.to(circlesTopLeft[1], { duration: 0.1, scaleX: 1, scaleY: 0.8, x: '-=10', y: '-=7' }, '-=0.1');
    tl.to(circlesTopLeft[2], { duration: 0.1, scale: 0.2, x: '-=15', y: '+=6' }, '-=0.1');
    tl.to(circlesTopLeft[0], { duration: 1, scale: 0, x: '-=5', y: '-=15', opacity: 0 });
    tl.to(circlesTopLeft[1], { duration: 1, scaleX: 0.4, scaleY: 0.4, x: '-=10', y: '-=10', opacity: 0 }, '-=1');
    tl.to(circlesTopLeft[2], { duration: 1, scale: 0, x: '-=15', y: '+=5', opacity: 0 }, '-=1');

    const tlBt1 = gsap.timeline();
    tlBt1.set(circlesTopLeft, { x: 0, y: 0, rotation: -45 });
    tlBt1.add(tl);

    // Bottom Right
    const tl2 = gsap.timeline();
    tl2.set(circlesBottomRight, { x: 0, y: 0 });
    tl2.to(circlesBottomRight, { duration: 1.1, x: 30, y: 30, ease: "power1.inOut" });
    tl2.to(circlesBottomRight[0], { duration: 0.1, scale: 0.2, x: '-=6', y: '+=3' });
    tl2.to(circlesBottomRight[1], { duration: 0.1, scale: 0.8, x: '+=7', y: '+=3' }, '-=0.1');
    tl2.to(circlesBottomRight[2], { duration: 0.1, scale: 0.2, x: '+=15', y: '-=6' }, '-=0.2');
    tl2.to(circlesBottomRight[0], { duration: 1, scale: 0, x: '+=5', y: '+=15', opacity: 0 });
    tl2.to(circlesBottomRight[1], { duration: 1, scale: 0.4, x: '+=7', y: '+=7', opacity: 0 }, '-=1');
    tl2.to(circlesBottomRight[2], { duration: 1, scale: 0, x: '+=15', y: '-=5', opacity: 0 }, '-=1');
    
    const tlBt2 = gsap.timeline();
    tlBt2.set(circlesBottomRight, { x: 0, y: 0, rotation: 45 });
    tlBt2.add(tl2);

    btTl.add(tlBt1);
    btTl.to(effectButton, { duration: 0.8, scaleY: 1.1 }, 0.1);
    btTl.add(tlBt2, 0.2);
    btTl.to(effectButton, { duration: 1.8, scale: 1, ease: "elastic.out(1.2, 0.4)" }, 1.2);

    const handleMouseOver = () => {
      btTl.restart();
    };

    const buttonElement = container.querySelector('.gooey-button-overlay');
    
    if (buttonElement) {
        buttonElement.addEventListener('mouseenter', handleMouseOver);
    }

    return () => {
      if (buttonElement) {
          buttonElement.removeEventListener('mouseenter', handleMouseOver);
      }
      btTl.kill();
    };
  }, []);

  return (
    <div className={`gooey-button-wrapper ${className}`} ref={containerRef}>
      <svg xmlns="http://www.w3.org/2000/svg" version="1.1" className="goo">
        <defs>
          <filter id="goo">
            <feGaussianBlur in="SourceGraphic" stdDeviation="10" result="blur" />
            <feColorMatrix in="blur" mode="matrix" values="1 0 0 0 0  0 1 0 0 0  0 0 1 0 0  0 0 0 19 -9" result="goo" />
            <feComposite in="SourceGraphic" in2="goo"/>
          </filter>
        </defs>
      </svg>
      <span className="button--bubble__container relative inline-block">
        {to ? (
          <Link to={to} className="button button--bubble gooey-button-overlay font-bold text-lg inline-block text-center relative z-10 uppercase tracking-[1px] px-[40px] py-[20px]">
            {children}
          </Link>
        ) : (
          <button className="button button--bubble gooey-button-overlay font-bold text-lg inline-block text-center relative z-10 uppercase tracking-[1px] px-[40px] py-[20px]">
             {children}
          </button>
        )}
        <span className="button--bubble__effect-container">
          <span className="circle top-left"></span>
          <span className="circle top-left"></span>
          <span className="circle top-left"></span>

          <span className="button effect-button"></span>

          <span className="circle bottom-right"></span>
          <span className="circle bottom-right"></span>
          <span className="circle bottom-right"></span>
        </span>
      </span>
    </div>
  );
};

export default GooeyButton;
