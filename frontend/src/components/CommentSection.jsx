import { useEffect, useState } from "react";
import api from "../api/axios";
import toast from "react-hot-toast";

function CommentSection({ mediaId }) {

  const [comments, setComments] =
    useState([]);

  const [text, setText] =
    useState("");

  const fetchComments =
    async () => {

      try {

        const res =
          await api.get(
            `/media/${mediaId}/comments`
          );

        setComments(
          res.data
        );

      } catch (error) {

        console.log(error);

      }

    };

  useEffect(() => {

    fetchComments();

  }, []);

  const handleComment =
    async () => {

      if (!text.trim()) return;

      try {

        await api.post(
          `/media/${mediaId}/comments`,
          {
            text
          }
        );

        setText("");

        fetchComments();

        toast.success(
          "Comment added"
        );

      } catch (error) {

        console.log(error);

        toast.error(
          "Failed to add comment"
        );

      }

    };

    const handleDeleteComment =
  async (commentId) => {

    try {

      await api.delete(
        `/comments/${commentId}`
      );

      toast.success(
        "Comment deleted"
      );

      fetchComments();

    } catch (error) {

      console.log(error);

      toast.error(
        "Failed to delete comment"
      );

    }

  };

  return (

    <div className="mt-4">

      <h3
        className="
        font-semibold
        text-slate-700
        "
      >
        Comments
      </h3>

      <div
        className="
        mt-2
        max-h-40
        overflow-y-auto
        "
      >

        {comments.map(
          (comment) => (

            <div
              key={comment._id}
              className="
              border-b
              border-slate-200
              py-3
              "
            >

              <div
                className="
                flex
                justify-between
                items-start
                "
              >

                <div>

                  <p
                    className="
                    text-sm
                    font-semibold
                    text-slate-800
                    "
                  >
                    {comment.user?.name}
                  </p>

                  <p
                    className="
                    text-sm
                    text-slate-600
                    mt-1
                    "
                  >
                    {comment.text}
                  </p>

                </div>

                <button
                  onClick={() =>
                    handleDeleteComment(
                      comment._id
                    )
                  }
                  className="
                  text-red-500
                  hover:text-red-700
                  text-sm
                  transition
                  "
                >
                  🗑
                </button>

              </div>

            </div>

          )
        )}

      </div>

      <div
        className="
        flex
        gap-2
        mt-3
        "
      >

        <input
          type="text"
          placeholder="Add comment..."
          value={text}
          onChange={(e) =>
            setText(e.target.value)
          }
          className="
          flex-1
          border
          border-slate-300
          rounded-lg
          px-3
          py-2
          "
        />

        <button
          onClick={handleComment}
          className="
          bg-indigo-600
          hover:bg-indigo-700
          text-white
          px-4
          py-2
          rounded-lg
          "
        >
          Post
        </button>

      </div>

    </div>

  );

}

export default CommentSection;