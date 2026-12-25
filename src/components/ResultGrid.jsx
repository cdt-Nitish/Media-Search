import React, { useEffect } from "react";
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

const ResultGrid = () => {
  const dispatch = useDispatch();
  const { query, activeTab, results, loading, error } = useSelector(
    (store) => store.search,
  );

  const getData = async () => {
    console.log(activeTab);
    try {
      let data;
      if (activeTab === "photos") {
        let response = await fetchPhotos(query);
        data = response.results.map((item) => ({
          id: item.id,
          type: "photo",
          title: item.alt_description || "Photo",
          thumbnail: item.urls.small,
          src: item.urls.full,
          url: item.links.html,
        }));
      }

      if (activeTab === "videos") {
        let response = await fetchVideos(query);

        data = response.videos.map((item) => ({
          id: item.id,
          type: "video",
          title: item.user?.name || "Video",
          thumbnail: item.image,
          src: item.video_files?.[0]?.link,
          url: item.url,
        }));
      }

      if (activeTab === "gif") {
        let response = await fetchGIF(query);

        data = response.data.map((item) => ({
          id: item.id,
          title: item.title || "GIF",
          type: "gif",
          thumbnail: item.images.fixed_height_small.url,
          src: item.images.original.url,
          url: item.embed_url,
        }));
      }
      console.log(data);
      dispatch(setResults(data));
    } catch (err) {
      dispatch(setError(err.message));
    }
  };

  useEffect(
    function () {
      getData();
    },
    [query, activeTab],
  );

  if (error) return <h1>Error</h1>;
  if (loading) return <h1>Loading...</h1>;

  return (
    <div className="flex justify-center w-full flex-wrap gap-6 overflow-auto px-10">
      {results.map((item, idx) => {
        return (
          <div key={idx}>
            <ResultCard item={item} />
          </div>
        );
      })}
    </div>
  );
};

export default ResultGrid;
