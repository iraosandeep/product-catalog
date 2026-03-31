import { createContext, useContext, type ReactNode } from "react";

type AsyncState = {
  isLoading: boolean;
  isSuccess: boolean;
  isError: boolean;
  isEmpty: boolean;
};

type RootProps = AsyncState & {
  children: ReactNode;
  skeleton?: ReactNode;
};

const AsyncContext = createContext<AsyncState>({
  isLoading: false,
  isSuccess: false,
  isError: false,
  isEmpty: false,
});

const Root = ({
  children,
  skeleton,
  isLoading,
  isSuccess,
  isError,
  isEmpty,
}: RootProps) => (
  <AsyncContext.Provider value={{ isLoading, isSuccess, isError, isEmpty }}>
    {isLoading ? (skeleton ?? null) : children}
  </AsyncContext.Provider>
);

const Success = ({ children }: { children: ReactNode }) => {
  const { isSuccess, isEmpty } = useContext(AsyncContext);
  return isSuccess && !isEmpty ? <>{children}</> : null;
};

const Empty = ({ children }: { children: ReactNode }) => {
  const { isSuccess, isEmpty } = useContext(AsyncContext);
  return isSuccess && isEmpty ? <>{children}</> : null;
};

const ErrorHandler = ({ children }: { children: ReactNode }) => {
  const { isError } = useContext(AsyncContext);
  return isError ? <>{children}</> : null;
};

const Async = { Root, Success, Empty, ErrorHandler };
export default Async;
