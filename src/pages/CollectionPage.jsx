import { useDispatch, useSelector } from "react-redux";
import CollectionCard from "../components/CollectionCard";
import { clearCollection } from "../redux/features/CollectionSlice";

const CollectionPage = () => {
  const collection = useSelector((state) => state.collection.items);

  const dispatch = useDispatch();

  const clearAll = () => {
    dispatch(clearCollection());
  };

  return (
    <div className="mx-auto max-w-7xl px-4 py-8 sm:px-6 lg:px-8">
      {collection.length > 0 ? (
        <div className="mb-6 flex items-center justify-between">
          <div>
            <p className="text-sm font-medium text-indigo-600 group-data-[theme=dark]:text-indigo-400">Saved media</p>
            <h2 className="mt-1 text-3xl font-bold">Your Collection</h2>
          </div>
          <button
            onClick={() => {
              clearAll();
            }}
            className="cursor-pointer rounded-xl border border-red-400/20 bg-red-500/10 px-4 py-2.5 text-sm font-semibold text-red-300 transition hover:bg-red-500 hover:text-white active:scale-95"
          >
            Clear Collection
          </button>
        </div>
      ) : (
        <div className="mx-auto mt-16 max-w-md rounded-3xl border border-white/10 bg-white/[0.04] px-6 py-14 text-center">
          <div className="mx-auto grid size-14 place-items-center rounded-2xl bg-white/[0.07] text-2xl">+</div>
          <h2 className="mt-5 text-xl font-bold">Your collection is empty</h2>
          <p className="mt-2 text-sm text-slate-500 group-data-[theme=dark]:text-slate-400">Save photos, videos, and GIFs to find them here.</p>
        </div>
      )}

      <div className="grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">
        {collection.map((item) => (
          <CollectionCard key={item.id} item={item} />
        ))}
      </div>
    </div>
  );
};

export default CollectionPage;
