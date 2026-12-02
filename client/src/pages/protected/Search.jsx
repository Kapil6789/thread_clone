import ProfileBar from "../../components/search/ProfileBar";
import SearchInput from "../../components/search/SearchInput";
import EmptyState from "../../components/common/EmptyState.jsx";
import { useAppState, useAppDispatch } from "../../context/AppContext.jsx";
import { useEffect, useState } from "react";
import { addToSearchedUsers } from "../../context/AppContext.jsx";

const Search = () => {
  const { searchedUsers } = useAppState();
  const dispatch = useAppDispatch();
  const [query, setQuery] = useState("");

  // Clear search results when component unmounts
  useEffect(() => {
    return () => {
      dispatch(addToSearchedUsers([]));
    };
  }, [dispatch]);

  return (
    <main className="min-h-[calc(100vh-4.5rem)] pb-24">
      <SearchInput query={query} onQueryChange={setQuery} />
      <div className="mx-auto mb-5 flex w-full flex-col gap-3">
        {searchedUsers?.length > 0 ? (
          searchedUsers.map((e) => {
            return <ProfileBar key={e.id} e={e} />;
          })
        ) : query.trim() ? (
          <EmptyState eyebrow="Search complete" icon="⌕" title="No people found" description="Try another name or email to discover more people." />
        ) : (
          <EmptyState eyebrow="Discover" icon="⌕" title="Find your next conversation" description="Look for people by their name or email address." />
        )}
      </div>
    </main>
  );
};
export default Search;
