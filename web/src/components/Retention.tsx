import { For, Show, createSignal, onCleanup, onMount } from "solid-js";
import { Portal } from "solid-js/web";
import { createQuery } from "@tanstack/solid-query";
import { api, post } from "../api";
import { useAuth } from "../context";
import { Button, ErrorNotice, IconButton, Status } from "./Controls";
import { bytes, createdDate } from "../data";

interface Plan { logLines: number; revision: string; images: { id: string; bytes: number }[]; sources: { id: string; bytes: number }[]; protected: string }
export default function Retention(props: { close: () => void }) {
  const auth = useAuth(), [busy, setBusy] = createSignal(false), [error, setError] = createSignal("");
  const query = createQuery(() => ({ queryKey: ["system", "retention"], queryFn: () => api<{ plan: Plan; automatic: boolean; runs: { id: string; state: string; createdAt: number; error: string }[] }>("/system/retention"), refetchInterval: 15000 }));
  let panel!: HTMLElement;
  const previous = document.activeElement as HTMLElement | null;
  onMount(() => {
    panel.querySelector<HTMLElement>("button:not(:disabled)")?.focus();
    const key = (event: KeyboardEvent) => {
      if (event.key === "Escape" && !busy()) props.close();
    };
    document.addEventListener("keydown", key);
    onCleanup(() => { document.removeEventListener("keydown", key); previous?.focus(); });
  });
  async function apply(body: unknown) {
    setBusy(true); setError("");
    try { await post("/system/retention", body, auth.session()?.csrfToken); await query.refetch(); }
    catch (e) { setError((e as Error).message); }
    finally { setBusy(false); }
  }
  return <Portal>
    <div class="drawer-scrim" onClick={() => { if (!busy()) props.close(); }} />
    <section ref={panel} class="confirm-dialog retention-dialog" role="dialog" aria-modal="true" aria-labelledby="cleanup-title">
      <header>
        <h2 id="cleanup-title">Cleanup</h2>
        <div class="toolbar-actions">
          <Button variant="ghost" icon="refresh" disabled={busy()} onClick={() => void query.refetch()}>Refresh plan</Button>
          <IconButton icon="close" label="Close cleanup" ghost disabled={busy()} onClick={props.close} />
        </div>
      </header>
      <div class="change-review-content">
        <Show when={error() || query.error}><ErrorNotice message={error() || query.error!.message} /></Show>
        <Show when={query.data} fallback={<span class="loading-line" aria-label="Loading cleanup plan" />}>{data => {
          const candidates = () => [...data().plan.images, ...data().plan.sources];
          const nothingToClean = () => !data().plan.images.length && !data().plan.sources.length && !data().plan.logLines;
          return <>
            <dl class="settings-group">
              <div class="setting-row"><dt>Eligible images</dt><dd>{data().plan.images.length}</dd></div>
              <div class="setting-row"><dt>Abandoned uploads</dt><dd>{data().plan.sources.length}</dd></div>
              <div class="setting-row"><dt>Older deployment log lines</dt><dd>{data().plan.logLines}</dd></div>
              <div class="setting-row"><dt>Maximum reclaim</dt><dd>{bytes(candidates().reduce((n, v) => n + v.bytes, 0))}</dd></div>
              <div class="setting-row"><dt>Preserved</dt><dd>{data().plan.protected}</dd></div>
            </dl>
            <details class="configuration">
              <summary>Cleanup candidates ({candidates().length})</summary>
              <Show when={candidates().length} fallback={<p class="empty-inline">No cleanup candidates</p>}>
                <For each={candidates()}>{v => <div class="setting-row"><span class="mono truncate">{v.id}</span><span>{bytes(v.bytes)}</span></div>}</For>
              </Show>
            </details>
            <For each={data().runs}>{run => <div class="incident-row"><Status value={run.state} label={run.state === "succeeded" ? "Completed" : undefined} /><time>{createdDate(run.createdAt)}</time><span>{run.error}</span></div>}</For>
          </>;
        }}</Show>
      </div>
      <Show when={query.data}>{data =>
        <div class="form-actions retention-actions">
          <label class="check-field"><input type="checkbox" disabled={busy()} checked={data().automatic} onChange={e => void apply({ automatic: e.currentTarget.checked })} />Daily eligible cleanup</label>
          <Button variant="primary" disabled={busy() || (!data().plan.images.length && !data().plan.sources.length && !data().plan.logLines)} onClick={() => void apply({ revision: data().plan.revision })}>Clean reviewed items</Button>
        </div>
      }</Show>
    </section>
  </Portal>;
}
