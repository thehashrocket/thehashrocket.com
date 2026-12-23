import * as Sentry from "@sentry/nextjs";
import { startTransition, useState, useTransition } from "react";

interface FormSendOptions<State> {
  /** The server action, called directly so a rejected call can be caught. */
  action: (prev: State, formData: FormData) => Promise<State>;
  /** The state from useActionState: idle, or the result of a plain POST before hydration. */
  posted: State;
  /** The state to show when the call itself failed and the server never answered. */
  notSent: (formData: FormData) => State;
  /** Tags the Sentry event, e.g. "contact". */
  form: string;
}

/**
 * Sends a form once the page is interactive, and survives a send that fails in transit
 * (connection dropped, server error, a tab opened before the last deploy).
 *
 * useActionState can't do this alone: it throws a rejected action into the nearest error
 * boundary, which unmounts the form and everything typed in it. Wrapping the action in a
 * try/catch before passing it to useActionState isn't an option either, because only a bare
 * server action still works as the form's `action` before hydration or without JavaScript.
 * So each form keeps useActionState for that plain POST, and `send` covers the rest.
 */
export function useFormSend<State>({ action, posted, notSent, form }: FormSendOptions<State>) {
  const [sent, setSent] = useState<{ state: State } | null>(null);
  const [isPending, startSend] = useTransition();
  const state = sent ? sent.state : posted;

  function send(formData: FormData) {
    startSend(async () => {
      let next: State;
      try {
        next = await action(state, formData);
      } catch (err) {
        // The error comes from the browser or Next, never from the form's fields.
        Sentry.captureException(err, { tags: { form, stage: "in-transit" } });
        next = notSent(formData);
      }
      // React drops the transition after an await; without this the result could render
      // while the form still says "Sending…".
      startTransition(() => setSent({ state: next }));
    });
  }

  return { state, send, isPending };
}
