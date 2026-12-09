"use client";

import {motion} from "motion/react";
import Link from "next/link";

const lineVariants = {
  rest: {scaleX: 0},
  hover: {
    scaleX: 1,
    transition: {duration: 0.25, ease: "easeOut"},
  },
};

const BorderBlockBtn = ({
  link,
  buttontxt,
  className = "",
  type = "button",
  disabled = false,
}) => {
  const innerContent = (
    <>
      <span
        className={`block border-y-2 border-white p-2 px-4 text-white transition-colors duration-75 hover:text-(--accent1) group-active:text-(--accent1) ${
          disabled ? "opacity-50" : ""
        }`}
      >
        {buttontxt}
      </span>
      <motion.span
        aria-hidden="true"
        className="pointer-events-none absolute inset-x-0 top-0 h-0.5 origin-right bg-(--accent1)"
        variants={lineVariants}
      />
      <motion.span
        aria-hidden="true"
        className="pointer-events-none absolute inset-x-0 bottom-0 h-0.5 origin-left bg-(--accent1)"
        variants={lineVariants}
      />
    </>
  );

  const sharedClasses = `focus group relative inline-block text-center ${
    disabled ? "cursor-not-allowed" : "cursor-pointer"
  } ${className}`;

  if (link && !disabled) {
    return (
      <Link href={link} className={sharedClasses}>
        <motion.span
          className="block"
          initial="rest"
          whileHover="hover"
          whileTap="hover"
        >
          {innerContent}
        </motion.span>
      </Link>
    );
  }

  return (
    <motion.button
      type={type}
      className={sharedClasses}
      initial="rest"
      whileHover={disabled ? undefined : "hover"}
      whileTap={disabled ? undefined : "hover"}
      disabled={disabled}
    >
      {innerContent}
    </motion.button>
  );
};

export default BorderBlockBtn;
