import { useEffect } from "react";
import { FaSearch } from "react-icons/fa";
import { useAppDispatch } from "../../context/AppContext.jsx";
import { useLazySearchUsersQuery } from "../../api.js";
import { addToSearchedUsers } from "../../context/AppContext.jsx";
import { Bounce, toast } from "react-toastify";

const SearchInput = ({ query, onQueryChange }) => {

  const [triggerSearch, { data, isLoading, error }] = useLazySearchUsersQuery();

  const dispatch = useAppDispatch();

  useEffect(() => {
    const delayedSearch = setTimeout(() => {
      if (query.trim().length > 0) {
        triggerSearch(query.trim());
      } else {
        dispatch(addToSearchedUsers([]));
      }
    }, 500); 

    return () => clearTimeout(delayedSearch);
  }, [query, triggerSearch, dispatch]);

  const handleInputChange = (e) => {
    onQueryChange(e.target.value);
  };

  useEffect(() => {
    if (data && data.users) {
      dispatch(addToSearchedUsers(data.users));
      toast.success(data.msg, {
        position: "top-center",
        autoClose: 2500,
        hideProgressBar: false,
        closeOnClick: true,
        pauseOnHover: true,
        draggable: true,
        theme: "colored",
        transition: Bounce,
      });
    }
    if (error) {
      toast.error(error?.data?.msg || error?.message || "Search failed", {
        position: "top-center",
        autoClose: 2500,
        hideProgressBar: false,
        closeOnClick: true,
        pauseOnHover: true,
        draggable: true,
        theme: "colored",
        transition: Bounce,
      });
    }
  }, [data, error, dispatch]);

  return (
    <>
      <div className="mx-auto w-[min(100%-2rem,44rem)] py-9 sm:py-12">
        <p className="inline-flex rounded-full bg-gradient-to-r from-violet-100 to-violet-100 px-3 py-1 text-[11px] font-bold uppercase tracking-[0.18em] text-violet-800 dark:from-violet-500/15 dark:to-violet-500/10 dark:text-violet-200">Discover</p>
        <h1 className="mt-3 text-3xl font-black tracking-tight text-slate-900 dark:text-white sm:text-4xl">Find your people</h1>
        <p className="mt-2 text-sm text-slate-500 dark:text-slate-400">Search the community and start a conversation.</p>
        <label className="mt-6 flex items-center gap-3 rounded-2xl border border-violet-100 bg-white/90 px-4 py-4 shadow-lg shadow-violet-950/5 transition focus-within:border-violet-300 focus-within:ring-4 focus-within:ring-violet-100 dark:border-white/10 dark:bg-[#17131d]/90 dark:focus-within:border-violet-400/40 dark:focus-within:ring-violet-900/20"><FaSearch className="shrink-0 text-violet-600 dark:text-violet-300" /><input aria-label="Search users" className="w-full bg-transparent text-sm outline-none placeholder:text-gray-500" placeholder="Search people by name or email" value={query} onChange={handleInputChange} /></label>
        {isLoading && query && (
          <p className="mt-3 text-center text-sm text-gray-500">Searching...</p>
        )}
        {error && (
          <p className="mt-3 text-center text-sm text-red-500">
            Error searching users
          </p>
        )}
      </div>
    </>
  );
};
export default SearchInput;
