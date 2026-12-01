import { useState, type FormEvent } from "react";
import { type WindowProps } from "prozilla-os";
import { Mail, Send, ExternalLink, Download } from "lucide-react";
import { PROFILE } from "../data/profile";

export function ContactApp(_props: WindowProps) {
  const [status, setStatus] = useState<{ type: "idle" | "sending" | "success" | "error"; text: string }>({
    type: "idle",
    text: "",
  });

  const handleSubmit = async (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    const form = event.currentTarget;
    setStatus({ type: "sending", text: "Sending your message..." });

    try {
      const response = await fetch(PROFILE.formspreeEndpoint, {
        method: "POST",
        body: new FormData(form),
        headers: { Accept: "application/json" },
      });

      if (!response.ok) {
        throw new Error("Submission failed");
      }

      form.reset();
      setStatus({
        type: "success",
        text: "Thanks, your message has been sent. I will get back to you soon.",
      });
    } catch {
      setStatus({
        type: "error",
        text: `Something went wrong. Please email ${PROFILE.email} or try again.`,
      });
    }
  };

  return (
    <div className="os-app-scroll">
      <div className="os-contact-header">
        <span className="os-eyebrow">Get in touch</span>
        <h1>Let&apos;s build something dependable, useful, and smarter than yesterday.</h1>
        <div className="os-links-row">
          <a className="os-action-btn primary" href={`mailto:${PROFILE.email}`}>
            <Mail size={15} />
            <span>{PROFILE.email}</span>
          </a>
          <a className="os-action-btn" href={PROFILE.resumeUrl} download={PROFILE.resumeFileName}>
            <Download size={15} />
            <span>Download Resume</span>
          </a>
          <a className="os-chip-link" href={PROFILE.links.linkedin} target="_blank" rel="noopener noreferrer">
            <span>LinkedIn</span>
            <ExternalLink size={13} />
          </a>
          <a className="os-chip-link" href={PROFILE.links.github} target="_blank" rel="noopener noreferrer">
            <span>GitHub</span>
            <ExternalLink size={13} />
          </a>
          <a className="os-chip-link" href={PROFILE.links.goodsenpai} target="_blank" rel="noopener noreferrer">
            <img src="/assets/goodsenpai.png" alt="" width={14} height={14} className="os-inline-icon" />
            <span>GoodSenpai</span>
            <ExternalLink size={13} />
          </a>
        </div>
      </div>

      <form className="os-contact-form os-card" onSubmit={handleSubmit}>
        <label className="os-field">
          <span>Name</span>
          <input type="text" name="name" autoComplete="name" required />
        </label>
        <label className="os-field">
          <span>Email</span>
          <input type="email" name="email" autoComplete="email" required />
        </label>
        <label className="os-field">
          <span>Message</span>
          <textarea name="message" rows={4} required />
        </label>
        <input type="hidden" name="_subject" value="New message from akshaygupta.me" />
        <button className="os-action-btn primary" type="submit" disabled={status.type === "sending"}>
          <Send size={15} />
          <span>{status.type === "sending" ? "Sending..." : "Send message"}</span>
        </button>
        {status.text && (
          <p className={`os-form-status ${status.type}`} role="status" aria-live="polite">
            {status.text}
          </p>
        )}
      </form>
    </div>
  );
}
