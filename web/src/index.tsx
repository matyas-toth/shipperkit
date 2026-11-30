import { render } from "solid-js/web";
import { ErrorBoundary, Show, lazy, onCleanup, onMount } from "solid-js";
import { A, Router, Route } from "@solidjs/router";
import { QueryClient, QueryClientProvider, createQuery } from "@tanstack/solid-query";
import { api, post, APIError } from "./api";
import { AuthContext, useAuth } from "./context";
import type { Session } from "./types";
import Shell from "./components/Shell";
import SelectMenu from "./components/SelectMenu";
import { keepSelectValues } from "./selectValue";

keepSelectValues();
import Applications from "./pages/Applications";
import AuthPage from "./pages/Auth";
import { ErrorNotice } from "./components/Controls";
import "./styles.css";

const FactorGate = lazy(() => import("./pages/FactorGate"));
const Settings = lazy(() => import("./pages/Settings"));
const System = lazy(() => import("./pages/System"));
const Application = lazy(() => import("./pages/Application"));
const CliAuthorize = lazy(() => import("./pages/CliAuthorize"));
const NewApplication = lazy(() => import("./pages/NewApplication"));

const queryClient = new QueryClient({
  defaultOptions: { queries: { staleTime: 30_000, retry: (count, error) => !(error instanceof APIError && error.status < 500) && count < 2, refetchOnWindowFocus: false } },
});
function NotFound() {
  onMount(() => { document.title = "Page not found | Shipper"; });
  return <div class="content content-narrow not-found">
    <h1>Page not found</h1>
    <A class="button primary" href="/">Applications</A>
  </div>;
}

function SystemRoute() {
  const auth = useAuth();
  return <Show when={auth.session()?.user?.role === "admin"} fallback={<div class="content content-narrow"><header class="page-heading"><h1>System</h1></header><ErrorNotice message="Your role does not allow this page." /></div>}>
    <System />
  </Show>;
}

function App() {
  const session = createQuery(() => ({ queryKey: ["session"], queryFn: () => api<Session>("/auth/session"), retry: 1 }));
  function expire() { queryClient.setQueryData<Session>(["session"], { setupRequired: false, user: null }); }
  const refresh = () => void session.refetch();
  function accept(value: Session) {
    queryClient.setQueryData(["session"], value);
    if (value.authStep) {
      queryClient.removeQueries({ predicate: query => query.queryKey[0] !== "session" });
    }
  }
  onMount(() => {
    window.addEventListener("shipper:session-expired", expire);
    window.addEventListener("shipper:session-changed", refresh);
  });
  onCleanup(() => {
    window.removeEventListener("shipper:session-expired", expire);
    window.removeEventListener("shipper:session-changed", refresh);
  });
  async function logout() {
    await queryClient.cancelQueries({ predicate: query => query.queryKey[0] !== "session" });
    await post("/auth/logout", {}, session.data?.csrfToken);
    expire();
    queryClient.removeQueries({ predicate: query => query.queryKey[0] !== "session" });
  }
  return <AuthContext.Provider value={{ session: () => session.data, logout, accept }}>
    <Show when={!session.isPending} fallback={<div class="boot-screen" role="status" aria-label="Loading Shipper"><span class="loading-line" /></div>}>
      <Show when={!session.error || session.data?.user} fallback={<div class="boot-screen"><ErrorNotice message={session.error?.message ?? "Shipper could not be reached"} retry={() => void session.refetch()} /></div>}>
        <Show when={session.data?.user} fallback={<AuthPage setup={session.data?.setupRequired ?? false} onAuthenticated={accept} refreshSession={() => session.refetch()} />}>
          <Show when={!session.data?.authStep && !session.data?.recoveryCodes?.length} fallback={<FactorGate />}>
            <SelectMenu />
            <Router root={Shell}><Route path="/" component={Applications} /><Route path="/settings" component={Settings} /><Route path="/system" component={SystemRoute}/>
              <Route path="/new" component={NewApplication} /><Route path="/applications/:id" component={Application} /><Route path="/cli/authorize" component={CliAuthorize} />
              <Route path="*404" component={NotFound} />
            </Router>
          </Show>
        </Show>
      </Show>
    </Show>
  </AuthContext.Provider>;
}
render(() => <ErrorBoundary fallback={(error, reset) => <div class="boot-screen"><ErrorNotice message="Shipper could not display this page" retry={reset} /></div>}>
  <QueryClientProvider client={queryClient}><App /></QueryClientProvider>
</ErrorBoundary>, document.getElementById("app")!);

