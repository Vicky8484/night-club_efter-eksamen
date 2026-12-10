"use client";

import {useRef, useState} from "react";
import FeaturedEvent from "./FeaturedEvent";
import ActiveBtns from "../../(knapper)/ActiveBtns";
import GradientBtn from "../../(knapper)/GradientBtn";

const FeaturedCarousel = ({events}) => {
  const scrollRef = useRef(null);
  const [activeIndex, setActiveIndex] = useState(0);

  // Kopieret fra Copilot output:

  const handleSelect = (index) => {
    const slide = scrollRef.current?.children[index];

    slide?.scrollIntoView({
      behavior: "smooth",
      block: "nearest",
      inline: "center",
    });

    setActiveIndex(index);
  };

  const handleScroll = (event) => {
    const container = event.currentTarget;
    setActiveIndex(Math.round(container.scrollLeft / container.clientWidth));
  };

  // Slut

  const oneEvent = events.length === 1;
  const twoOrLess = events.length <= 2;
  const noEvents = events.length === 0;

  return (
    <>
      <div
        ref={scrollRef}
        onScroll={handleScroll}
        className={`relative flex w-full snap-x snap-mandatory gap-4 overflow-x-auto hide-scrollbar scrollbar-none 
          ${
            noEvents
              ? "justify-center md:snap-none"
              : oneEvent
                ? "justify-center md:snap-none"
                : "featured:grid featured:grid-cols-2 md:grid md:overflow-visible md:snap-none"
          }`}
      >
        {events.length > 0 ? (
          events.map((event) => (
            <FeaturedEvent
              key={event.id}
              event={event}
              className={oneEvent ? "max-w-130 " : ""}
            />
          ))
        ) : (
          <div
            className="max-w-130 py-10 text-center bg-(--subtle) border-2 h-fit px-4 flex flex-col gap-4"
            style={{borderImage: "var(--border-gradient) 1"}}
          >
            <h2 className="text-5xl text-(--accent1) font-bold uppercase">
              Sorry
            </h2>
            <p>There are no featured events currently :/</p>
            <GradientBtn link="/events" buttontxt="See events list" />
          </div>
        )}
      </div>

      <ActiveBtns
        className={`${twoOrLess ? "featured:hidden" : ""} ${oneEvent ? "hidden" : ""}`}
        events={events}
        activeIndex={activeIndex}
        onSelect={handleSelect}
      />
    </>
  );
};

export default FeaturedCarousel;
