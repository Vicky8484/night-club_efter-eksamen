"use client";
import Title from "@/app/components/(alle_sider)/Title";
import { useState, useEffect, useRef } from "react";
import { motion } from "motion/react";

const GalleryClient = ({ pictures }) => {
  const [selectedIndex, setSelectedIndex] = useState(null);
  const modalRef = useRef(null);

  const nextPicture = () => {
    setSelectedIndex((i) => (i + 1) % shownPictures.length);
  };
  const prevPicture = () => {
    setSelectedIndex((i) => (i - 1 + shownPictures.length) % shownPictures.length);
  };

  useEffect(() => {
    const handleKey = (e) => {
      if (e.key === "Escape") setSelectedIndex(null);
      if (selectedIndex === null) return;
      if (e.key === "ArrowRight") {
        e.preventDefault();
        nextPicture();
      }
      if (e.key === "ArrowLeft") {
        e.preventDefault();
        prevPicture();
      }
    };
    window.addEventListener("keydown", handleKey);
    return () => window.removeEventListener("keydown", handleKey);
  }, [selectedIndex]);

  useEffect(() => {
    if (selectedIndex !== null) {
      modalRef.current?.focus();
    }
  }, [selectedIndex]);

  const shownPictures = pictures.slice(0, 7);
  const selectedPicture = selectedIndex !== null ? shownPictures[selectedIndex] : null;

  return (
    <div className="full-bleed">
      <Title overskrift="night club gallery" />
      <div style={{ gridColumn: "full-start / full-end" }} className="grid grid-cols-3 sm:grid-cols-7 md:grid-cols-6 md:auto-rows-50 grid-flow-dense">
        {shownPictures.map((picture, index) => {
          const wideIndexes = [0, 2, 4, 5, 6];
          const isWide = wideIndexes.includes(index);

          return (
            <motion.button key={picture.id} onClick={() => setSelectedIndex(index)} className={`  aspect-square md:aspect-auto focus group relative  overflow-hidden cursor-pointer ${isWide ? "md:col-span-2 " : ""}`} initial={{ opacity: 0, x: -50 }} whileInView={{ opacity: 1, x: 0 }} viewport={{ once: false }} transition={{ duration: 0.5, delay: index * 0.2 }}>
              <img src={`https://night-club-api-2026-1nvc.onrender.com${picture.asset.url}`} alt={picture.asset.alt} className="w-full h-full object-cover" />
              <div className="absolute inset-0 bg-black/0 group-hover:bg-black/50 transition-colors duration-300" />
              <span className="absolute top-0 left-0 right-0 h-1 bg-(--accent1) scale-x-0 group-hover:scale-x-100 transition-transform duration-300 origin-left z-10" />
              <span className="absolute bottom-0 left-0 right-0 h-1 bg-(--accent1) scale-x-0 group-hover:scale-x-100 transition-transform duration-300 origin-right" />
              <span className="absolute top-0 left-0 w-6 h-6 bg-(--accent1) [clip-path:polygon(0_0,100%_0,0_100%)] opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
              <span className="absolute bottom-0 right-0 w-6 h-6 bg-(--accent1) [clip-path:polygon(100%_0,100%_100%,0_100%)] opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
            </motion.button>
          );
        })}
      </div>
      {selectedPicture && (
        <motion.div onClick={() => setSelectedIndex(null)} role="dialog" aria-modal="true" aria-label={selectedPicture.description || "Gallery image"} className="focus fixed inset-0 z-50 bg-black/80 flex items-center justify-center p-4">
          <div ref={modalRef} tabIndex={-1} onClick={(e) => e.stopPropagation()} className="relative w-full max-w-3xl max-h-[90dvh] overflow-auto bg-background border-2 border-(--accent1)">
            <span aria-hidden="true" className="absolute top-0 left-0 w-10 h-10 bg-(--accent1) [clip-path:polygon(0_0,100%_0,0_100%)]" />
            <span aria-hidden="true" className="absolute bottom-0 right-0 w-10 h-10 bg-(--accent1) [clip-path:polygon(100%_0,100%_100%,0_100%)]" />
            <img src={`https://night-club-api-2026-1nvc.onrender.com${selectedPicture.asset.url}`} alt={selectedPicture.asset.alt} className="w-full h-auto" />
            <p className="p-4">{selectedPicture.description}</p>
            <button onClick={() => setSelectedIndex(null)} aria-label="Close" className="focus absolute top-2 right-2 text-white text-2xl">
              ✕
            </button>{" "}
            <button
              onClick={(e) => {
                e.stopPropagation();
                prevPicture();
              }}
              aria-label="Previous image"
              className="z-10 focus group absolute left-2 top-1/2 -translate-y-1/2 border-2 w-10 h-10 p-2 flex items-center justify-center"
            >
              <svg viewBox="0 0 357 357" className="-scale-x-100 w-4 h-4 fill-current text-white transition-colors duration-300 group-hover:text-(--accent1)">
                <polygon points="38.25,0 38.25,357 318.75,178.5" />
              </svg>
            </button>
            <button
              onClick={(e) => {
                e.stopPropagation();

                nextPicture();
              }}
              aria-label="Next image"
              className="z-10 focus group absolute right-2 top-1/2 -translate-y-1/2 border-2 w-10 h-10 p-2 flex items-center justify-center"
            >
              <svg viewBox="0 0 357 357" className="w-4 h-4 fill-current text-white transition-colors duration-300 group-hover:text-(--accent1)">
                <polygon points="38.25,0 38.25,357 318.75,178.5" />
              </svg>
            </button>
          </div>
        </motion.div>
      )}
    </div>
  );
};

export default GalleryClient;
