"use client";

import {motion} from "motion/react";
import Link from "next/link";

const hoverLayer = {
  rest: {opacity: 0},
  hover: {opacity: 1},
};

const MotionLink = motion.create(Link);

const GradientBtn = ({link, buttontxt}) => {
  return (
    <MotionLink
      href={link}
      initial="rest"
      whileHover="hover"
      whileTap="hover"
      className="focus relative isolate inline-block cursor-pointer border-2 border-solid border-transparent bg-(image:--gradient) p-2 px-4"
      style={{borderImage: "var(--border-gradient2) 1"}}
    >
      <motion.span
        aria-hidden="true"
        className="pointer-events-none absolute -inset-0.5 border-2 border-solid border-transparent bg-(image:--gradient2)"
        variants={hoverLayer}
        transition={{duration: 0.5, ease: "easeInOut"}}
        style={{borderImage: "var(--border-gradient3) 1"}}
      />
      <span className="relative z-10 block text-center">{buttontxt}</span>
    </MotionLink>
  );
};

export default GradientBtn;
