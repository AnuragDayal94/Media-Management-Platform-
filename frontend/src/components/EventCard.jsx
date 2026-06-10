import { Link } from "react-router-dom";

function EventCard({ event }) {

  const formattedDate =
    new Date(event.date)
      .toLocaleDateString(
        "en-IN",
        {
          day: "numeric",
          month: "short",
          year: "numeric"
        }
      );

  return (

    <div
      className="
      bg-white
      rounded-xl
      border
      border-slate-200
      shadow-sm
      hover:shadow-md
      transition
      p-5
      flex
      flex-col
      h-full
      "
    >

      <div
        className="
        flex
        justify-between
        items-start
        mb-3
        "
      >

        <span
          className="
          bg-indigo-100
          text-indigo-700
          text-xs
          font-medium
          px-3
          py-1
          rounded-full
          "
        >
          {event.category}
        </span>

        <span
          className={`
          text-xs
          font-medium
          px-3
          py-1
          rounded-full

          ${
            event.visibility === "public"
              ? "bg-green-100 text-green-700"
              : "bg-red-100 text-red-700"
          }
          `}
        >
          {event.visibility}
        </span>

      </div>

      <h2
        className="
        text-xl
        font-bold
        text-slate-900
        mb-2
        "
      >
        {event.title}
      </h2>

      <p
        className="
        text-slate-600
        text-sm
        line-clamp-3
        flex-grow
        "
      >
        {event.description}
      </p>

      <div
        className="
        mt-4
        space-y-2
        text-sm
        text-slate-500
        "
      >

        <div>
          📅 {formattedDate}
        </div>

        {event.createdBy?.name && (
          <div>
            👤 {event.createdBy.name}
          </div>
        )}

      </div>

      <Link
        to={`/events/${event._id}`}
        className="
        mt-5
        bg-indigo-600
        hover:bg-indigo-700
        text-white
        text-center
        py-2.5
        rounded-lg
        transition
        "
      >
        View Event
      </Link>

    </div>

  );

}

export default EventCard;