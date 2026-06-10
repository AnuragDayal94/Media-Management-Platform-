import {
  useEffect,
  useState
} from "react";

import api from "../api/axios";

import Navbar
from "../components/Navbar";

import toast from "react-hot-toast";

function UploadMedia() {

  const [events, setEvents] =
    useState([]);

  const [selectedEvent,
    setSelectedEvent] =
    useState("");

  const [file, setFile] =
    useState(null);

  const [message,
    setMessage] =
    useState("");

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

        }

      };

    fetchEvents();

  }, []);

  const handleUpload =
    async (e) => {

      e.preventDefault();

      try {

        const formData =
          new FormData();

        formData.append(
          "eventId",
          selectedEvent
        );

        formData.append(
          "media",
          file
        );

        await api.post(
          "/media/upload",
          formData
        );

        toast.success(
          "Media uploaded successfully"
        );

      } catch (error) {

        console.log(error);

        toast.error(
          "Upload failed"
        );

      }

    };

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
        max-w-2xl
        mx-auto
        p-6
        "
      >

        <div
          className="
          bg-white
          rounded-xl
          border
          border-slate-200
          shadow-sm
          p-6
          "
        >

          <h1
            className="
            text-3xl
            font-bold
            mb-6
            "
          >
            Upload Media
          </h1>

          <form
            onSubmit={handleUpload}
            className="
            flex
            flex-col
            gap-4
            "
          >

            <select
              value={
                selectedEvent
              }
              onChange={(e) =>
                setSelectedEvent(
                  e.target.value
                )
              }
              className="
              border
              border-slate-300
              p-3
              rounded-lg
              "
            >

              <option value="">
                Select Event
              </option>

              {events.map(
                (event) => (

                  <option
                    key={event._id}
                    value={event._id}
                  >
                    {event.title}
                  </option>

                )
              )}

            </select>

            <input
              type="file"
              onChange={(e) =>
                setFile(
                  e.target.files[0]
                )
              }
            />

            <button
              className="
              bg-indigo-600
              hover:bg-indigo-700
              text-white
              px-4
              py-3
              rounded-lg
              "
            >
              Upload
            </button>

          </form>

          {/* {message && (

            <p
              className="
              mt-4
              text-slate-700
              "
            >
              {message}
            </p>

          )} */}

        </div>

      </div>

    </div>

  );

}

export default UploadMedia;