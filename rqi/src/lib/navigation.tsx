import { useCallback } from "react";
import {
  Link as RouterLink,
  useLocation,
  useNavigate as useRouterNavigate,
  type LinkProps,
} from "react-router-dom";

type Destination = {
  to: string;
  search?: Record<string, string>;
  hash?: string;
};

function destination({ to, search, hash }: Destination) {
  const query = search ? new URLSearchParams(search).toString() : "";
  return {
    pathname: to,
    search: query ? `?${query}` : "",
    hash: hash ? `#${hash}` : "",
  };
}

// Keep the supplied components' links inside the /rqi BrowserRouter basename.
export function Link({ to, search, hash, ...props }: Omit<LinkProps, "to"> & Destination) {
  return <RouterLink {...props} to={destination({ to, search, hash })} />;
}

export function useNavigate() {
  const navigate = useRouterNavigate();
  return useCallback((options: Destination) => navigate(destination(options)), [navigate]);
}

export function useRouterState<T>({
  select,
}: {
  select: (state: { location: { pathname: string } }) => T;
}) {
  const location = useLocation();
  return select({ location });
}
