import { useEffect, useState } from "react";
import api from "../api/axios";

import Navbar from "../components/Navbar";

import toast from "react-hot-toast";

import SkeletonCard
from "../components/SkeletonCard";

function Dashboard() {

  const [newUser, setNewUser] =
  useState({
    name: "",
    email: "",
    password: "",
    role: "member"
  });

  const [stats, setStats] =
  useState(null);

  const [recentEvents,
    setRecentEvents] =
    useState([]);

  const [recentMedia,
    setRecentMedia] =
    useState([]);

  const [loading, setLoading] =
    useState(true);

  useEffect(() => {

  const fetchDashboard =
    async () => {

      try {

        const [
          statsRes,
          eventsRes,
          mediaRes
        ] = await Promise.all([

          api.get(
            "/admin/stats"
          ),

          api.get(
            "/admin/recent-events"
          ),

          api.get(
            "/admin/recent-media"
          )

        ]);

        setStats(
          statsRes.data
        );

        setRecentEvents(
          eventsRes.data
        );

        setRecentMedia(
          mediaRes.data
        );

      } catch (error) {

        console.log(error);

      } finally {

        setLoading(false);

      }

    };

  fetchDashboard();

}, []);

  const handleCreateUser =
  async (e) => {

    e.preventDefault();

    try {

      await api.post(
        "/auth/register",
        newUser
      );

      toast.success(
        "User created successfully"
      );

      setNewUser({
        name: "",
        email: "",
        password: "",
        role: "user"
      });

    } catch (error) {

      console.log(error);

      toast.error(
        "Failed to create user"
      );

    }

  };

  if (loading) {

    return (

      <div
        className="
        min-h-screen
        bg-slate-100
        flex
        justify-center
        items-center
        "
      >
        <div
  className="
  min-h-screen
  bg-slate-100
  p-6
  "
>

  <div
    className="
    max-w-7xl
    mx-auto
    "
  >

    <div
      className="
      h-10
      bg-slate-200
      rounded
      w-64
      animate-pulse
      mb-8
      "
    />

    <div
      className="
      grid
      md:grid-cols-2
      lg:grid-cols-4
      gap-6
      "
    >

      {[...Array(4)].map(
        (_, index) => (

          <div
            key={index}
            className="
            h-50
            w-50

            bg-slate-200
            rounded-xl
            animate-pulse
            "
          />

        )
      )}

    </div>

  </div>

</div>
      </div>

    );

  }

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

      <div className="mb-8">

        <h1
          className="
          text-4xl
          font-bold
          text-slate-900
          "
        >
          Admin Dashboard
        </h1>

        <p
          className="
          text-slate-500
          mt-2
          "
        >
          Overview of platform activity
        </p>

      </div>

      {/* Stats Cards */}

      <div
        className="
        grid
        md:grid-cols-2
        lg:grid-cols-4
        gap-6
        "
      >

        <StatCard
          icon="👥"
          title="Users"
          value={stats.totalUsers}
        />

        <StatCard
          icon="📅"
          title="Events"
          value={stats.totalEvents}
        />

        <StatCard
          icon="🖼️"
          title="Media"
          value={stats.totalMedia}
        />

        <StatCard
          icon="💬"
          title="Comments"
          value={stats.totalComments}
        />

      </div>

{/* create user */}

      <div
          className="
          mt-10
          bg-white
          rounded-xl
          border
          border-slate-200
          shadow-sm
          p-6
          "
        >

          <h2
            className="
            text-xl
            font-semibold
            mb-6
            "
          >
            Create User
          </h2>

          <form
            onSubmit={handleCreateUser}
            className="
            grid
            md:grid-cols-2
            gap-4
            "
          >

            <input
              type="text"
              placeholder="Name"
              value={newUser.name}
              onChange={(e) =>
                setNewUser({
                  ...newUser,
                  name: e.target.value
                })
              }
              className="
              border
              border-slate-300
              rounded-lg
              p-3
              "
              required
            />

            <input
              type="email"
              placeholder="Email"
              value={newUser.email}
              onChange={(e) =>
                setNewUser({
                  ...newUser,
                  email: e.target.value
                })
              }
              className="
              border
              border-slate-300
              rounded-lg
              p-3
              "
              required
            />

            <input
              type="password"
              placeholder="Password"
              value={newUser.password}
              onChange={(e) =>
                setNewUser({
                  ...newUser,
                  password: e.target.value
                })
              }
              className="
              border
              border-slate-300
              rounded-lg
              p-3
              "
              required
            />

            <select
              value={newUser.role}
              onChange={(e) =>
                setNewUser({
                  ...newUser,
                  role: e.target.value
                })
              }
              className="
              border
              border-slate-300
              rounded-lg
              p-3
              "
            >

              <option value="user">
                User
              </option>

              <option value="photographer">
                Photographer
              </option>

              <option value="viewer">
                Viewer
              </option>

              <option value="admin">
                Admin
              </option>

            </select>

            <button
              type="submit"
              className="
              md:col-span-2
              bg-indigo-600
              hover:bg-indigo-700
              text-white
              py-3
              rounded-lg
              transition
              "
            >
              Create User
            </button>

          </form>

        </div>

      {/* Recent Events */}

      <div
        className="
        mt-10
        bg-white
        rounded-xl
        border
        border-slate-200
        shadow-sm
        p-6
        "
      >

        <h2
          className="
          text-xl
          font-semibold
          mb-4
          "
        >
          Recent Events
        </h2>

        <div className="space-y-3">

          {recentEvents.map(
            (event) => (

              <div
                key={event._id}
                className="
                flex
                justify-between
                border-b
                border-slate-100
                pb-3
                "
              >

                <div>

                  <p className="font-medium">
                    {event.title}
                  </p>

                  <p
                    className="
                    text-sm
                    text-slate-500
                    "
                  >
                    {event.category}
                  </p>

                </div>

                <div
                  className="
                  text-sm
                  text-slate-500
                  "
                >
                  {event.createdBy?.name}
                </div>

              </div>

            )
          )}

        </div>

      </div>

      {/* Recent Uploads */}

      <div
        className="
        mt-10
        bg-white
        rounded-xl
        border
        border-slate-200
        shadow-sm
        p-6
        "
      >

        <h2
          className="
          text-xl
          font-semibold
          mb-4
          "
        >
          Recent Uploads
        </h2>

        <div className="space-y-3">

          {recentMedia.map(
            (media) => (

              <div
                key={media._id}
                className="
                flex
                justify-between
                border-b
                border-slate-100
                pb-3
                "
              >

                <div>

                  <p className="font-medium">
                    {media.event?.title}
                  </p>

                  <p
                    className="
                    text-sm
                    text-slate-500
                    "
                  >
                    Uploaded by{" "}
                    {media.uploadedBy?.name}
                  </p>

                </div>

                <div
                  className="
                  text-sm
                  text-slate-500
                  "
                >
                  {new Date(
                    media.createdAt
                  ).toLocaleDateString()}
                </div>

              </div>

            )
          )}

        </div>

      </div>

      {/* Platform Summary */}

      <div
        className="
        mt-10
        bg-white
        rounded-xl
        border
        border-slate-200
        shadow-sm
        p-6
        "
      >

        <h2
          className="
          text-xl
          font-semibold
          text-slate-900
          mb-4
          "
        >
          Platform Summary
        </h2>

        <div
          className="
          grid
          md:grid-cols-2
          gap-4
          "
        >

          <SummaryItem
            label="Total Users"
            value={stats.totalUsers}
          />

          <SummaryItem
            label="Total Events"
            value={stats.totalEvents}
          />

          <SummaryItem
            label="Total Media Uploads"
            value={stats.totalMedia}
          />

          <SummaryItem
            label="Total Comments"
            value={stats.totalComments}
          />

        </div>

      </div>

    </div>

  </div>

);

}

function StatCard({
  icon,
  title,
  value
}) {

  return (

    <div
      className="
      bg-white
      rounded-xl
      border
      border-slate-200
      shadow-sm
      p-6
      hover:shadow-md
      transition
      "
    >

      <div
        className="
        text-3xl
        mb-3
        "
      >
        {icon}
      </div>

      <h2
        className="
        text-slate-500
        text-sm
        "
      >
        {title}
      </h2>

      <p
        className="
        text-4xl
        font-bold
        text-slate-900
        mt-2
        "
      >
        {value}
      </p>

    </div>

  );

}

function SummaryItem({
  label,
  value
}) {

  return (

    <div
      className="
      flex
      justify-between
      border-b
      border-slate-100
      py-3
      "
    >

      <span
        className="
        text-slate-600
        "
      >
        {label}
      </span>

      <span
        className="
        font-semibold
        text-slate-900
        "
      >
        {value}
      </span>

    </div>

  );

}

export default Dashboard;