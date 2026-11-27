"use client";

import { useState, type FormEvent } from "react";
import { ArrowUpRight } from "lucide-react";
import SocialLinks from "./SocialLinks";
import { buildContactMailto, contactEmail } from "@/lib/contact";

const inputStyle = "mt-2 w-full rounded-none border-0 border-b border-white/20 bg-transparent px-0 py-3 text-base leading-8 sm:text-lg text-[#f0eee8] outline-none transition-colors placeholder:text-[#5e6876] focus:border-[#f97316]";

export default function Contact() {
  const [status, setStatus] = useState("");
  function submit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const form = event.currentTarget;
    const name = form.elements.namedItem("name") as HTMLInputElement;
    const message = form.elements.namedItem("message") as HTMLTextAreaElement;
    name.setCustomValidity(name.value.trim() ? "" : "Please enter your name.");
    message.setCustomValidity(message.value.trim() ? "" : "Please enter a message.");
    if (!form.reportValidity()) return;
    const data = new FormData(form);
    window.location.href = buildContactMailto(String(data.get("name")), String(data.get("email")), String(data.get("message")));
    setStatus("Your email app has been requested. Review and send the draft there, or email me directly using the link alongside this form.");
  }
  return <section id="contact" aria-labelledby="contact-title" className="relative isolate overflow-hidden">
    <div aria-hidden="true" className="contact-glow pointer-events-none absolute -right-24 top-0 -z-10 size-96 rounded-full bg-[radial-gradient(circle,#f9731612,transparent_65%)]" />
    <div className="portfolio-section grid gap-12 lg:grid-cols-2 lg:gap-24">
      <div><p className="section-eyebrow">05 / Get in touch</p><h2 id="contact-title" className="section-title mt-5">Good things start<br /><span className="text-[#929aa5]">with a conversation.</span></h2><p className="mt-6 max-w-sm text-base leading-8 sm:text-lg text-[#929aa5]">Have a project, a question, or a different perspective? I&apos;d like to hear from you.</p><a href={`mailto:${contactEmail}`} className="mt-8 inline-flex min-h-11 items-center gap-3 break-all text-sm leading-6 text-[#f0eee8] underline decoration-[#f97316]/60 underline-offset-8 hover:text-[#f97316]">{contactEmail}<ArrowUpRight aria-hidden="true" className="size-4 shrink-0" /></a><SocialLinks /></div>
      <form action={`mailto:${contactEmail}`} method="post" encType="text/plain" onSubmit={submit} className="space-y-5" aria-label="Compose a message">
        <div><label htmlFor="contact-name" className="section-eyebrow">Your name</label><input id="contact-name" name="name" autoComplete="name" required maxLength={100} placeholder="How should I call you?" onInput={event => event.currentTarget.setCustomValidity("")} className={inputStyle} /></div>
        <div><label htmlFor="contact-email" className="section-eyebrow">Email address</label><input id="contact-email" name="email" type="email" autoComplete="email" required maxLength={254} placeholder="you@example.com" className={inputStyle} /></div>
        <div><label htmlFor="contact-message" className="section-eyebrow">Your message</label><textarea id="contact-message" name="message" required maxLength={1500} rows={4} placeholder="A little about what you have in mind…" onInput={event => event.currentTarget.setCustomValidity("")} className={`${inputStyle} resize-y`} /></div>
        <p id="contact-note" className="text-sm leading-6 text-[#929aa5]">This opens a draft in your email app. Nothing is sent automatically.</p>
        <button type="submit" aria-describedby="contact-note" className="inline-flex min-h-12 items-center gap-10 rounded-sm border border-white/20 px-5 text-sm font-medium leading-6 text-[#f0eee8] transition-colors hover:border-[#f97316] hover:bg-white/5 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#f97316]">Open email draft<ArrowUpRight aria-hidden="true" className="size-4" /></button>
        <p role="status" className="min-h-6 text-sm leading-6 text-[#f97316]">{status}</p>
      </form>
    </div>
  </section>;
}
