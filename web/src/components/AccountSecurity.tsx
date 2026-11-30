import { Show, createEffect, createSignal, onCleanup, onMount } from "solid-js";
import { Portal } from "solid-js/web";
import { post } from "../api";
import { useAuth } from "../context";
import type { Session } from "../types";
import { Button, ErrorNotice, IconButton } from "./Controls";

function SecurityDialog(props: { title: string; close: () => void; busy?: boolean; children: any }) {
  let panel!: HTMLElement;
  const previous = document.activeElement as HTMLElement | null;
  onMount(() => {
    panel.querySelector<HTMLElement>("input:not(:disabled),button:not(:disabled)")?.focus();
    const key = (event: KeyboardEvent) => {
      if (event.key === "Escape" && !props.busy) props.close();
    };
    document.addEventListener("keydown", key);
    onCleanup(() => { document.removeEventListener("keydown", key); previous?.focus(); });
  });
  return <Portal>
    <div class="drawer-scrim" onClick={() => { if (!props.busy) props.close(); }} />
    <section ref={panel} class="confirm-dialog security-dialog" role="dialog" aria-modal="true" aria-labelledby="security-dialog-title">
      <header>
        <h2 id="security-dialog-title">{props.title}</h2>
        <IconButton icon="close" label="Close dialog" ghost disabled={props.busy} onClick={props.close} />
      </header>
      {props.children}
    </section>
  </Portal>;
}

export function FactorEnrollment(props: { cancel: () => void; cancelLabel: string; onDone?: () => void }) {
  const auth = useAuth();
  const [password, setPassword] = createSignal("");
  const [code, setCode] = createSignal("");
  const [setup, setSetup] = createSignal<{ key: string; qr: string }>();
  const [busy, setBusy] = createSignal(false);
  const [error, setError] = createSignal("");
  let codeInput!: HTMLInputElement;
  async function submit(event: SubmitEvent) {
    event.preventDefault();
    if (busy()) return;
    setBusy(true); setError("");
    try {
      const csrf = auth.session()?.csrfToken;
      if (setup()) {
        auth.accept(await post<Session>("/auth/factor/confirm", { code: code() }, csrf));
        props.onDone?.();
      } else {
        setSetup(await post("/auth/factor/start", { password: password() }, csrf));
        setPassword("");
        queueMicrotask(() => codeInput?.focus());
      }
    } catch (e) { setError((e as Error).message); }
    finally { setBusy(false); }
  }
  return <form class="factor-form" onSubmit={submit}>
    <Show when={setup()} fallback={<Show when={auth.session()?.user?.hasPassword !== false}><div class="form-fields">
      <label for="factor-password">Current password</label>
      <input id="factor-password" class="input" type="password" autocomplete="current-password" required value={password()} onInput={e => setPassword(e.currentTarget.value)} />
    </div></Show>}>{value => <div class="form-fields">
      <img class="factor-qr" src={value().qr} alt="Scan with your authenticator" width="184" height="184" />
      <label for="factor-key">Setup key</label>
      <input id="factor-key" class="input mono" readonly value={value().key} onFocus={e => e.currentTarget.select()} />
      <label for="factor-code">Authenticator code</label>
      <input id="factor-code" ref={codeInput} class="input mono" inputmode="numeric" autocomplete="one-time-code" pattern="[0-9]{6}" maxlength={6}
        required value={code()} onInput={e => setCode(e.currentTarget.value)} />
    </div>}</Show>
    <Show when={error()}><ErrorNotice message={error()} /></Show>
    <div class="form-actions">
      <Button variant="ghost" disabled={busy()} onClick={props.cancel}>{props.cancelLabel}</Button>
      <Button variant="primary" type="submit" disabled={busy()}>{setup() ? "Enable 2FA" : "Continue"}</Button>
    </div>
  </form>;
}

type Change = "disable" | "recovery_codes" | "policy";
export default function AccountSecurity(props: { scope?: "account" | "instance" }) {
  const auth = useAuth();
  const [action, setAction] = createSignal<"enroll" | "password" | Change>();
  const [password, setPassword] = createSignal("");
  const [newPassword, setNewPassword] = createSignal("");
  const [confirmPassword, setConfirmPassword] = createSignal("");
  const [code, setCode] = createSignal("");
  const [busy, setBusy] = createSignal(false);
  const [error, setError] = createSignal("");
  const [passwordSaved, setPasswordSaved] = createSignal(false);
  const instance = () => props.scope === "instance";
  const factor = () => auth.session()?.factor;
  const policyAction = () => factor()?.required ? "Make 2FA optional" : "Require 2FA";
  const label = () => action() === "disable" ? "Disable 2FA" : action() === "recovery_codes" ? "Replace recovery codes" : policyAction();
  createEffect(() => {
    if (!passwordSaved()) return;
    const timer = window.setTimeout(() => setPasswordSaved(false), 3000);
    onCleanup(() => window.clearTimeout(timer));
  });
  function choose(value?: "enroll" | "password" | Change) {
    setAction(value); setPassword(""); setNewPassword(""); setConfirmPassword(""); setCode(""); setError("");
  }
  async function submitFactor(event: SubmitEvent) {
    event.preventDefault();
    if (busy()) return;
    setBusy(true); setError("");
    try {
      auth.accept(await post<Session>("/auth/factor/change", {
        action: action(), password: password(), code: code(),
        required: action() === "policy" ? !factor()?.required : undefined,
      }, auth.session()?.csrfToken));
      choose();
    } catch (e) { setError((e as Error).message); }
    finally { setBusy(false); }
  }
  async function submitPassword(event: SubmitEvent) {
    event.preventDefault();
    if (busy()) return;
    if (newPassword() !== confirmPassword()) {
      setError("The new passwords do not match.");
      return;
    }
    setBusy(true); setError("");
    try {
      auth.accept(await post<Session>("/auth/password", {
        currentPassword: password(),
        newPassword: newPassword(),
      }, auth.session()?.csrfToken));
      choose();
      setPasswordSaved(true);
    } catch (e) { setError((e as Error).message); }
    finally { setBusy(false); }
  }
  return <div class="account-security">
    <dl class="settings-group">
      <Show when={!instance()}>
        <Show when={auth.session()?.user?.hasPassword !== false}>
          <div class="setting-row"><dt>Password</dt><dd>
            <Show when={passwordSaved()}><span role="status">Updated</span></Show>
            <Button small onClick={() => choose("password")}>Change password</Button>
          </dd></div>
        </Show>
        <div class="setting-row"><dt>Two-factor authentication</dt><dd>
          <Show when={factor()?.enrolled} fallback={<Button small onClick={() => choose("enroll")}>Set up 2FA</Button>}>
            <span>Enabled</span>
            <Show when={!factor()?.required}><Button small variant="ghost" onClick={() => choose("disable")}>Disable</Button></Show>
          </Show>
        </dd></div>
        <Show when={factor()?.enrolled}><div class="setting-row"><dt>Recovery codes</dt><dd>
          <Button small variant="ghost" onClick={() => choose("recovery_codes")}>Replace codes</Button>
        </dd></div></Show>
      </Show>
      <Show when={instance()}>
        <div class="setting-row"><dt>Two-factor authentication</dt><dd>
          <span>{factor()?.required ? "Required" : "Optional"}</span>
          <Button small onClick={() => choose("policy")}>{policyAction()}</Button>
        </dd></div>
      </Show>
    </dl>
    <Show when={!instance() && action() === "password"}>
      <SecurityDialog title="Change password" close={() => choose()} busy={busy()}>
        <form class="factor-form" onSubmit={submitPassword}>
          <div class="form-fields">
            <label for="account-current-password">Current password</label>
            <input id="account-current-password" class="input" type="password" autocomplete="current-password" required value={password()} onInput={e => setPassword(e.currentTarget.value)} />
            <label for="account-new-password">New password</label>
            <input id="account-new-password" class="input" type="password" autocomplete="new-password" minlength={12} maxlength={72} placeholder="At least 12 characters" required value={newPassword()} onInput={e => setNewPassword(e.currentTarget.value)} />
            <label for="account-confirm-password">Confirm new password</label>
            <input id="account-confirm-password" class="input" type="password" autocomplete="new-password" minlength={12} maxlength={72} required value={confirmPassword()} onInput={e => setConfirmPassword(e.currentTarget.value)} />
          </div>
          <Show when={error()}><ErrorNotice message={error()} /></Show>
          <div class="form-actions">
            <Button variant="ghost" disabled={busy()} onClick={() => choose()}>Cancel</Button>
            <Button variant="primary" type="submit" disabled={busy()}>{busy() ? "Saving" : "Update password"}</Button>
          </div>
        </form>
      </SecurityDialog>
    </Show>
    <Show when={!instance() && action() === "enroll" && !factor()?.enrolled}>
      <SecurityDialog title="Set up two-factor authentication" close={() => choose()}>
        <FactorEnrollment cancel={() => choose()} cancelLabel="Cancel" onDone={() => choose()} />
      </SecurityDialog>
    </Show>
    <Show when={action() && action() !== "enroll" && action() !== "password"}>
      <SecurityDialog title={label()} close={() => choose()} busy={busy()}>
        <form class="factor-form" onSubmit={submitFactor}>
          <div class="form-fields">
            <Show when={auth.session()?.user?.hasPassword !== false}>
              <label for="change-factor-password">Current password</label>
              <input id="change-factor-password" class="input" type="password" autocomplete="current-password" required value={password()} onInput={e => setPassword(e.currentTarget.value)} />
            </Show>
            <Show when={factor()?.enrolled}>
              <label for="change-factor-code">Authenticator code</label>
              <input id="change-factor-code" class="input mono" inputmode="numeric" autocomplete="one-time-code"
                pattern="[0-9]{6}" maxlength={6} required value={code()} onInput={e => setCode(e.currentTarget.value)} />
            </Show>
          </div>
          <Show when={error()}><ErrorNotice message={error()} /></Show>
          <div class="form-actions">
            <Button variant="ghost" disabled={busy()} onClick={() => choose()}>Cancel</Button>
            <Button variant="primary" type="submit" disabled={busy()}>{label()}</Button>
          </div>
        </form>
      </SecurityDialog>
    </Show>
  </div>;
}
