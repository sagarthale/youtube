
import { useEffect, useState } from "react";
import { useSelector } from "react-redux";
import userInstance from "../utils/userInstance";

const Comment = ({ comments, videoId }) => {
  const accessToken = useSelector((state) => state.token.accessToken);

  const [commentText, setCommentText] = useState("");
  const [commentList, setCommentList] = useState(comments);
  const [myChannelId, setMyChannelId] = useState("");
  const [editId, setEditId] = useState(null);
  const [replyText, setReplyText] = useState("");
  const [activeReplyId, setActiveReplyId] = useState(null);

  useEffect(() => {
    setCommentList(comments);
  }, [comments]);

  useEffect(() => {
    if (!accessToken) {
      setMyChannelId("");
      return;
    }

    const getMyChannel = async () => {
      try {
        const response = await userInstance.get("/channels", {
          params: {
            part: "id",
            mine: true,
          },
        });

        setMyChannelId(response.data.items[0]?.id || "");
      } catch (error) {
        console.log(error.response?.data || error.message);
      }
    };

    getMyChannel();
  }, [accessToken]);

  const addCommentHandler = async () => {
    if (!commentText.trim() || !accessToken) return;

    try {
      if (editId) {
        const response = await userInstance.put(
          "/comments",
          {
            id: editId,
            snippet: {
              textOriginal: commentText,
            },
          },
          {
            params: { part: "snippet" },
          }
        );

        setCommentList((prev) =>
          prev.map((item) =>
            item.snippet.topLevelComment.id === editId
              ? {
                  ...item,
                  snippet: {
                    ...item.snippet,
                    topLevelComment: response.data,
                  },
                }
              : item
          )
        );

        setEditId(null);
      } else {
        const response = await userInstance.post(
          "/commentThreads",
          {
            snippet: {
              videoId,
              topLevelComment: {
                snippet: {
                  textOriginal: commentText,
                },
              },
            },
          },
          {
            params: { part: "snippet" },
          }
        );

        setCommentList((prev) => [response.data, ...prev]);
      }

      setCommentText("");
    } catch (error) {
      console.log(error.response?.data || error.message);
    }
  };

  const editCommentHandler = (comment) => {
    setEditId(comment.id);
    setCommentText(
      comment.snippet.textOriginal || comment.snippet.textDisplay
    );
  };

  const deleteCommentHandler = async (commentId) => {
    try {
      await userInstance.delete("/comments", {
        params: { id: commentId },
      });

      setCommentList((prev) =>
        prev.filter(
          (item) => item.snippet.topLevelComment.id !== commentId
        )
      );
    } catch (error) {
      console.log(error.response?.data || error.message);
    }
  };

  const addReplyHandler = async (commentId) => {
    if (!replyText.trim() || !accessToken) return;

    try {
      const response = await userInstance.post(
        "/comments",
        {
          snippet: {
            parentId: commentId,
            textOriginal: replyText,
          },
        },
        {
          params: { part: "snippet" },
        }
      );

      setCommentList((prev) =>
        prev.map((item) =>
          item.snippet.topLevelComment.id === commentId
            ? {
                ...item,
                replies: {
                  comments: [
                    ...(item.replies?.comments || []),
                    response.data,
                  ],
                },
              }
            : item
        )
      );

      setReplyText("");
      setActiveReplyId(null);
    } catch (error) {
      console.log(error.response?.data || error.message);
    }
  };

  return (
    <div className="comments-section">
      <input
        type="text"
        placeholder="Write a comment..."
        value={commentText}
        onChange={(e) => setCommentText(e.target.value)}
      />

      <button onClick={addCommentHandler} disabled={!accessToken}>
        {editId ? "Update Comment" : "Post Comment"}
      </button>

      {commentList.map((item) => {
        const comment = item.snippet.topLevelComment;

        return (
          <div className="comment" key={item.id}>
            <h4>{comment.snippet.authorDisplayName}</h4>

            <p>{comment.snippet.textDisplay}</p>

            {item.replies?.comments?.map((reply) => (
              <div className="reply" key={reply.id}>
                <h4>{reply.snippet.authorDisplayName}</h4>
                <p>{reply.snippet.textDisplay}</p>
              </div>
            ))}

            <div className="comment-actions">
              <button
                className="comment-btn"
                onClick={() => {
                  setActiveReplyId(
                    activeReplyId === comment.id ? null : comment.id
                  );
                  setReplyText("");
                }}
              >
                Reply
              </button>

              {myChannelId === comment.snippet.authorChannelId?.value && (
                <>
                  <button
                    className="comment-btn"
                    onClick={() => editCommentHandler(comment)}
                  >
                    Edit
                  </button>

                  <button
                    className="comment-btn"
                    onClick={() => deleteCommentHandler(comment.id)}
                  >
                    Delete
                  </button>
                </>
              )}
            </div>

            {activeReplyId === comment.id && (
              <div className="reply-input">
                <input
                  type="text"
                  placeholder="Write a reply..."
                  value={replyText}
                  onChange={(e) => setReplyText(e.target.value)}
                />

                <button
                  disabled={!accessToken || !replyText.trim()}
                  onClick={() => addReplyHandler(comment.id)}
                >
                  Post Reply
                </button>
              </div>
            )}
          </div>
        );
      })}
    </div>
  );
};

export default Comment;

