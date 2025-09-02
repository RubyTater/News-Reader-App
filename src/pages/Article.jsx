import { useParams, Link } from "react-router-dom";
import { useStore } from "../components/store";

export default function Article() {
  const { id } = useParams();
  const { articles } = useStore();

  const article = articles.find((a) => a.uri === id || a.id === id);

  if (!article) {
    return <p className="p-6">Article not found. Try going <Link to="/" className="text-blue-600 hover:underline">← Back</Link>.</p>;
  }


  return (
    <div className="max-w-3xl mx-auto p-6">
      <Link to="/" className="text-blue-600 hover:underline">← Back</Link>
      <h1 className="text-3xl font-bold mt-4">
        {article.title}
      </h1>
      <p className="text-sm text-gray-500 mt-1">{article.source} · {article.date}</p>
      <img
        src={article.image}
        alt="article hero"
        className="rounded-xl my-6"
      />
      <div className="space-y-4 text-gray-700 leading-relaxed">
        <p>
         {article.summary}
        </p>
      </div>
    </div>
  );
}
