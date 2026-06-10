import {
  useEffect,
  useState
} from "react";

import SkeletonCard
from "../components/SkeletonCard";

import api from "../api/axios";

import Navbar from "../components/Navbar";
import EventCard from "../components/EventCard";

function Events() {

  const [searchTerm, setSearchTerm] =
    useState("");

  const [events, setEvents] =
    useState([]);

  const [loading, setLoading] =
    useState(true);

  const handleSearch = async () => {

    try {

      if (!searchTerm.trim()) {

        const res =
          await api.get("/events");

        setEvents(res.data);

        return;
      }

      const res =
        await api.get(
          `/search/events?q=${searchTerm}`
        );

      console.log(
        "Search Results:",
        res.data
      );

      setEvents(res.data);

    } catch (error) {

      console.log(
        "Search Error:",
        error
      );

    }

  };

  useEffect(() => {

    const timer =
      setTimeout(() => {

        handleSearch();

      }, 400);

    return () =>
      clearTimeout(timer);

  }, [searchTerm]);

  useEffect(() => {

    const fetchEvents =
      async () => {

        try {

          const res =
            await api.get(
              "/events"
            );

          setEvents(
            res.data
          );

        } catch (error) {

          console.log(error);

        } finally {

          setLoading(false);

        }

      };

    fetchEvents();

  }, []);

  return (

    <div
      className="
      min-h-screen
      bg-slate-100
      "
    >

      <Navbar />

      <div
        className="
        max-w-7xl
        mx-auto
        p-6
        "
      >

        <div
          className="
          mb-6
          "
        >

          <input
            type="text"
            placeholder="Search events..."
            value={searchTerm}
            onChange={(e) =>
              setSearchTerm(
                e.target.value
              )
            }
            className="
            w-full
            border
            border-slate-300
            rounded-lg
            px-4
            py-3
            bg-white
            "
          />

        </div>

        <h1
          className="
          text-3xl
          font-bold
          text-slate-900
          mb-6
          "
        >
          Events
        </h1>

        {loading ? (

          <div
            className="
            grid
            md:grid-cols-2
            lg:grid-cols-3
            gap-6
            "
          >

            {[...Array(6)].map(
              (_, index) => (

                <SkeletonCard
                  key={index}
                />

              )
            )}

          </div>

        ) : (

          <div
            className="
            grid
            md:grid-cols-2
            lg:grid-cols-3
            gap-6
            "
          >

            {events.map(
              (event) => (

                <EventCard
                  key={event._id}
                  event={event}
                />

              )
            )}

          </div>

        )}

      </div>

    </div>

  );

}

export default Events;