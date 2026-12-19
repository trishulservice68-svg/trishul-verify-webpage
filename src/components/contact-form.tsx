"use client";

import { useState } from "react";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import {
  AlertCircle,
  CheckCircle2,
  Loader2,
  Lock,
  Send,
} from "lucide-react";
import { Button } from "./ui/button";
import {
  FieldError,
  Input,
  Label,
  Select,
  Textarea,
} from "./ui/form-controls";
import {
  contactSchema,
  serviceOptions,
  volumeOptions,
  type ContactFormValues,
} from "@/lib/contact-schema";
import { site } from "@/lib/site";

type SubmitState =
  | { status: "idle" }
  | { status: "success"; name: string }
  | { status: "error"; message: string };

export function ContactForm() {
  const [submitState, setSubmitState] = useState<SubmitState>({
    status: "idle",
  });

  const {
    register,
    handleSubmit,
    reset,
    formState: { errors, isSubmitting },
  } = useForm<ContactFormValues>({
    resolver: zodResolver(contactSchema),
    defaultValues: {
      fullName: "",
      companyName: "",
      designation: "",
      workEmail: "",
      contactNumber: "",
      serviceRequired: "",
      monthlyVolume: "",
      message: "",
      consent: false,
      website: "",
    },
  });

  const onSubmit = async (values: ContactFormValues) => {
    setSubmitState({ status: "idle" });
    try {
      const response = await fetch("/api/contact", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(values),
      });

      const data = (await response.json().catch(() => null)) as {
        ok?: boolean;
        error?: string;
      } | null;

      if (!response.ok || !data?.ok) {
        setSubmitState({
          status: "error",
          message:
            data?.error ||
            "We could not send your enquiry right now. Please try again or email us directly.",
        });
        return;
      }

      setSubmitState({ status: "success", name: values.fullName.trim() });
      reset();
    } catch {
      setSubmitState({
        status: "error",
        message:
          "A network error prevented your enquiry from being sent. Please try again or email us directly.",
      });
    }
  };

  if (submitState.status === "success") {
    return (
      <div
        role="status"
        aria-live="polite"
        className="flex min-h-[480px] flex-col items-center justify-center rounded-2xl border border-teal/25 bg-teal/[0.05] p-8 text-center sm:p-12"
      >
        <span className="flex size-16 items-center justify-center rounded-full bg-teal/15 text-teal-600">
          <CheckCircle2 className="size-8" aria-hidden="true" />
        </span>
        <h3 className="mt-5 font-display text-2xl font-extrabold text-navy">
          Thank you, {submitState.name.split(" ")[0]}.
        </h3>
        <p className="mt-3 max-w-md text-sm leading-relaxed text-slate-600">
          Your enquiry has been sent to our team. We will review your
          requirements and get back to you at the email address you provided.
        </p>
        <p className="mt-4 text-sm text-slate-500">
          For urgent requirements, email{" "}
          <a
            href={`mailto:${site.email}`}
            className="font-semibold text-teal-700 underline underline-offset-2"
          >
            {site.email}
          </a>
          .
        </p>
        <Button
          type="button"
          variant="secondary"
          className="mt-6"
          onClick={() => setSubmitState({ status: "idle" })}
        >
          Submit another enquiry
        </Button>
      </div>
    );
  }

  return (
    <form
      onSubmit={handleSubmit(onSubmit)}
      noValidate
      className="grid gap-5"
      aria-label="Consultation enquiry form"
    >
      {submitState.status === "error" ? (
        <div
          role="alert"
          className="flex items-start gap-2.5 rounded-xl border border-red-200 bg-red-50 px-4 py-3 text-sm text-red-700"
        >
          <AlertCircle className="mt-0.5 size-4 shrink-0" aria-hidden="true" />
          <div>
            <p className="font-semibold">Your enquiry could not be sent.</p>
            <p className="mt-0.5 text-[13px] leading-relaxed">
              {submitState.message} You can also email us at{" "}
              <a
                href={`mailto:${site.email}`}
                className="font-semibold underline underline-offset-2"
              >
                {site.email}
              </a>
              .
            </p>
          </div>
        </div>
      ) : null}

      <div className="grid gap-5 sm:grid-cols-2">
        <div>
          <Label htmlFor="fullName" required>
            Full Name
          </Label>
          <Input
            id="fullName"
            type="text"
            autoComplete="name"
            placeholder="Your full name"
            aria-invalid={errors.fullName ? "true" : undefined}
            aria-describedby={errors.fullName ? "fullName-error" : undefined}
            {...register("fullName")}
          />
          <FieldError message={errors.fullName?.message} />
        </div>
        <div>
          <Label htmlFor="companyName" required>
            Company Name
          </Label>
          <Input
            id="companyName"
            type="text"
            autoComplete="organization"
            placeholder="Your organisation"
            aria-invalid={errors.companyName ? "true" : undefined}
            {...register("companyName")}
          />
          <FieldError message={errors.companyName?.message} />
        </div>
        <div>
          <Label htmlFor="designation" required>
            Designation
          </Label>
          <Input
            id="designation"
            type="text"
            autoComplete="organization-title"
            placeholder="e.g. HR Manager"
            aria-invalid={errors.designation ? "true" : undefined}
            {...register("designation")}
          />
          <FieldError message={errors.designation?.message} />
        </div>
        <div>
          <Label htmlFor="workEmail" required>
            Work Email
          </Label>
          <Input
            id="workEmail"
            type="email"
            autoComplete="email"
            placeholder="name@company.com"
            aria-invalid={errors.workEmail ? "true" : undefined}
            {...register("workEmail")}
          />
          <FieldError message={errors.workEmail?.message} />
        </div>
        <div>
          <Label htmlFor="contactNumber" required>
            Contact Number
          </Label>
          <Input
            id="contactNumber"
            type="tel"
            autoComplete="tel"
            placeholder="+91 98XXX XXXXX"
            aria-invalid={errors.contactNumber ? "true" : undefined}
            {...register("contactNumber")}
          />
          <FieldError message={errors.contactNumber?.message} />
        </div>
        <div>
          <Label htmlFor="serviceRequired" required>
            Service Required
          </Label>
          <Select
            id="serviceRequired"
            defaultValue=""
            aria-invalid={errors.serviceRequired ? "true" : undefined}
            {...register("serviceRequired")}
          >
            <option value="" disabled>
              Select a service
            </option>
            {serviceOptions.map((option) => (
              <option key={option} value={option}>
                {option}
              </option>
            ))}
          </Select>
          <FieldError message={errors.serviceRequired?.message} />
        </div>
        <div className="sm:col-span-2">
          <Label htmlFor="monthlyVolume">
            Expected Monthly Verification Volume
          </Label>
          <Select
            id="monthlyVolume"
            defaultValue=""
            {...register("monthlyVolume")}
          >
            <option value="">Select expected volume</option>
            {volumeOptions.map((option) => (
              <option key={option} value={option}>
                {option}
              </option>
            ))}
          </Select>
        </div>
        <div className="sm:col-span-2">
          <Label htmlFor="message" required>
            Message
          </Label>
          <Textarea
            id="message"
            placeholder="Tell us about your roles, locations, expected hiring volume and any specific verification requirements."
            aria-invalid={errors.message ? "true" : undefined}
            {...register("message")}
          />
          <FieldError message={errors.message?.message} />
        </div>
      </div>

      {/* Honeypot — hidden from real users and assistive technology */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -left-[9999px] top-auto h-px w-px overflow-hidden opacity-0"
      >
        <label htmlFor="website">Website</label>
        <input
          id="website"
          type="text"
          tabIndex={-1}
          autoComplete="off"
          {...register("website")}
        />
      </div>

      <div>
        <label className="flex cursor-pointer items-start gap-3 rounded-xl border border-slate-200 bg-mist/60 p-4 transition-colors hover:border-slate-300">
          <input
            type="checkbox"
            className="mt-0.5 size-4 shrink-0 accent-teal-600"
            aria-invalid={errors.consent ? "true" : undefined}
            {...register("consent")}
          />
          <span className="text-[13px] leading-relaxed text-slate-600">
            I consent to Trishul Verify contacting me regarding this enquiry
            and processing the details submitted above for that purpose. Please
            do not include sensitive identity documents or candidate personal
            data in this form.
          </span>
        </label>
        <FieldError message={errors.consent?.message} />
      </div>

      <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
        <Button type="submit" size="lg" disabled={isSubmitting}>
          {isSubmitting ? (
            <>
              <Loader2 className="size-4 animate-spin" aria-hidden="true" />
              Sending enquiry…
            </>
          ) : (
            <>
              Request a Consultation
              <Send className="size-4" aria-hidden="true" />
            </>
          )}
        </Button>
        <p className="inline-flex items-center gap-1.5 text-xs text-slate-500">
          <Lock className="size-3.5 text-teal-600" aria-hidden="true" />
          Your details are handled confidentially.
        </p>
      </div>
    </form>
  );
}
