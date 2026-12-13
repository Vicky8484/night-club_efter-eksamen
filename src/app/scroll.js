export function scrollX(scrollRef, direction) {
  const container = scrollRef.current;
  if (!container) return;

  container.scrollBy({
    left: direction * container.clientWidth * 1,
    behavior: "smooth",
  });
}
