import { useState, useEffect, useRef } from "react";
import axios, { type AxiosResponse } from "axios";
import type { NewsApiCategory } from "@/types/category";

export interface NewsArticle {
  source: { id: string | null; name: string };
  author: string | null;
  title: string;
  description: string | null;
  url: string;
  urlToImage: string | null;
  publishedAt: string;
  content: string | null;
}

interface NewsApiResponse {
  status: string;
  totalResults: number;
  articles: NewsArticle[];
}

interface FetchNewsOptions {
  category?: NewsApiCategory | "all";
  q?: string;
  page: number;
  pageSize: number;
}

export function useFetchNews({ category = "all", q, page, pageSize }: FetchNewsOptions) {
  const [articles, setArticles] = useState<NewsArticle[]>([]);
  const [totalResults, setTotalResults] = useState(0);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const abortController = useRef<AbortController | null>(null);

  useEffect(() => {
    const fetchNews = async () => {
      setLoading(true);
      setError(null);

      if (abortController.current) abortController.current.abort();
      const controller = new AbortController();
      abortController.current = controller;

      try {
        let endpoint = "";
        const params: Record<string, string> = {
          apiKey: import.meta.env.VITE_NEWS_API_KEY,
        };

        if (q && q !== "latest") {
          endpoint = "everything";
          params.q = q;
          params.page = "1";
          params.pageSize = "100";
        } else if (!category || category === "all") {
          endpoint = "everything";
          params.q = "latest";
          params.page = String(page);
          params.pageSize = String(pageSize);
        } else {
          endpoint = "top-headlines";
          params.category = category;
          params.country = "us";
          params.page = String(page);
          params.pageSize = String(pageSize);
        }

        const response: AxiosResponse<NewsApiResponse> = await axios.get(`https://newsapi.org/v2/${endpoint}`, {
          params,
          signal: controller.signal,
        });

        const data = response.data;

        if (data.articles.length > 0) {

          setArticles(data.articles);
          setTotalResults(data.totalResults);
          setError(null);
        } else {
          setArticles([]);
          setTotalResults(0);
          setError("No articles found");
        }
      } catch (err) {
        if (axios.isAxiosError(err)) {
          console.error(err.response?.data || err.message);
          setError("Failed to load news. Please try again later.");
        } else {
          console.error(err);
          setError("Failed to load news. Please try again later.");
        }
      } finally {
        setLoading(false);
      }
    };

    fetchNews();

    return () => {
      if (abortController.current) abortController.current.abort();
    };
  }, [category, q, page, pageSize]);

  return { articles, totalResults, loading, error };
}
