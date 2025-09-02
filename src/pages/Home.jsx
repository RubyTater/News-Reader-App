import axios from "axios";
import { useEffect, useState } from "react";
import NewsCard from "../components/NewsCard";
import { useStore } from "../components/store";

export default function Home() {
  const { articles, setArticles } = useStore();
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState(null);

  const payload = {
    "query": {
        "$query": {
            "$and": [
                {
                    "$or": [
                        {
                            "locationUri": "http://en.wikipedia.org/wiki/Greater_Accra_Region"
                        },
                        {
                            "locationUri": "http://en.wikipedia.org/wiki/London"
                        }
                    ]
                },
                {
                    "dateStart": "2025-06-02",
                    "dateEnd": "2025-09-02",
                    "lang": "eng"
                }
            ]
        }
    },
    "resultType": "articles",
    "articlesSortBy": "date",
    "includeArticleCategories": true,
    "includeArticleImage": true,
    "includeConceptTrendingScore": true,
    "includeSourceDescription": true,
    "apiKey": "ce4e80d3-07c2-498b-a13f-6eddbee3ac5b"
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
      {articles.map((article) => (
        <NewsCard 
          key={article.id}
          {...article}
        />
      ))}
    </div>
  );
}
