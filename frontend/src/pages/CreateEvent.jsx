import { useState } from "react";
import { useNavigate } from "react-router-dom";

import api from "../api/axios";
import Navbar from "../components/Navbar";
import toast from "react-hot-toast";

function CreateEvent() {

  const navigate = useNavigate();

  const [formData, setFormData] =
    useState({
      title: "",
      description: "",
      date: "",
      category: "",
      visibility: "public"
    });

  // const [message, setMessage] =
  //   useState("");

  const handleChange = (e) => {

    setFormData({
      ...formData,
      [e.target.name]:
        e.target.value
    });

  };

  const handleSubmit =
    async (e) => {

      e.preventDefault();

      try {

        await api.post(
          "/events",
          formData
        );

        toast.success(
          "Event created successfully"
        );

        setTimeout(() => {
          navigate("/events");
        }, 1000);

      } catch (error) {

        console.log(error);

       toast.error(
          "Failed to create event"
        );

      }

    };

  return (

    <div className="min-h-screen bg-slate-100">

      <Navbar />

      <div
        className="
        max-w-3xl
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
          shadow-sm
          p-8
          "
        >

          <h1
            className="
            text-3xl
            font-bold
            text-slate-900
            mb-6
            "
          >
            Create Event
          </h1>

          <form
            onSubmit={handleSubmit}
            className="
            flex
            flex-col
            gap-4
            "
          >

            <input
              type="text"
              name="title"
              placeholder="Event Title"
              value={formData.title}
              onChange={handleChange}
              className="
              border
              border-slate-300
              rounded-lg
              p-3
              "
              required
            />

            <textarea
              name="description"
              placeholder="Description"
              value={formData.description}
              onChange={handleChange}
              className="
              border
              border-slate-300
              rounded-lg
              p-3
              "
              rows="4"
              required
            />

            <input
              type="date"
              name="date"
              value={formData.date}
              onChange={handleChange}
              className="
              border
              border-slate-300
              rounded-lg
              p-3
              "
              required
            />

            <input
              type="text"
              name="category"
              placeholder="Category"
              value={formData.category}
              onChange={handleChange}
              className="
              border
              border-slate-300
              rounded-lg
              p-3
              "
              required
            />

            <select
              name="visibility"
              value={formData.visibility}
              onChange={handleChange}
              className="
              border
              border-slate-300
              rounded-lg
              p-3
              "
            >

              <option value="public">
                Public
              </option>

              <option value="private">
                Private
              </option>

            </select>

            <button
              type="submit"
              className="
              bg-indigo-600
              hover:bg-indigo-700
              text-white
              py-3
              rounded-lg
              transition
              "
            >
              Create Event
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

export default CreateEvent;