import { create } from "zustand";

export const useStore = create((set) => ({
  articles: [],
  setArticles: (articles) => set({ articles }),
  getArticleById: (id) =>
    get().articles.find((article) => article.uri === id || article.id === id),
}));