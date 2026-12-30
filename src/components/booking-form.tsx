"use client";

import { FormEvent, useState } from "react";
import { track } from "@vercel/analytics";

const serviceOptions = [
  "Live performance",
  "Wedding music",
  "Corporate or private event",
  "Private lessons",
  "School or college teaching",
  "Artist development",
  "Creative event direction",
  "Music technology",
  "Other",
];

export function BookingForm({ defaultService = "", band }: { defaultService?: string; band?: string }) {
  const [status, setStatus] = useState<"idle" | "sending" | "sent" | "error">(
    "idle",
  );
  const [errorMessage, setErrorMessage] = useState("");

  async function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const form = event.currentTarget;
    const data = Object.fromEntries(new FormData(form));
    if (band) data.details = `Interested in: ${band}\n\n${data.details}`;
    setStatus("sending");
    setErrorMessage("");

    try {
      const response = await fetch("/api/booking", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(data),
      });
      const result = (await response.json()) as { error?: string };

      if (!response.ok) {
        throw new Error(result.error || "Your inquiry could not be sent.");
      }

      track("booking_inquiry_submitted", {
        service: String(data.service || "unknown"),
        hasDate: Boolean(data.date),
        hasLocation: Boolean(data.location),
        hasPhone: Boolean(data.phone),
      });

      form.reset();
      setStatus("sent");
    } catch (error) {
      track("booking_inquiry_failed", {
        service: String(data.service || "unknown"),
      });
      setErrorMessage(
        error instanceof Error
          ? error.message
          : "Your inquiry could not be sent. Please try again.",
      );
      setStatus("error");
    }
  }

  return (
    <form className="booking-form" onSubmit={handleSubmit}>
      <div className="booking-form-trap" aria-hidden="true">
        <label htmlFor="website">Website</label>
        <input
          id="website"
          name="website"
          type="text"
          autoComplete="off"
          tabIndex={-1}
        />
      </div>
      {band && <p className="form-field-wide">Interested in <strong>{band}</strong></p>}
      <div className="form-field form-field-wide">
        <label htmlFor="service">What can I help with?</label>
        <select id="service" name="service" required defaultValue={defaultService}>
          <option value="" disabled>
            Select a service
          </option>
          {serviceOptions.map((option) => (
            <option key={option}>{option}</option>
          ))}
        </select>
      </div>

      <div className="form-field">
        <label htmlFor="name">Your name</label>
        <input id="name" name="name" autoComplete="name" minLength={2} maxLength={100} required />
      </div>
      <div className="form-field">
        <label htmlFor="email">Email</label>
        <input id="email" name="email" type="email" autoComplete="email" required />
      </div>
      <div className="form-field">
        <label htmlFor="phone">Phone <span>optional</span></label>
        <input id="phone" name="phone" type="tel" autoComplete="tel" />
      </div>
      <div className="form-field">
        <label htmlFor="date">Preferred date <span>optional</span></label>
        <input id="date" name="date" type="date" />
      </div>
      <div className="form-field">
        <label htmlFor="location">Location or venue</label>
        <input
          id="location"
          name="location"
          placeholder="City, venue, or online"
        />
      </div>
      <div className="form-field">
        <label htmlFor="guests">Estimated guests <span>optional</span></label>
        <input id="guests" name="guests" inputMode="numeric" placeholder="e.g. 120" />
      </div>
      <div className="form-field">
        <label htmlFor="budget">Working budget <span>optional</span></label>
        <select id="budget" name="budget" defaultValue="">
          <option value="">Select a range</option>
          <option>Under $500</option>
          <option>$500–$1,000</option>
          <option>$1,000–$2,500</option>
          <option>$2,500–$5,000</option>
          <option>$5,000+</option>
          <option>Not sure yet</option>
        </select>
      </div>
      <div className="form-field">
        <label htmlFor="referral">How did you find me? <span>optional</span></label>
        <input id="referral" name="referral" />
      </div>
      <div className="form-field form-field-wide">
        <label htmlFor="details">Tell me about the project</label>
        <textarea
          id="details"
          name="details"
          required
          minLength={10}
          maxLength={5000}
          rows={5}
          placeholder="What are you planning, what should it feel like, and what would make it a success?"
        />
      </div>

      <div className="form-submit form-field-wide">
        <button
          className="button button-primary"
          type="submit"
          disabled={status === "sending"}
        >
          {status === "sending" ? "Sending..." : "Send inquiry"}{" "}
          <span aria-hidden="true">↗</span>
        </button>
        <p>
          This sends your inquiry directly to Reid. You&apos;ll receive a
          confirmation email for your records.
        </p>
      </div>
      {status === "sent" && (
        <p className="form-status form-status-success form-field-wide" role="status">
          Thanks. Your inquiry was sent successfully. Reid will be in touch.
        </p>
      )}
      {status === "error" && (
        <p className="form-status form-status-error form-field-wide" role="alert">
          {errorMessage}
        </p>
      )}
    </form>
  );
}
