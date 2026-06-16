"use client";

import { useState } from "react";

export default function Newsletter() {
  const [email, setEmail] = useState("");
  const [submitted, setSubmitted] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    // No backend by design. To collect emails, connect this form to a service
    // like Mailchimp, Buttondown, or a Vercel serverless function later.
    if (email.trim()) setSubmitted(true);
  };

  return (
    <section className="bg-gradient-to-br from-pink-soft/50 via-blush to-cream py-16 sm:py-20">
      <div className="container-page max-w-2xl text-center">
        <h2 className="section-title">Join the Fioree family</h2>
        <p className="mx-auto mt-3 max-w-md text-muted">
          Be the first to know about new collections and special offers — plus
          10% off your first order.
        </p>

        {submitted ? (
          <p className="mt-8 rounded-full bg-white px-6 py-3 text-sm font-medium text-rose-gold shadow-soft">
            Thank you! Check your inbox for your welcome offer. 💌
          </p>
        ) : (
          <form
            onSubmit={handleSubmit}
            className="mx-auto mt-8 flex max-w-md flex-col gap-3 sm:flex-row"
          >
            <label htmlFor="newsletter-email" className="sr-only">
              Email address
            </label>
            <input
              id="newsletter-email"
              type="email"
              required
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              placeholder="Enter your email"
              className="flex-1 rounded-full border border-pink-soft bg-white px-5 py-3 text-sm text-ink outline-none transition focus:border-rose-gold focus:ring-2 focus:ring-rose-gold/30"
            />
            <button type="submit" className="btn-primary">
              Subscribe
            </button>
          </form>
        )}
      </div>
    </section>
  );
}
