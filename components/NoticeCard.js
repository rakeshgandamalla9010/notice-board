import Link from "next/link";

export default function NoticeCard({ notice, onDelete }) {
  return (
    <div className="bg-white rounded-lg shadow-md p-5 border">

      <div className="flex justify-between items-start">

        <div>
          <h2 className="text-xl font-bold">
            {notice.title}
          </h2>

          <p className="text-gray-500">
            {notice.category}
          </p>
        </div>
        {notice.image && (
                <img
                src={notice.image}
                alt={notice.title}
                className="w-full h-48 object-cover rounded mt-4"
            />
        )}
        {notice.priority === "Urgent" && (
          <span className="bg-red-600 text-white px-3 py-1 rounded">
            Urgent
          </span>
        )}
      </div>

      <p className="mt-4">
        {notice.body}
      </p>

      {notice.image && (
  <img
    src={notice.image}
    alt={notice.title}
    className="w-full h-48 object-cover rounded mt-4"
  />
)}
      <p className="mt-4 text-sm text-gray-500">
        Publish:
        {" "}
                            {notice.publishDate.slice(0, 10)}
      </p>

      <div className="flex gap-3 mt-5">

        <Link
          href={`/notice/edit/${notice.id}`}
          className="bg-blue-600 text-white px-4 py-2 rounded"
        >
          Edit
        </Link>

        <button
          onClick={() => onDelete(notice.id)}
          className="bg-red-600 text-white px-4 py-2 rounded"
        >
          Delete
        </button>

      </div>

    </div>
  );
}