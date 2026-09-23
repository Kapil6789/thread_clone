import ProfileBar from "../../components/search/ProfileBar";
import SearchInput from "../../components/search/SearchInput";
import { useAppState, useAppDispatch } from "../../context/AppContext.jsx";
import { useEffect } from "react";
import { addToSearchedUsers } from "../../context/AppContext.jsx";

const Search = () => {
  const { searchedUsers } = useAppState();
  const dispatch = useAppDispatch();

  // Clear search results when component unmounts
  useEffect(() => {
    return () => {
      dispatch(addToSearchedUsers([]));
    };
  }, [dispatch]);

  return (
    <>
      <SearchInput />
      <div className="mx-auto mb-5 flex w-full flex-col gap-1">
        {searchedUsers && searchedUsers.length > 0 ? (
          searchedUsers.map((e) => {
            return <ProfileBar key={e.id} e={e} />;
          })
        ) : searchedUsers && searchedUsers.length === 0 ? (
          <p className="mb-5 text-center text-sm text-gray-500">No users found</p>
        ) : (
          <p className="mb-5 text-center text-sm text-gray-500">Start searching...</p>
        )}
      </div>
    </>
  );
};
export default Search;
