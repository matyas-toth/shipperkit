import { createEffect, createSignal, onCleanup, Show } from "solid-js";
import type { ProxyConfig } from "../types";
import { post } from "../api";
import { useAuth } from "../context";
import { Button, ErrorNotice } from "./Controls";
import ProxyCheck from "./ProxyCheck";
import DnsTarget from "./DnsTarget";

export default function DashboardSettings(props: { proxy?: ProxyConfig; error?: string; refresh: () => Promise<unknown> }) {
  const auth = useAuth();
  const [domain, setDomain] = createSignal("");
  const [busy, setBusy] = createSignal<"" | "save" | "remove">("");
  const [error, setError] = createSignal("");
  const [saved, setSaved] = createSignal("");
  let mounted = true;
  let timer: ReturnType<typeof setTimeout> | undefined;
  onCleanup(() => {
    mounted = false;
    if (timer) clearTimeout(timer);
  });
  const current = () => {
    try {
      return props.proxy?.dashboardURL ? new URL(props.proxy.dashboardURL).hostname : "";
    } catch {
      return "";
    }
  };
  createEffect(() => {
    if (props.proxy) setDomain(current());
  });
  async function save(value: string, action: "save" | "remove") {
    if (busy()) return;
    const target = value.trim().toLowerCase();
    setBusy(action);
    setError("");
    setSaved("");
    try {
      await post("/proxy", { domain: target }, auth.session()?.csrfToken);
      for (let attempt = 0; attempt < 20 && mounted; attempt++) {
        await new Promise<void>(resolve => { timer = setTimeout(resolve, 400); });
        if (!mounted) return;
        await props.refresh();
        if (!mounted) return;
        if (current() === target) break;
      }
      if (!mounted) return;
      if (current() === target) setSaved(target ? "Domain saved" : "Domain removed");
      else setError("The dashboard domain is still updating. Refresh to check its status.");
    } catch (e) {
      if (mounted) setError((e as Error).message);
    } finally {
      if (mounted) setBusy("");
    }
  }
  return <section class="settings-section" id="dashboard">
    <h2>Dashboard</h2>
    <Show when={props.error}><ErrorNotice message={props.error!} retry={() => void props.refresh()} /></Show>
    <form class="dashboard-domain" onSubmit={event => { event.preventDefault(); void save(domain(), "save"); }}>
      <div class="form-fields">
        <label for="dashboard-domain">Domain</label>
        <input id="dashboard-domain" class="input mono" placeholder="shipper.example.com" disabled={!props.proxy}
          value={domain()} onInput={event => { setDomain(event.currentTarget.value); setSaved(""); setError(""); }} />
      </div>
      <DnsTarget address={props.proxy?.publicAddress} />
      <div class="form-actions">
        <Show when={current()}><Button type="button" variant="ghost" disabled={!!busy() || !props.proxy} onClick={() => void save("", "remove")}>{busy() === "remove" ? "Removing" : "Remove domain"}</Button></Show>
        <Button type="submit" variant="primary" disabled={!!busy() || !props.proxy || domain().trim().toLowerCase() === current()}>{busy() === "save" ? "Saving" : "Save domain"}</Button>
      </div>
    </form>
    <Show when={error()}><ErrorNotice message={error()} /></Show>
    <Show when={saved()}><p class="settings-result" role="status">{saved()}</p></Show>
    <ProxyCheck proxy={props.proxy} />
  </section>;
}
