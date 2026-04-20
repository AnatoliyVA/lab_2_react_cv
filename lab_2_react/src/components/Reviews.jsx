import { useEffect, useState } from "react";

function Reviews() {
  const [comments, setComments] = useState([]);

  useEffect(() => {
    fetch("https://jsonplaceholder.typicode.com/posts/2/comments")
      .then(res => res.json())
      .then(data => setComments(data))
      .catch(err => console.log(err));
  }, []);

  return (
    <div className="mt-6 px-4">
      <h2 className="text-xl font-semibold mb-4 text-black dark:text-white">
        Відгуки
      </h2>

      <div className="space-y-4">
        {comments.map(comment => (
          <div
            key={comment.id}
            className="p-4 rounded-xl shadow bg-white dark:bg-slate-800 text-black dark:text-white"
          >
            <h4 className="font-semibold">{comment.name}</h4>
            <p className="text-sm mt-1">{comment.body}</p>
            <small className="text-gray-500 dark:text-gray-400">
              {comment.email}
            </small>
          </div>
        ))}
      </div>
    </div>
  );
}

export default Reviews;