import { useState, type FormEvent } from "react";
import { Check, LoaderCircle, Send } from "lucide-react";
import { toast } from "sonner";
import { treatments } from "@/lib/site-data";

const inputClass =
  "mt-2 h-12 w-full rounded-none border border-forest/15 bg-cream px-4 text-sm text-forest outline-hidden transition placeholder:text-forest/40 focus:border-gold focus:ring-2 focus:ring-gold/20";

type BookingFormProps = {
  selectedTreatment: string;
  onTreatmentChange: (value: string) => void;
};

type FormErrors = Record<string, string>;

function FieldError({ id, message }: { id: string; message: string | undefined }) {
  if (!message) return null;
  return (
    <p id={id} className="mt-1.5 text-xs text-destructive" role="alert">
      {message}
    </p>
  );
}

export function BookingForm({ selectedTreatment, onTreatmentChange }: BookingFormProps) {
  const [errors, setErrors] = useState<FormErrors>({});
  const [status, setStatus] = useState<"idle" | "submitting" | "success">("idle");
  const [guestName, setGuestName] = useState("");

  async function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const form = event.currentTarget;
    const values = new FormData(form);
    const fullName = String(values.get("fullName") ?? "").trim();
    const phone = String(values.get("phone") ?? "").trim();
    const email = String(values.get("email") ?? "").trim();
    const date = String(values.get("date") ?? "");
    const time = String(values.get("time") ?? "");
    const nextErrors: FormErrors = {};

    if (fullName.length < 2) nextErrors["fullName"] = "Please enter your full name.";
    if (!/^[+()\d\s-]{7,20}$/.test(phone)) {
      nextErrors["phone"] = "Enter a valid phone number (7–20 digits and symbols).";
    }
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
      nextErrors["email"] = "Please enter a valid email address.";
    }
    if (!selectedTreatment) nextErrors["treatment"] = "Please select a treatment.";
    if (!date) nextErrors["date"] = "Please choose your preferred date.";
    if (!time) nextErrors["time"] = "Please choose your preferred time.";

    setErrors(nextErrors);
    if (Object.keys(nextErrors).length > 0) {
      toast.error("Please check the highlighted fields.");
      window.requestAnimationFrame(() => {
        form.querySelector<HTMLElement>("[aria-invalid='true']")?.focus();
      });
      return;
    }

    setStatus("submitting");
    await new Promise<void>((resolve) => window.setTimeout(resolve, 700));
    setGuestName(fullName);
    setStatus("success");
    toast.success("Demo booking validated", {
      description: "No appointment has been sent or confirmed in this demonstration.",
    });
  }

  if (status === "success") {
    return (
      <div className="flex min-h-[590px] flex-col items-center justify-center bg-ivory p-8 text-center sm:p-12" role="status">
        <div className="mb-6 flex size-16 items-center justify-center rounded-full border border-gold/40 bg-gold/10 text-forest">
          <Check className="size-7" strokeWidth={1.5} />
        </div>
        <p className="text-xs font-semibold tracking-[0.24em] text-bronze uppercase">Request validated</p>
        <h3 className="mt-4 font-display text-4xl text-forest">Thank you, {guestName}.</h3>
        <p className="mt-4 max-w-sm text-sm leading-7 text-forest/65">
          Your demo request is complete. Connect the form to your booking inbox before launch to receive real appointment requests.
        </p>
        <button
          type="button"
          onClick={() => {
            setStatus("idle");
            setErrors({});
          }}
          className="mt-8 border-b border-forest pb-1 text-xs font-semibold tracking-[0.16em] text-forest uppercase transition hover:border-gold hover:text-bronze"
        >
          Make another request
        </button>
      </div>
    );
  }

  const errorProps = (field: string) => ({
    "aria-invalid": Boolean(errors[field]),
    "aria-describedby": errors[field] ? `${field}-error` : undefined,
  });

  return (
    <form onSubmit={handleSubmit} noValidate className="bg-ivory p-6 sm:p-9 lg:p-11" aria-label="Appointment booking form">
      <div className="mb-8">
        <p className="text-xs font-semibold tracking-[0.22em] text-bronze uppercase">Your preferred moment</p>
        <h3 className="mt-3 font-display text-4xl text-forest">Request an appointment</h3>
        <p className="mt-2 text-sm leading-6 text-forest/55">Demonstration form — no real booking will be sent.</p>
      </div>

      <div className="grid gap-x-5 gap-y-5 sm:grid-cols-2">
        <div>
          <label className="text-xs font-semibold tracking-[0.08em] text-forest/75 uppercase">
            Full name *
            <input name="fullName" autoComplete="name" className={inputClass} placeholder="Your full name" {...errorProps("fullName")} />
          </label>
          <FieldError id="fullName-error" message={errors["fullName"]} />
        </div>
        <div>
          <label className="text-xs font-semibold tracking-[0.08em] text-forest/75 uppercase">
            Phone number *
            <input name="phone" type="tel" autoComplete="tel" className={inputClass} placeholder="Your phone number" {...errorProps("phone")} />
          </label>
          <FieldError id="phone-error" message={errors["phone"]} />
        </div>
        <div className="sm:col-span-2">
          <label className="text-xs font-semibold tracking-[0.08em] text-forest/75 uppercase">
            Email address *
            <input name="email" type="email" autoComplete="email" className={inputClass} placeholder="you@example.com" {...errorProps("email")} />
          </label>
          <FieldError id="email-error" message={errors["email"]} />
        </div>
        <div className="sm:col-span-2">
          <label className="text-xs font-semibold tracking-[0.08em] text-forest/75 uppercase">
            Select treatment *
            <select
              name="treatment"
              value={selectedTreatment}
              onChange={(event) => onTreatmentChange(event.target.value)}
              className={inputClass}
              {...errorProps("treatment")}
            >
              <option value="">Choose your experience</option>
              {treatments.map((treatment) => (
                <option key={treatment.id} value={treatment.name}>
                  {treatment.name} — {treatment.duration}
                </option>
              ))}
            </select>
          </label>
          <FieldError id="treatment-error" message={errors["treatment"]} />
        </div>
        <div>
          <label className="text-xs font-semibold tracking-[0.08em] text-forest/75 uppercase">
            Preferred date *
            <input name="date" type="date" className={inputClass} {...errorProps("date")} />
          </label>
          <FieldError id="date-error" message={errors["date"]} />
        </div>
        <div>
          <label className="text-xs font-semibold tracking-[0.08em] text-forest/75 uppercase">
            Preferred time *
            <input name="time" type="time" className={inputClass} {...errorProps("time")} />
          </label>
          <FieldError id="time-error" message={errors["time"]} />
        </div>
        <label className="text-xs font-semibold tracking-[0.08em] text-forest/75 uppercase sm:col-span-2">
          Number of guests *
          <select name="guests" defaultValue="1" className={inputClass}>
          {[1, 2, 3, 4].map((count) => (
              <option key={count} value={count}>{count} {count === 1 ? "guest" : "guests"}</option>
            ))}
          </select>
        </label>
        <label className="text-xs font-semibold tracking-[0.08em] text-forest/75 uppercase sm:col-span-2">
          Additional message
          <textarea name="message" rows={4} className={`${inputClass} h-auto resize-none py-3`} placeholder="Anything you would like us to know?" />
        </label>
      </div>

      <button
        type="submit"
        disabled={status === "submitting"}
        className="group mt-7 flex h-14 w-full items-center justify-center gap-3 bg-forest px-6 text-xs font-semibold tracking-[0.16em] text-cream uppercase transition hover:bg-forest-light disabled:cursor-wait disabled:opacity-70"
      >
        {status === "submitting" ? <LoaderCircle className="size-4 animate-spin" /> : <Send className="size-4 transition-transform group-hover:translate-x-1" />}
        {status === "submitting" ? "Validating request…" : "Request appointment"}
      </button>
      <p className="mt-4 text-center text-xs leading-5 text-forest/45">Your preferred time is subject to confirmation once booking is connected.</p>
    </form>
  );
}
