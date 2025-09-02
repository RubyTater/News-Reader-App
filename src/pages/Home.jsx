import { Link } from "react-router-dom";

export default function Home() {
  const dummyArticles = [
    {
      id: 1,
      image: "https://source.unsplash.com/400x300/?technology",
      title: "AI Breakthrough Speeds Up Drug Discovery",
      summary: "Researchers unveiled a model that reduces screening time by 60%...",
      source: "Tech Daily",
      date: "Aug 17, 2025"
    },
    {
      id: 2,
      image: "https://source.unsplash.com/400x300/?business",
      title: "Stock Market Rebounds After Volatile Week",
      summary: "Investors regained confidence after central bank reassurances...",
      source: "Finance World",
      date: "Aug 16, 2025"
    }
  ];

  return (
    <div className="max-w-6xl mx-auto p-6 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
      {dummyArticles.map((article) => {
        const { id, image, title, summary, source, date } = article;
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
      )})}
    </div>
  );
}
