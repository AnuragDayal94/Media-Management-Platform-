import {
  useEffect,
  useState
} from "react";

import api from "../api/axios";

import Navbar
from "../components/Navbar";

import MediaCard
from "../components/MediaCard";

function Favorites() {

  const [favorites, setFavorites] =
    useState([]);

  const [loading, setLoading] =
    useState(true);

  useEffect(() => {

    const fetchFavorites =
      async () => {

        try {

          const res =
            await api.get(
              "/users/me/favorites"
            );

          setFavorites(
            res.data
          );

        } catch (error) {

          console.log(error);

        } finally {

          setLoading(false);

        }

      };

    fetchFavorites();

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

        <h1
          className="
          text-3xl
          font-bold
          text-slate-900
          mb-6
          "
        >
          My Favorites
        </h1>

        {loading ? (

          <p>
            Loading...
          </p>

        ) : favorites.length === 0 ? (

          <div
            className="
            bg-white
            rounded-xl
            border
            border-slate-200
            p-6
            "
          >
            No favorites yet.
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

            {favorites.map(
              (media) => (

                <MediaCard
                  key={media._id}
                  media={media}
                />

              )
            )}

          </div>

        )}

      </div>

    </div>

  );

}

export default Favorites;