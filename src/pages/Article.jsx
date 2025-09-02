import { useParams, Link } from "react-router-dom";
import { useStore } from "../components/store";

export default function Article() {
  const { id } = useParams();
  const { articles } = useStore();

  const article = articles.find((a) => a.uri === id || a.id === id);
  console.log(article);

  if (!article) {
    return <p className="p-6">Article not found. Try going back.</p>;
  }


  return (
    <div className="max-w-3xl mx-auto p-6">
      <Link to="/" className="text-blue-600 hover:underline">← Back</Link>
      <h1 className="text-3xl font-bold mt-4">
        AI Breakthrough Speeds Up Drug Discovery
      </h1>
      <p className="text-sm text-gray-500 mt-1">Tech Daily · Aug 17, 2025</p>
      <img
        src="https://source.unsplash.com/1200x600/?ai"
        alt="article hero"
        className="rounded-xl my-6"
      />
      <div className="space-y-4 text-gray-700 leading-relaxed">
        <p>
          Scientists at MIT developed an AI model that reduces drug screening
          time by more than 60%, paving the way for faster pharmaceutical
          discoveries...
        </p>
        <p>
          The technology combines deep learning with biological datasets to
          analyze potential compounds...
        </p>
      </div>
    </div>
  );
}
