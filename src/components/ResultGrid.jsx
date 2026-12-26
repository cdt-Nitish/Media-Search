import { useEffect, useState } from "react";
import { fetchPhotos, fetchGIF, fetchVideos } from "../api/mediaApi";
import {
  setLoading,
  setError,
  setResults,
} from "../redux/features/searchSlice";
import { useDispatch, useSelector } from "react-redux";
import ResultCard from "./ResultCard";
import Pagination from "./Pagination";

const ResultGrid = () => {
  const dispatch = useDispatch();
  const { query, activeTab, results, loading, error, page } = useSelector(
    (store) => store.search,
  );

  const [hasMore, setHasMore] = useState(false);

  const getData = async () => {
    dispatch(setLoading(true));
    try {
      let data = [];
      if (activeTab === "photos") {
        const response = await fetchPhotos(query, page);
        data = response.results.map((item) => ({
          id: item.id,
          type: "photo",
          title: item.alt_description || item.description || "Untitled photo",
          thumbnail: item.urls.small,
          src: item.urls.full,
          url: item.links.html,
        }));
        setHasMore(page < response.total_pages);
      } else if (activeTab === "videos") {
        const response = await fetchVideos(query, page);

        data = response.videos.map((item) => ({
          id: item.id,
          type: "video",
          title: item.user?.name
            ? `Video by ${item.user.name}`
            : "Untitled video",
          thumbnail: item.image,
          src: item.video_files?.[0]?.link,
          url: item.url,
        }));
        setHasMore(Boolean(response.next_page));
      } else if (activeTab === "gif") {
        const response = await fetchGIF(query, page);
        data = response.data.map((item) => ({
          id: item.id,
          title: item.title || "Untitled GIF",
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
    [query, activeTab, page, dispatch],
  );

  if (error)
    return (
      <div className="px-4 py-8 text-center text-red-500">
        <p>Could not load results: {error}</p>
      </div>
    );

  if (loading)
    return (
      <p className="py-8 text-center text-sm">Loading results...</p>
    );

  return (
    <>
      <div className="mx-auto grid max-w-7xl grid-cols-1 gap-5 px-4 pb-12 sm:grid-cols-2 sm:px-6 lg:grid-cols-3 lg:px-8 xl:grid-cols-4">
        {results.map((item) => (
          <ResultCard key={item.id} item={item} />
        ))}
      </div>
      <Pagination page={page} loading={loading} hasMore={hasMore} />
    </>
  );
};

export default ResultGrid;
