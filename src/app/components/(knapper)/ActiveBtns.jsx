"use client";
const ActiveBtns = ({events, activeIndex, onSelect, className = ""}) => (
  <div className={`flex justify-center gap-3 pt-4 ${className}`}>
    {events.map((event, index) => (
      <button
        key={event.id}
        type="button"
        onClick={() => onSelect(index)}
        aria-label={`Show slide ${index + 1}: ${event.title || "Event title is coming"}`}
        aria-pressed={activeIndex === index}
        className={`hover:bg-(--color-accent-hover) cursor-pointer transform-colors duration-300 ease-in-out focus h-6 w-6 ${
          activeIndex === index ? "bg-(--accent1)" : "bg-foreground"
        }`}
      />
    ))}
  </div>
);
export default ActiveBtns;
