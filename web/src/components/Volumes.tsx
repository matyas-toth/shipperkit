import { Index, Show, createUniqueId } from "solid-js";
import type { PersistentVolume } from "../types";
import { Button, IconButton } from "./Controls";

export default function Volumes(props: { values: PersistentVolume[]; change: (values: PersistentVolume[]) => void; compact?: boolean }) {
  const id = createUniqueId();
  const update = (index: number, patch: Partial<PersistentVolume>) =>
    props.change(props.values.map((volume, i) => i === index ? { ...volume, ...patch } : volume));
  return <section class="volume-settings" classList={{ compact: !!props.compact }}>
    <div class="section-toolbar">
      <Show when={!props.compact} fallback={<Show when={!props.values.length}><p class="empty-inline">No persistent volumes</p></Show>}>
        <h2>Persistent volumes</h2>
      </Show>
      <Button icon="plus" onClick={() => props.change([...props.values, { name: "", path: "" }])}>Add volume</Button>
    </div>
    <Show when={props.values.length}>
      <div class="volume-header" aria-hidden="true"><span>Volume name</span><span>Container path</span><span /></div>
    </Show>
    <Index each={props.values}>{(volume, index) => <div class="volume-row">
      <div class="field"><label class="sr-only" for={id + "-name-" + index}>Volume name</label><input id={id + "-name-" + index} class="input" aria-label={"Volume name " + (index + 1)} placeholder="data" value={volume().name} required onInput={e => update(index, {name: e.currentTarget.value})} /></div>
      <div class="field"><label class="sr-only" for={id + "-path-" + index}>Container path</label><input id={id + "-path-" + index} class="input mono" aria-label={"Mount path " + (index + 1)} placeholder="/app/data" value={volume().path} required onInput={e => update(index, {path: e.currentTarget.value})} /></div>
      <IconButton icon="trash" label={"Remove volume " + (index + 1)} ghost onClick={() => props.change(props.values.filter((_, i) => i !== index))} />
    </div>}</Index>
  </section>;
}
