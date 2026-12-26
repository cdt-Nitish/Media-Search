import { useDispatch } from "react-redux";
import { setPage } from "../redux/features/searchSlice";

const Pagination = ({ page, loading, hasMore }) => {
  const dispatch = useDispatch();

  return (
    <div className="flex items-center justify-center gap-3 py-6">
      <button
        type="button"
        disabled={page === 1 || loading}
        onClick={() => dispatch(setPage(page - 1))}
        className="rounded border border-slate-400 px-3 py-1 text-sm disabled:opacity-40"
      >
        Previous
      </button>

      <span className="text-sm">Page {page}</span>

      <button
        type="button"
        disabled={!hasMore || loading}
        onClick={() => dispatch(setPage(page + 1))}
        className="rounded border border-slate-400 px-3 py-1 text-sm disabled:opacity-40"
      >
        Next
      </button>
    </div>
  );
};

export default Pagination;
