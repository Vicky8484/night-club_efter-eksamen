"use client";

const Pagination = ({
  eventsPerPage,
  totalEvents,
  setCurrentPage,
  currentPage,
}) => {
  const totalPages = Math.ceil(totalEvents / eventsPerPage);

  // Kodestykke kopieret fra Copilot output:

  const goToPage = (page) => {
    setCurrentPage(page);
    document.getElementById("startHer")?.scrollIntoView({
      behavior: "smooth",
      block: "start",
    });
  };

  // Slut

  return (
    <nav aria-label="Pagination" className="flex gap-1 justify-center pt-6">
      {Array.from({length: totalPages}, (_, index) => index + 1).map((page) => {
        return (
          <button
            key={page}
            type="button"
            onClick={() => goToPage(page)}
            aria-current={currentPage === page ? "page" : undefined}
            className={`focus min-w-9 border px-3 py-1 font-semibold text-foreground transition-colors ${
              currentPage === page
                ? "border-(--accent1) bg-(--accent1)"
                : "border-foreground/25 bg-(--subtle) hover:border-(--accent2) hover:bg-(--accent2)"
            }`}
          >
            {page}
          </button>
        );
      })}
    </nav>
  );
};

export default Pagination;
