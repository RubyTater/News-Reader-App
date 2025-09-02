import { Link } from "react-router-dom";

export default function NewsCard({ id, image, title, summary, source, date }) {
  return (
    <div className="bg-white rounded-xl shadow hover:shadow-lg transition overflow-hidden">
      <img src={image} alt={title} className="w-full h-48 object-cover" />
      <div className="p-4 flex flex-col gap-2">
        <span className="text-xs text-gray-500">{source} · {date}</span>
        <h2 className="text-lg font-semibold">{title}</h2>
        <p className="text-sm text-gray-600 line-clamp-3">{summary}</p>
        <Link
          to={`/article/${id}`}
          className="text-blue-600 text-sm font-medium mt-2 hover:underline"
        >
          Read more →
        </Link>
      </div>
    </div>
  );
}
