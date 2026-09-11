import { useEffect, useRef, type RefObject } from "react";

import walk0 from "../assets/img/sequence/Poses/character_maleAdventurer_walk0.png";
import walk1 from "../assets/img/sequence/Poses/character_maleAdventurer_walk1.png";
import walk2 from "../assets/img/sequence/Poses/character_maleAdventurer_walk2.png";
import walk3 from "../assets/img/sequence/Poses/character_maleAdventurer_walk3.png";
import walk4 from "../assets/img/sequence/Poses/character_maleAdventurer_walk4.png";
import walk5 from "../assets/img/sequence/Poses/character_maleAdventurer_walk5.png";
import walk6 from "../assets/img/sequence/Poses/character_maleAdventurer_walk6.png";
import walk7 from "../assets/img/sequence/Poses/character_maleAdventurer_walk7.png";

const frames = [walk0, walk1, walk2, walk3, walk4, walk5, walk6, walk7];

interface SequenceWalkProps {
  sectionRef: RefObject<HTMLElement | null>;
}

export default function SequenceWalk({ sectionRef }: SequenceWalkProps) {
  const imageRef = useRef<HTMLImageElement>(null);
  const currentFrame = useRef(0);
  const ticking = useRef(false);

  useEffect(() => {
    const images = frames.map((src) => {
      const img = new Image();
      img.src = src;
      return img;
    });

    const updateFrame = () => {
      if (!sectionRef?.current) return;

      const section = sectionRef.current;
      const rect = section.getBoundingClientRect();

      // Posisi awal section About terhadap halaman
      const sectionTop = window.scrollY + rect.top + 600;

      // Scroll mulai dihitung ketika About mulai masuk viewport
      const start = sectionTop - window.innerHeight;

      // Panjang scroll yang digunakan untuk memainkan sequence
      const animationDistance = window.innerHeight;

      const progress = Math.min(
        1,
        Math.max(0, (window.scrollY - start) / animationDistance),
      );

      const frame = Math.min(
        frames.length - 1,
        Math.floor(progress * frames.length),
      );

      if (frame !== currentFrame.current && images[frame].complete) {
        currentFrame.current = frame;

        if (imageRef.current) {
          imageRef.current.src = images[frame].src;
        }
      }

      ticking.current = false;
    };

    const handleScroll = () => {
      if (!ticking.current) {
        window.requestAnimationFrame(updateFrame);
        ticking.current = true;
      }
    };

    window.addEventListener("scroll", handleScroll, {
      passive: true,
    });

    updateFrame();

    return () => {
      window.removeEventListener("scroll", handleScroll);
    };
  }, [sectionRef]);

  return (
    <div className="sticky top-20 flex h-[500px] items-center justify-center">
      <img
        ref={imageRef}
        src={frames[0]}
        alt="Male adventurer walking"
        className="w-full max-w-[420px] object-contain"
        draggable="false"
      />
    </div>
  );
}
