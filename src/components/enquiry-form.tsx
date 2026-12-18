import { useState, type FormEvent } from "react";
import { ArrowUpRight, LoaderCircle } from "lucide-react";
import { toast } from "sonner";

const fieldClass =
  "mt-2 w-full border-0 border-b border-cream/20 bg-transparent px-0 py-3 text-sm text-cream outline-hidden transition placeholder:text-cream/35 focus:border-gold";

export function EnquiryForm() {
  const [submitting, setSubmitting] = useState(false);
  const [sent, setSent] = useState(false);

  async function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const form = event.currentTarget;
    const values = new FormData(form);
    const name = String(values.get("enquiryName") ?? "").trim();
    const email = String(values.get("enquiryEmail") ?? "").trim();
    const message = String(values.get("enquiryMessage") ?? "").trim();

    if (name.length < 2 || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email) || message.length < 10) {
      toast.error("Please add your name, a valid email and a message of at least 10 characters.");
      return;
    }

    setSubmitting(true);
    await new Promise<void>((resolve) => window.setTimeout(resolve, 600));
    setSubmitting(false);
    setSent(true);
    form.reset();
    toast.success("Demo enquiry validated", { description: "Connect your enquiry inbox before launch." });
  }

  return (
    <form onSubmit={handleSubmit} noValidate className="mt-8" aria-label="General enquiry form">
      <div className="grid gap-6 sm:grid-cols-2">
        <label className="text-[10px] font-semibold tracking-[0.18em] text-cream/55 uppercase">
          Your name
          <input name="enquiryName" autoComplete="name" required className={fieldClass} placeholder="Full name" />
        </label>
        <label className="text-[10px] font-semibold tracking-[0.18em] text-cream/55 uppercase">
          Email address
          <input name="enquiryEmail" type="email" autoComplete="email" required className={fieldClass} placeholder="you@example.com" />
        </label>
      </div>
      <label className="mt-6 block text-[10px] font-semibold tracking-[0.18em] text-cream/55 uppercase">
        How can we help?
        <textarea name="enquiryMessage" required rows={3} className={`${fieldClass} resize-none`} placeholder="Write your message…" />
      </label>
      <div className="mt-6 flex flex-wrap items-center gap-5">
        <button type="submit" disabled={submitting} className="group inline-flex items-center gap-3 border-b border-gold pb-2 text-xs font-semibold tracking-[0.15em] text-gold uppercase disabled:opacity-60">
          {submitting ? <LoaderCircle className="size-4 animate-spin" /> : <ArrowUpRight className="size-4 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />}
          {submitting ? "Validating…" : "Send enquiry"}
        </button>
        {sent && <span className="text-xs text-cream/55" role="status">Demo validated — no message was sent.</span>}
      </div>
    </form>
  );
}
