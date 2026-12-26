import { useDispatch, useSelector } from "react-redux";
import { setActiveTab } from "../redux/features/searchSlice";

const Tabs = () => {
  const tabs = ["photos", "videos", "gif"];

  const dispatch = useDispatch();

  const activeTab = useSelector((state) => state.search.activeTab);

  return (
    <div className="mx-auto flex max-w-7xl gap-2 px-4 py-6 sm:px-6 lg:px-8">
      {tabs.map(function (elem, idx) {
        return (
          <button
            className={`${activeTab == elem ? "bg-indigo-500 text-white shadow-lg shadow-indigo-950/20" : "bg-slate-200 text-slate-600 hover:bg-slate-300 group-data-[theme=dark]:bg-white/[0.07] group-data-[theme=dark]:text-slate-300 group-data-[theme=dark]:hover:bg-white/10 group-data-[theme=dark]:hover:text-white"} cursor-pointer rounded-full px-5 py-2 text-sm font-semibold capitalize transition active:scale-95`}
            key={idx}
            onClick={() => {
              dispatch(setActiveTab(elem));
            }}
          >
            {elem}
          </button>
        );
      })}
    </div>
  );
};

export default Tabs;
