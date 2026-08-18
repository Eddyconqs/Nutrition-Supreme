"use client";

import { useActionState } from "react";
import { sendContactMessage, type ContactState } from "@/app/actions";

const initialState: ContactState = { status: "idle" };

const inputClass =
  "mt-2 w-full border border-steel-dim/60 bg-transparent px-4 py-3 text-bone data-mono text-sm outline-none focus:border-bone";

export function ContactForm() {
  const [state, formAction, pending] = useActionState(sendContactMessage, initialState);

  if (state.status === "success") {
    return (
      <div className="min-w-0 w-full border-2 border-bone bg-graphite px-6 py-8">
        <p className="label-heading text-lg">Message envoyé</p>
        <p className="text-steel mt-2">Merci — un membre de l&apos;équipe vous répondra sous peu.</p>
      </div>
    );
  }

  return (
    <form action={formAction} className="min-w-0 w-full space-y-5">
      <div className="grid sm:grid-cols-2 gap-5">
        <div className="min-w-0">
          <label htmlFor="name" className="label-heading text-xs text-steel">
            Nom *
          </label>
          <input id="name" name="name" type="text" required className={inputClass} />
        </div>
        <div className="min-w-0">
          <label htmlFor="phone" className="label-heading text-xs text-steel">
            Téléphone
          </label>
          <input id="phone" name="phone" type="tel" className={inputClass} />
        </div>
      </div>

      <div>
        <label htmlFor="email" className="label-heading text-xs text-steel">
          Courriel *
        </label>
        <input id="email" name="email" type="email" required className={inputClass} />
      </div>

      <div>
        <label htmlFor="message" className="label-heading text-xs text-steel">
          Message *
        </label>
        <textarea id="message" name="message" required rows={4} className={inputClass} />
      </div>

      {state.status === "error" ? <p className="text-sm text-bone bg-graphite border border-steel-dim/60 px-4 py-3">{state.message}</p> : null}

      <button
        type="submit"
        disabled={pending}
        className="label-heading w-full bg-bone text-ink px-6 py-3 text-sm tracking-wide hover:bg-steel transition-colors disabled:opacity-40"
      >
        {pending ? "Envoi..." : "Envoyer"}
      </button>
    </form>
  );
}
