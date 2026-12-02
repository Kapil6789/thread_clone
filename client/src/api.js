import { useCallback, useEffect, useState } from "react";
import {
  addMyInfo,
  addSingle,
  addToAllPost,
  addToSearchedUsers,
  addUser,
  deleteThePost,
  useAppDispatch,
} from "./context/AppContext";

const API_URL = import.meta.env.VITE_API_URL || "http://localhost:5000/api/v1";
const AUTH_TOKEN_KEY = "thread_auth_token";

function getAuthToken() {
  return window.localStorage.getItem(AUTH_TOKEN_KEY);
}

function storeAuthToken(token) {
  window.localStorage.setItem(AUTH_TOKEN_KEY, token);
}

function clearAuthToken() {
  window.localStorage.removeItem(AUTH_TOKEN_KEY);
}

function buildHeaders(body, headers = {}, token) {
  const defaultHeaders = body instanceof FormData
    ? {}
    : { "Content-Type": "application/json" };
  const authHeaders = token
    ? { Authorization: `Bearer ${token}` }
    : {};

  return {
    ...defaultHeaders,
    ...authHeaders,
    ...headers,
  };
}

async function parseResponse(response) {
  const responseText = await response.text();
  if (!responseText) {
    return {};
  }

  try {
    return JSON.parse(responseText);
  } catch {
    return { message: responseText.slice(0, 240) };
  }
}

async function request(path, options = {}) {
  const token = getAuthToken();
  const response = await fetch(`${API_URL}${path}`, {
    credentials: "include",
    ...options,
    headers: buildHeaders(options.body, options.headers, token),
  });

  const data = await parseResponse(response);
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
  const [result, setResult] = useState({
    isLoading: false,
    isSuccess: false,
    isError: false,
  });

  const trigger = useCallback(async (arg) => {
    setResult({
      isLoading: true,
      isSuccess: false,
      isError: false,
    });

    try {
      const path = pathFor(arg);
      const body = options.body ? options.body(arg) : arg;

      const requestOptions = { method };
      if (body !== undefined) {
        requestOptions.body = body instanceof FormData
          ? body
          : JSON.stringify(body);
      }

      const data = await request(path, requestOptions);
      if (data?.token) storeAuthToken(data.token);

      if (path === "/user/logout") {
        clearAuthToken();
        dispatch(addMyInfo({}));
      }

      options.onSuccess?.(dispatch, data, arg);
      window.dispatchEvent(new Event("app:data-changed"));
      const success = {
        data,
        isLoading: false,
        isSuccess: true,
        isError: false,
      };
      setResult(success);
      return data;
    } catch (error) {
      const failure = {
        error,
        isLoading: false,
        isSuccess: false,
        isError: true,
      };
      setResult(failure);
      return undefined;
    }
  }, [pathFor, method, options, dispatch]);

  return [trigger, result];
}

export const useMyInfoQuery = () => useQuery(
  "/user/me",
  (dispatch, data) => dispatch(addMyInfo(data)),
);

export const useUserDetailsQuery = (id) => useQuery(
  id ? `/user/${id}` : null,
  (dispatch, data) => dispatch(addUser(data)),
  Boolean(id),
);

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

export const useAllPostQuery = (page) => useQuery(
  `/post?page=${page}`,
  (dispatch, data) => dispatch(addToAllPost(data)),
);

export const useListPostsQuery = useAllPostQuery;

export const useSinglePostQuery = (id) => useQuery(
  id ? `/post/${id}` : null,
  (dispatch, data) => dispatch(addSingle(data)),
  Boolean(id),
);

export const useSignupMutation = () => useMutation(
  () => "/user/signup",
  "POST",
  {
    onSuccess: (dispatch, data) => dispatch(addMyInfo(data)),
  },
);

export const useLoginMutation = () => useMutation(
  () => "/user/login",
  "POST",
  {
    body: (data) => ({
      username: (data.username || data.email || "").trim(),
      password: data.password,
    }),
    onSuccess: (dispatch, data) => dispatch(addMyInfo(data)),
  },
);

export const useLogoutMeMutation = () => useMutation(
  () => "/user/logout",
  "POST",
  {
    onSuccess: (dispatch) => dispatch({ type: "clearSession" }),
  },
);

export const useFollowUserMutation = () => useMutation(
  (id) => `/user/follow/${id}`,
  "PUT",
  { body: () => undefined },
);

export const useUpdateProfileMutation = () => useMutation(() => "/user/update", "PUT");

export const useAddPostMutation = () => useMutation(
  () => "/post/addPost",
  "POST",
  { onSuccess: (dispatch, data) => dispatch(addSingle(data)) },
);

export const useDeletePostMutation = () => useMutation(
  (id) => `/post/${id}`,
  "DELETE",
  {
    body: () => undefined,
    onSuccess: (dispatch, data) => dispatch(deleteThePost(data)),
  },
);

export const useLikePostMutation = () => useMutation(
  (id) => `/post/like/${id}`,
  "PUT",
  { body: () => undefined },
);

export const useRepostMutation = () => useMutation(
  (id) => `/post/repost/${id}`,
  "PUT",
  { body: () => undefined },
);

export const useAddCommentMutation = () => useMutation(
  ({ postId }) => `/comments/addComment/${postId}`,
  "POST",
  { body: ({ text }) => ({ text }) },
);

export const useDeleteCommentMutation = () => useMutation(
  ({ postId, id }) => `/comments/deleteComment/${postId}/${id}`,
  "DELETE",
);
