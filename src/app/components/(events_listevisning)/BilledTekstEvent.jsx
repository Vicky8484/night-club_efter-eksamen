import BorderBlockBtn from "@/app/components/(knapper)/BorderBlockBtn";
import Image from "next/image";
import Link from "next/link";

const BilledTekst = ({event, reverse}) => {
  // Kodestykke kopieret fra Gemini output

  const dateObj = event?.date ? new Date(event.date) : null;

  const formattedDate =
    dateObj && !Number.isNaN(dateObj.getTime())
      ? `${dateObj.toLocaleDateString("en-US", {
          month: "long",
          day: "numeric",
        })} · ${dateObj.toLocaleTimeString("en-GB", {
          hour: "2-digit",
          minute: "2-digit",
        })}`
      : "Date to be announced";

  //Slut

  return (
    <article
      tabIndex={0}
      className="focus group grid grid-cols-1 events:grid-cols-2 bg-(--subtle)/55 events:bg-[#090909] hover:bg-(--subtle)/40 min-h-80 transition-colors duration-300 ease-in-out"
    >
      <Link
        href={`/eventpage/${event.id}`}
        className={`h-full w-full  ${reverse ? "events:order-2" : "events:order-1"}`}
      >
        <Image
          src={`https://night-club-api-2026-1nvc.onrender.com${event.asset.url}`}
          alt={event.asset.alt}
          width={event.asset.width}
          height={event.asset.height}
          className={`w-full h-full lg:aspect-video grayscale-50 group-hover:grayscale-0 transition-all duration-300 ease-in-out object-cover object-top`}
        />
      </Link>
      <div
        className={`flex flex-col p-4 gap-3 ${reverse ? "events:order-1" : "events:order-2"}`}
      >
        <div>
          <Link href={`/eventpage/${event.id}`}>
            <h3 className="text-foreground hover:text-(--color-accent-hover) transition-colors duration-300 ease-in-out">
              {event.title || "Event title is coming..."}
            </h3>
          </Link>
          <p>
            <span className="text-(--accent1)">{formattedDate}</span> |{" "}
            {event.location || "Location not chosen yet"}
          </p>
          <br />
          <p className="text-foreground/75">
            {event.description || "No description available yet"}
          </p>
        </div>

        <BorderBlockBtn
          link={`/eventpage/${event.id}`}
          buttontxt="READ MORE"
          className="mt-6 events:mt-auto w-full events:w-fit events:self-end"
        />
      </div>
    </article>
  );
};

export default BilledTekst;
