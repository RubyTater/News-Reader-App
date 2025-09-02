import axios from "axios";
import { useEffect, useState } from "react";
import { Link } from "react-router-dom";

export default function Home() {
  const [articles, setArticles] = useState([]);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState(null);

  console.log(articles);

  const payload = {
    query: {
      $query: {
        $and: [
          {
            locationUri: "http://en.wikipedia.org/wiki/Greater_Accra_Region",
          },
          {
            lang: "eng",
          },
        ],
      },
      $filter: {
        forceMaxDataTimeWindow: "31",
      },
    },
    resultType: "articles",
    articlesSortBy: "date",
    includeArticleCategories: true,
    includeArticleImage: true,
    includeConceptTrendingScore: true,
    includeSourceDescription: true,
    apiKey: "ce4e80d3-07c2-498b-a13f-6eddbee3ac5b",
  };

  useEffect(() => {
    const fetchArticles = async () => {
      setLoading(true);
      setError(null); 

      try {
        const { data } = await axios.post(
          "https://eventregistry.org/api/v1/article/getArticles",
          payload,
          {
            headers: { "Content-Type": "application/json" },
          }
        );
        setArticles(data.articles.results.map((i) => ({
          id: i.uri, image: i.image, title: i.title, summary: i.body, source: i.source.title, date: i.date
        })));
      } catch (err) {
        console.error("Error fetching articles:", err);
        setError("Failed to load articles. Please try again.");
      } finally {
        setLoading(false); // stop loading whether success or fail
      }
    };

    if (articles.length === 0) fetchArticles();
  }, [articles.length]);

  if (loading) {
    return <p className="text-center text-gray-500 mt-6">Loading articles...</p>;
  }

  if (error) {
    return <p className="text-center text-red-500 mt-6">{error}</p>;
  }

  return (
    <div className="max-w-6xl mx-auto p-6 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
      {articles.map((article) => {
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
