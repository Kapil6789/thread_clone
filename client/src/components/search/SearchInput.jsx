import { useEffect, useState } from "react";
import { FaSearch } from "react-icons/fa";
import { useAppDispatch, useAppState } from "../../context/AppContext.jsx";
import { useLazySearchUsersQuery } from "../../api.js";
import { addToSearchedUsers } from "../../context/AppContext.jsx";
import { Bounce, toast } from "react-toastify";

const SearchInput = () => {

  const [query, setQuery] = useState("");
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
    setQuery(e.target.value);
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
      <div className="mx-auto w-[min(100%-2rem,44rem)] py-12">
        <label className="flex items-center gap-3 rounded-2xl border border-gray-200 bg-gray-50 px-4 py-3.5 focus-within:border-gray-400 dark:border-white/10 dark:bg-white/5"><FaSearch className="shrink-0 text-gray-500" /><input aria-label="Search users" className="w-full bg-transparent text-sm outline-none placeholder:text-gray-500" placeholder="Search people by name or email" value={query} onChange={handleInputChange} /></label>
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
