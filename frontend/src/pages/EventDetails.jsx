import {
  useEffect,
  useState
} from "react";

import {
  useContext
} from "react";

import {
  AuthContext
} from "../context/AuthContext";

import {
  useParams,
  useNavigate
} from "react-router-dom";

import api from "../api/axios";

import Navbar
from "../components/Navbar";

import MediaCard
from "../components/MediaCard";

import toast from "react-hot-toast";

function EventDetails() {

  const { user } = useContext( AuthContext );

  const { eventId } = useParams();

  const navigate = useNavigate();

  const [showDeleteModal, setShowDeleteModal] = useState(false);

  const [event, setEvent] =
    useState(null);

  const [media, setMedia] =
    useState([]);

  const [loading, setLoading] =
    useState(true);


    const handleDeleteEvent =
  async () => {

    try {

      await api.delete(
        `/events/${eventId}`
      );

      toast.success(
        "Event deleted successfully"
      );

      navigate("/events");

    } catch (error) {

      console.log(error);

      toast.error(
        "Failed to delete event"
      );

    }

  };


  useEffect(() => {

    const fetchData =
      async () => {

        try {

          const eventRes =
            await api.get(
              `/events/${eventId}`
            );

          const mediaRes =
            await api.get(
              `/media/event/${eventId}`
            );

          setEvent(
            eventRes.data
          );

          setMedia(
            mediaRes.data
          );

        } catch (error) {

          console.log(error);

        } finally {

          setLoading(false);

        }

      };

    fetchData();

  }, [eventId]);

  if (loading) {

    return (
      <p>
        Loading...
      </p>
    );

  }

  return (
    <>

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
          bg-white
          border
          border-slate-200
          rounded-xl
          p-6
          mb-8
          "
        >

          <h1
            className="
            text-3xl
            font-bold
            text-slate-900
            "
          >
            {event.title}
          </h1>

          <p
            className="
            mt-3
            text-slate-600
            "
          >
            {event.description}
          </p>

          <div
            className="
            mt-4
            text-sm
            text-slate-500
            "
          >
            Category:
            {" "}
            {event.category}
          </div>

          <div
            className="
            mt-2
            text-sm
            text-slate-500
            "
          >
            Visibility:
            {" "}
            {event.visibility}
          </div>


          <div className="mt-6">

              {(
                  user?.role === "admin" ||
                  user?._id === event?.createdBy?._id
                ) && (

                  <button
                    onClick={() =>
                      setShowDeleteModal(true)
                    }
                    className="
                    bg-red-600
                    hover:bg-red-700
                    text-white
                    px-5
                    py-2
                    rounded-lg
                    "
                  >
                    Delete Event
                  </button>

                )}

            </div>

        </div>

        <h2
          className="
          text-2xl
          font-bold
          mb-6
          "
        >
          Gallery
        </h2>

        <div
          className="
          grid
          md:grid-cols-2
          lg:grid-cols-3
          gap-6
          "
        >

          {media.map(
            (item) => (

              <MediaCard
                key={item._id}
                media={item}
              />

            )
          )}

        </div>

      </div>

    </div>


          {showDeleteModal && (

  <div
    className="
    fixed
    inset-0
    bg-black/40
    flex
    items-center
    justify-center
    z-50
    "
  >

    <div
      className="
      bg-white
      rounded-xl
      p-6
      w-96
      shadow-xl
      "
    >

      <h2
        className="
        text-xl
        font-bold
        mb-3
        "
      >
        Delete Event
      </h2>

      <p
        className="
        text-slate-600
        mb-6
        "
      >
        This action cannot be undone.
      </p>

      <div
        className="
        flex
        justify-end
        gap-3
        "
      >

        <button
          onClick={() =>
            setShowDeleteModal(false)
          }
          className="
          px-4
          py-2
          border
          rounded-lg
          "
        >
          Cancel
        </button>

        <button
          onClick={
            handleDeleteEvent
          }
          className="
          px-4
          py-2
          bg-red-600
          text-white
          rounded-lg
          "
        >
          Delete
        </button>

      </div>

    </div>

  </div>

)}


    </>

  );

}

export default EventDetails;