import { createContext, useContext, useMemo, useReducer } from "react";

const AppContext = createContext(null);

const normalizeUser = (user = {}) => ({
  ...user,
  id: user.id ?? user._id,
  _id: user._id ?? user.id,
  username: user.username ?? user.userName,
  userName: user.userName ?? user.username,
});

const normalizePost = (post) => post && ({
  ...post,
  id: post.id ?? post._id,
  _id: post._id ?? post.id,
  admin: normalizeUser(post.admin),
  author: normalizeUser(post.author),
});

const initialState = {
  openAddPostModal: false,
  openEditProfileModal: false,
  anchorE1: null,
  anchorE2: null,
  darkMode: false,
  myInfo: {},
  user: {},
  allPosts: [],
  postId: null,
  searchedUsers: [],
};

export const addPostModal = (payload) => ({ type: "addPostModal", payload });
export const editProfileModal = (payload) => ({ type: "editProfileModal", payload });
export const toggleMainMenu = (payload) => ({ type: "toggleMainMenu", payload });
export const toggleMyMenu = (payload) => ({ type: "toggleMyMenu", payload });
export const toggleColorMode = () => ({ type: "toggleColorMode" });
export const addMyInfo = (payload) => ({ type: "addMyInfo", payload });
export const addUser = (payload) => ({ type: "addUser", payload });
export const addSingle = (payload) => ({ type: "addSingle", payload });
export const addToAllPost = (payload) => ({ type: "addToAllPost", payload });
export const deleteThePost = (payload) => ({ type: "deleteThePost", payload });
export const addPostId = (payload) => ({ type: "addPostId", payload });
export const addToSearchedUsers = (payload) => ({ type: "addToSearchedUsers", payload });

function reducer(state, action) {
  switch (action.type) {
    case "addPostModal": return { ...state, openAddPostModal: action.payload };
    case "editProfileModal": return { ...state, openEditProfileModal: action.payload };
    case "toggleMainMenu": return { ...state, anchorE1: action.payload };
    case "toggleMyMenu": return { ...state, anchorE2: action.payload };
    case "toggleColorMode": return { ...state, darkMode: !state.darkMode };
    case "addMyInfo": return { ...state, myInfo: normalizeUser(action.payload?.me || action.payload?.user || action.payload || {}) };
    case "clearSession": return { ...initialState, darkMode: state.darkMode };
    case "addUser": return { ...state, user: action.payload };
    case "addPostId": return { ...state, postId: typeof action.payload === "object" ? action.payload?._id ?? action.payload?.id ?? null : action.payload };
    case "addToSearchedUsers": return { ...state, searchedUsers: action.payload };
    case "addSingle": {
      const item = normalizePost(action.payload?.newPost ?? action.payload?.post ?? action.payload);
      const posts = [item, ...state.allPosts.filter((post) => post?.id !== item?.id)];
      return { ...state, allPosts: posts };
    }
    case "addToAllPost": {
      const incoming = (action.payload?.posts ?? action.payload?.allPost ?? []).map(normalizePost);
      const posts = [...state.allPosts];
      for (const post of incoming) {
        const index = posts.findIndex((item) => item?.id === post?.id);
        if (index < 0) posts.push(post); else posts[index] = post;
      }
      return { ...state, allPosts: posts };
    }
    case "deleteThePost": {
      const id = state.postId ?? action.payload?._id ?? action.payload?.id;
      return { ...state, allPosts: state.allPosts.filter((post) => post?.id !== id) };
    }
    default: return state;
  }
}

export function AppProvider({ children }) {
  const [state, dispatch] = useReducer(reducer, initialState);
  const value = useMemo(() => ({ state, dispatch }), [state]);
  return <AppContext.Provider value={value}>{children}</AppContext.Provider>;
}

export function useAppState(selector = (state) => state) {
  const context = useContext(AppContext);
  if (!context) throw new Error("useAppState must be used inside AppProvider");
  return selector(context.state);
}

export function useAppDispatch() {
  const context = useContext(AppContext);
  if (!context) throw new Error("useAppDispatch must be used inside AppProvider");
  return context.dispatch;
}
