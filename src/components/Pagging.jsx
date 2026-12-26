import { useDispatch } from "react-redux";
import { setPage } from "../redux/features/searchSlice";

const Pagging = ({ page, loading, hasMore }) => {
  const dispatch = useDispatch();

  return (
    <div className="flex items-center justify-center gap-4 py-8">
      <button
        type="button"
        disabled={page === 1 || loading}
        onClick={() => dispatch(setPage(page - 1))}
        className="rounded-lg bg-slate-200 px-4 py-2 text-sm font-semibold text-slate-800 disabled:cursor-not-allowed disabled:opacity-50"
      >
        Previous
      </button>

      <span>Page {page}</span>

      <button
        type="button"
        disabled={!hasMore || loading}
        onClick={() => dispatch(setPage(page + 1))}
        className="rounded-lg bg-indigo-500 px-4 py-2 text-sm font-semibold text-white disabled:cursor-not-allowed disabled:opacity-50"
      >
        Next
      </button>
    </div>
  );
};

export default Pagging;
