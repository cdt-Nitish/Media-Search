import { useState } from "react";
import { useDispatch } from "react-redux";
import { setQuery } from "../redux/features/searchSlice";

const SearchBar = () => {
  const [text, setText] = useState("");

  const dispatch = useDispatch();

  const submitHandler = (e) => {
    e.preventDefault();
    const nextQuery = text.trim();
    if (!nextQuery) return;

    dispatch(setQuery(nextQuery));
    setText("");
  };

  return (
    <div className="mx-auto max-w-4xl px-4 pt-8 sm:px-6 sm:pt-12">
      <form
        onSubmit={submitHandler}
        className="flex flex-col gap-3 rounded-2xl border border-slate-200 bg-white p-3 shadow-xl shadow-slate-900/5 group-data-[theme=dark]:border-white/10 group-data-[theme=dark]:bg-white/[0.06] group-data-[theme=dark]:shadow-black/20 sm:flex-row"
      >
        <input
          value={text}
          onChange={(e) => setText(e.target.value)}
          required
          className="min-w-0 flex-1 rounded-xl border-0 bg-slate-100 px-4 py-3 text-base text-slate-900 outline-none ring-1 ring-slate-200 placeholder:text-slate-500 focus:ring-2 focus:ring-indigo-500 group-data-[theme=dark]:bg-slate-950/50 group-data-[theme=dark]:text-white group-data-[theme=dark]:ring-white/10 sm:px-5 sm:text-lg"
          type="text"
          placeholder="Search photos, videos, and GIFs..."
        />

        <button
          type="submit"
          className="cursor-pointer rounded-xl bg-indigo-500 px-6 py-3 font-semibold text-white shadow-lg shadow-indigo-950/40 transition hover:bg-indigo-400 active:scale-[0.98]"
        >
          Search
        </button>
      </form>
    </div>
  );
};

export default SearchBar;
