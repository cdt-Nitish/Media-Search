import React from 'react'
import { useDispatch } from 'react-redux';
import { addCollection, addedToast } from '../redux/features/CollectionSlice';

const ResultCard = ({item}) => {

     const dispatch = useDispatch();

     const addToCollection = (item) => {
       dispatch(addCollection(item));
       dispatch(addedToast());
     };

  return (
    <article className="group relative h-72 overflow-hidden rounded-2xl border border-white/10 bg-slate-900 shadow-xl shadow-black/10 transition duration-300 hover:-translate-y-1 hover:border-white/20">
      <a target="_blank" rel="noreferrer" className="block h-full" href={item.url}>
        {item.type == "photo" ? (
          <img
            className="h-full w-full object-cover transition duration-500 group-hover:scale-105"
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
            className="h-full w-full object-cover transition duration-500 group-hover:scale-105"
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
            addToCollection(item);
          }}
          className="shrink-0 cursor-pointer rounded-lg bg-white px-3 py-2 text-sm font-semibold text-slate-950 transition hover:bg-indigo-100 active:scale-95"
        >
          Save
        </button>
      </div>
    </article>
  );
}

export default ResultCard
