import { useCallback, useEffect, useState } from "react";
import { useAppDispatch } from "./context/AppContext";
import { addMyInfo, addSingle, addToAllPost, addToSearchedUsers, addUser, deleteThePost } from "./context/AppContext";

const configuredApiUrl = import.meta.env.VITE_API_URL;
const apiUrl = new URL(configuredApiUrl || window.location.origin);
if (!configuredApiUrl) {
  apiUrl.port = "5000";
  apiUrl.pathname = "/api/v1";
}

const isLocalHost = (hostname) => hostname === "localhost" || hostname === "127.0.0.1";
if (isLocalHost(window.location.hostname) && isLocalHost(apiUrl.hostname)) {
  apiUrl.hostname = window.location.hostname;
}

const API_URL = apiUrl.toString().replace(/\/$/, "");

async function request(path, options = {}) {
  const response = await fetch(`${API_URL}${path}`, {
    credentials: "include",
    ...options,
    headers: options.body instanceof FormData
      ? options.headers
      : { "Content-Type": "application/json", ...options.headers },
  });
  const responseText = await response.text();
  let data = {};
  if (responseText) {
    try {
      data = JSON.parse(responseText);
    } catch {
      data = { message: responseText.slice(0, 240) };
    }
  }
  if (!response.ok) throw { data, status: response.status };
  return data;
}

function useQuery(path, onData, enabled = true) {
  const dispatch = useAppDispatch();
  const [data, setData] = useState();
  const [isLoading, setIsLoading] = useState(enabled);
  const [error, setError] = useState();
  const refetch = useCallback(async () => {
    if (!path || !enabled) return;
    setIsLoading(true);
    try {
      const result = await request(path);
      setData(result);
      setError(undefined);
      onData?.(dispatch, result);
      return result;
    } catch (cause) {
      setError(cause);
      return undefined;
    } finally {
      setIsLoading(false);
    }
  }, [path, enabled, dispatch]);
  useEffect(() => {
    refetch();
    const refresh = () => refetch();
    window.addEventListener("app:data-changed", refresh);
    return () => window.removeEventListener("app:data-changed", refresh);
  }, [refetch]);
  return { data, isLoading, isError: Boolean(error), error, refetch };
}

function useMutation(pathFor, method, options = {}) {
  const dispatch = useAppDispatch();
  const [result, setResult] = useState({ isLoading: false, isSuccess: false, isError: false });
  const trigger = useCallback(async (arg) => {
    setResult({ isLoading: true, isSuccess: false, isError: false });
    try {
      const path = pathFor(arg);
      const body = options.body ? options.body(arg) : arg;
      const data = await request(path, {
        method,
        ...(body === undefined ? {} : { body: body instanceof FormData ? body : JSON.stringify(body) }),
      });
      options.onSuccess?.(dispatch, data, arg);
      window.dispatchEvent(new Event("app:data-changed"));
      const success = { data, isLoading: false, isSuccess: true, isError: false };
      setResult(success);
      return data;
    } catch (error) {
      const failure = { error, isLoading: false, isSuccess: false, isError: true };
      setResult(failure);
      return undefined;
    }
  }, [pathFor, method, options, dispatch]);
  return [trigger, result];
}

export const useMyInfoQuery = () => useQuery("/user/me", (dispatch, data) => dispatch(addMyInfo(data)));
export const useUserDetailsQuery = (id) => useQuery(id ? `/user/${id}` : null, (dispatch, data) => dispatch(addUser(data)), Boolean(id));
export function useLazySearchUsersQuery() {
  const dispatch = useAppDispatch();
  const [state, setState] = useState({ isLoading: false });
  const trigger = useCallback(async (query) => {
    setState({ isLoading: true });
    try {
      const data = await request(`/user/search/${encodeURIComponent(query)}`);
      dispatch(addToSearchedUsers(data.users || []));
      setState({ data, isLoading: false });
      return data;
    } catch (error) {
      dispatch(addToSearchedUsers([]));
      setState({ error, isLoading: false });
    }
  }, [dispatch]);
  return [trigger, state];
}
export const useAllPostQuery = (page) => useQuery(`/post?page=${page}`, (dispatch, data) => dispatch(addToAllPost(data)));
export const useListPostsQuery = useAllPostQuery;
export const useSinglePostQuery = (id) => useQuery(id ? `/post/${id}` : null, (dispatch, data) => dispatch(addSingle(data)), Boolean(id));

export const useSigninMutation = () => useMutation(() => "/user/signin", "POST", {
  onSuccess: (dispatch, data) => dispatch(addMyInfo(data)),
});
export const useLoginMutation = () => useMutation(
  () => "/user/login",
  "POST",
  {
    body: (data) => ({ username: (data.username || data.email || "").trim(), password: data.password }),
    onSuccess: (dispatch, data) => dispatch(addMyInfo(data)),
  }
);
export const useLogoutMeMutation = () => useMutation(() => "/user/logout", "POST", {
  onSuccess: (dispatch) => dispatch({ type: "clearSession" }),
});
export const useFollowUserMutation = () => useMutation((id) => `/user/follow/${id}`, "PUT", { body: () => undefined });
export const useUpdateProfileMutation = () => useMutation(() => "/user/update", "PUT");
export const useAddPostMutation = () => useMutation(() => "/post/addPost", "POST", { onSuccess: (dispatch, data) => dispatch(addSingle(data)) });
export const useDeletePostMutation = () => useMutation((id) => `/post/${id}`, "DELETE", { body: () => undefined, onSuccess: (dispatch, data) => dispatch(deleteThePost(data)) });
export const useLikePostMutation = () => useMutation((id) => `/post/like/${id}`, "PUT", { body: () => undefined });
export const useRepostMutation = () => useMutation((id) => `/post/repost/${id}`, "PUT", { body: () => undefined });
export const useAddCommentMutation = () => useMutation(({ postId }) => `/comments/addComment/${postId}`, "POST", { body: ({ text }) => ({ text }) });
export const useDeleteCommentMutation = () => useMutation(({ postId, id }) => `/comments/deleteComment/${postId}/${id}`, "DELETE");
