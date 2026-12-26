import { useDispatch } from "react-redux";
import {removeCollection,removeToast,} from "../redux/features/CollectionSlice";

const CollectionCard = ({ item }) => {
  const dispatch = useDispatch();

  const removeFromCollection = (item) => {
    dispatch(removeCollection(item.id));
    dispatch(removeToast());
  };
  return (
    <article className="group relative h-72 overflow-hidden rounded-2xl border border-white/10 bg-slate-900 shadow-xl shadow-black/10">
      <a target="_blank" rel="noreferrer" className="block h-full" href={item.url}>
        {item.type == "photo" ? (
          <img
            className="h-full w-full object-cover"
            src={item.src}
            alt=""
          />
        ) : (
          ""
        )}
        {item.type == "video" ? (
          <video
            className="h-full w-full object-cover"
            autoPlay
            loop
            muted
            src={item.src}
          ></video>
        ) : (
          ""
        )}
        {item.type == "gif" ? (
          <img
            className="h-full w-full object-cover"
            src={item.src}
            alt=""
          />
        ) : (
          ""
        )}
      </a>
      <div
        className="absolute inset-x-0 bottom-0 flex items-end justify-between gap-3 bg-gradient-to-t from-slate-950 via-slate-950/90 to-transparent px-4 pb-4 pt-16 text-white"
      >
        <h2 className="line-clamp-2 text-sm font-semibold leading-5">
          {item.title}
        </h2>
        <button
          onClick={() => {
            removeFromCollection(item);
          }}
          className="shrink-0 cursor-pointer rounded-lg border border-white/20 bg-slate-950/80 px-3 py-2 text-sm font-semibold text-white transition hover:border-red-400/50 hover:bg-red-500 active:scale-95"
        >
          Remove
        </button>
      </div>
    </article>
  );
};

export default CollectionCard;
