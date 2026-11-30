import { createContext, createSignal, onCleanup, onMount, Show, useContext, type Accessor, type JSX } from "solid-js";
import { Portal } from "solid-js/web";
import { Button } from "./Controls";

export const EditorActionsContext = createContext<Accessor<HTMLDivElement | undefined>>();

// Pass revert while there are unsaved edits to show the unsaved message and a Revert action.
export default function EditorActions(props: { docked?: boolean; measure?: "form"; inlineWhenFits?: boolean; revert?: () => void; children: JSX.Element }) {
  const target = useContext(EditorActionsContext);
  const [fits, setFits] = createSignal(false);
  let anchor: HTMLDivElement | undefined;
  onMount(() => {
    if (!props.inlineWhenFits || !anchor) return;
    const scroller = anchor.closest<HTMLElement>(".page-scroll");
    if (!scroller) return;
    // The dock floats over the page, but on phones the bottom navigation hides while it shows.
    // Measuring as if the navigation were always there keeps the choice from flipping back and forth.
    let navigation = 0;
    function measure() {
      if (!anchor || !scroller) return;
      const nav = document.querySelector<HTMLElement>(".mobile-bottom-nav");
      const shown = nav && getComputedStyle(nav).display !== "none" ? nav.getBoundingClientRect().height : 0;
      if (shown) navigation = shown;
      const top = anchor.getBoundingClientRect().top - scroller.getBoundingClientRect().top + scroller.scrollTop;
      setFits(top + 78 <= scroller.clientHeight - (shown ? 0 : navigation));
    }
    measure();
    const observer = new ResizeObserver(measure);
    observer.observe(scroller);
    if (anchor.parentElement) observer.observe(anchor.parentElement);
    if (scroller.firstElementChild) observer.observe(scroller.firstElementChild);
    onCleanup(() => observer.disconnect());
  });
  const unsaved = () => <Show when={props.revert}>{revert => <>
    <span class="editor-unsaved" role="status"><span class="editor-unsaved-full">You have unsaved changes</span><span class="editor-unsaved-short">Unsaved</span></span>
    <Button variant="ghost" onClick={revert()}>Revert</Button>
  </>}</Show>;
  return <><Show when={props.inlineWhenFits}><div ref={anchor} class="editor-actions-anchor" /></Show>
  <Show when={props.docked !== false && (!props.inlineWhenFits || !fits()) && target?.()} fallback={<div class="form-actions" classList={{ "editor-actions-inline": !!props.inlineWhenFits }}>{unsaved()}{props.children}</div>}>
    {mount => <Portal mount={mount()}><div class="editor-action-row" classList={{ "editor-action-form": props.measure === "form" }}>{unsaved()}{props.children}</div></Portal>}
  </Show></>;
}
