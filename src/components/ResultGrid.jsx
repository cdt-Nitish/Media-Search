import React, { useEffect, useState } from "react";
import { fetchPhotos, fetchGIF, fetchVideos } from "../api/mediaApi";
import {
  setActiveTab,
  setQuery,
  setLoading,
  setError,
  setResults,
} from "../redux/features/searchSlice";
import { useDispatch, useSelector } from "react-redux";
import ResultCard from "./ResultCard";
import Pagging from "./Pagging";

const ResultGrid = () => {
  const dispatch = useDispatch();
  const { query, activeTab, results, loading, error ,page} = useSelector(
    (store) => store.search,
  );

  const [hasMore,setHasMore]=useState(false);

  const getData = async () => {
    dispatch(setLoading(true));
    try {
      let data;
      if (activeTab === "photos") {
        let response = await fetchPhotos(query,page);
        data = response.results.map((item) => ({
          id: item.id,
          type: "photo",
          title: item.alt_description || "Photo",
          thumbnail: item.urls.small,
          src: item.urls.full,
          url: item.links.html,
        }));
        setHasMore(page < response.total_pages);

      }

      if (activeTab === "videos") {
        let response = await fetchVideos(query,page);

        data = response.videos.map((item) => ({
          id: item.id,
          type: "video",
          title: item.user?.name || "Video",
          thumbnail: item.image,
          src: item.video_files?.[0]?.link,
          url: item.url,
        }));
        setHasMore(Boolean(response.next_page));

      }

      if (activeTab === "gif") {
        let response = await fetchGIF(query,page);

        data = response.data.map((item) => ({
          id: item.id,
          title: item.title || "GIF",
          type: "gif",
          thumbnail: item.images.fixed_height_small.url,
          src: item.images.original.url,
          url: item.embed_url,
        }));
        const { offset, count, total_count } = response.pagination;
        setHasMore(offset + count < total_count);
      }
      dispatch(setResults(data));
    } catch (err) {
      dispatch(setError(err.message));
    }
  };

  useEffect(
    function () {
      getData();
    },
    [query, activeTab,page,dispatch],
  );

  if (error)
    return (
      <div className="mx-4 rounded-2xl border border-red-400/20 bg-red-400/10 px-6 py-10 text-center text-red-200 sm:mx-auto sm:max-w-2xl">
        <p className="font-semibold">Could not load results</p>
        <p className="mt-1 text-sm text-red-200/70">{error}</p>
      </div>
    );

  if (loading)
    return (
      <div className="mx-auto grid max-w-7xl grid-cols-1 gap-5 px-4 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 sm:px-6 lg:px-8">
        {[...Array(8)].map((_, index) => (
          <div key={index} className="h-72 animate-pulse rounded-2xl bg-white/[0.07]" />
        ))}
      </div>
    );

  return (
    <>
      <div className="mx-auto grid max-w-7xl grid-cols-1 gap-5 px-4 pb-12 sm:grid-cols-2 sm:px-6 lg:grid-cols-3 lg:px-8 xl:grid-cols-4">
        {results.map((item) => (
          <ResultCard key={item.id} item={item} />
        ))}
      </div>
        <Pagging page={page} loading={loading} hasMore={hasMore} />
    </>
  );
};

export default ResultGrid;
