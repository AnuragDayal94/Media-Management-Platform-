import api from "../api/axios";
import CommentSection from "./CommentSection";
import toast from "react-hot-toast";
import { useState } from "react";
import { FiMoreVertical } from "react-icons/fi";

function MediaCard({ media }) {

  const [showMenu,
    setShowMenu] =
    useState(false);

  const [showDeleteModal,
    setShowDeleteModal] =
    useState(false);

  const handleLike = async () => {

    try {

      await api.post(
        `/media/${media._id}/like`
      );

      toast.success(
        "Like updated"
      );

      window.location.reload();

    } catch (error) {

      console.log(error);

      toast.error(
        "Failed to update like"
      );

    }

  };

  const handleFavorite = async () => {

    try {

      await api.post(
        `/media/${media._id}/favorite`
      );

      toast.success(
        "Favorites updated"
      );

      window.location.reload();

    } catch (error) {

      console.log(error);

      toast.error(
        "Failed to update favorites"
      );

    }

  };

  const handleDeleteMedia =
  async () => {

    try {

      await api.delete(
        `/media/${media._id}`
      );
      setShowDeleteModal(false);

      toast.success(
        "Media deleted"
      );

      window.location.reload();

    } catch (error) {

      console.log(error);
      setShowDeleteModal(false);

      toast.error(
        "You can't Delete this"
      );

    }

  };

  return (
    <>

    <div
      className="
      bg-white
      rounded-2xl
      border
      border-slate-200
      shadow-sm
      overflow-hidden
      hover:shadow-lg
      hover:-translate-y-1
      transition-all
      duration-300
      "
    >

      <div className="relative">

        <img
          src={media.mediaUrl}
          alt="media"
          className="
          w-full
          h-72
          object-cover
          "
        />

        <button
          onClick={() =>
            setShowMenu(
              !showMenu
            )
          }
          className="
          absolute
          top-3
          right-3
          bg-white/90
          hover:bg-white
          rounded-full
          p-2
          shadow
          "
        >
          <FiMoreVertical />
        </button>

        {showMenu && (

          <div
            className="
            absolute
            top-12
            right-3
            bg-white
            border
            border-slate-200
            rounded-lg
            shadow-lg
            z-20
            "
          >

            <button
              onClick={() => {

                setShowMenu(false);

                setShowDeleteModal(
                  true
                );

              }}
              className="
              block
              px-4
              py-2
              text-red-600
              hover:bg-slate-100
              w-full
              text-left
              "
            >
              Delete Media
            </button>

          </div>

        )}

      </div>

      <div className="p-5">

        <div
          className="
          flex
          flex-wrap
          items-center
          gap-3
          "
        >

          <button
            onClick={handleLike}
            className="
            flex
            items-center
            gap-2
            bg-red-50
            hover:bg-red-100
            text-red-600
            px-3
            py-2
            rounded-lg
            transition
            "
          >
            ❤️
            <span>
              {media.likedBy?.length || 0}
            </span>
          </button>

          <button
            onClick={handleFavorite}
            className="
            flex
            items-center
            gap-2
            bg-yellow-50
            hover:bg-yellow-100
            text-yellow-600
            px-3
            py-2
            rounded-lg
            transition
            "
          >
            ⭐
            <span>
              {media.favorites?.length || 0}
            </span>
          </button>

          <div
            className="
            text-sm
            text-slate-600
            "
          >
            Uploaded by :
            {" "}
            
            <span
              className="
              font-medium
              text-slate-800
              "
            >
              {media.uploadedBy?.name}
            </span>
          </div>

          <span
            className="
            bg-indigo-100
            text-indigo-700
            text-xs
            px-3
            py-1
            rounded-full
            "
          >
            {media.mediaType}
          </span>

        </div>

        <div
          className="
          mt-4
          text-xs
          text-slate-400
          "
        >
          Posted on{" "}
          {new Date(
            media.createdAt
          ).toLocaleDateString()}
        </div>

        <CommentSection
          mediaId={media._id}
        />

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
        Delete Media
      </h2>

      <p
        className="
        text-slate-600
        mb-6
        "
      >
        Are you sure you want
        to delete this media?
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
            setShowDeleteModal(
              false
            )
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
            handleDeleteMedia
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

export default MediaCard;