import { useEffect, useRef, useState } from "react";
import emailjs from "@emailjs/browser";

const RECAPTCHA_SITE_KEY = "6LdiwFAtAAAAAFErLXvxK8UH1Kl7AzKLt6Kw-wKS";

declare global {
  interface Window {
    grecaptcha: {
      render: (container: string | HTMLElement, params: object) => number;
      execute: (widgetId?: number) => void;
      reset: (widgetId?: number) => void;
    };
    onRecaptchaLoad: () => void;
  }
}

export default function Contact() {
  const [subject, setSubject] = useState("");
  const [email, setEmail] = useState("");
  const [body, setBody] = useState("");
  const [error, setError] = useState("");
  const [submitted, setSubmitted] = useState(false);
  const [loading, setLoading] = useState(false);
  const widgetIdRef = useRef<number | null>(null);
  const pendingRef = useRef<{ subject: string; email: string; body: string } | null>(null);

  function handleSubmit() {
    if (!subject || !email || !body) {
      setError("Please fill in all fields.");
      return;
    } else if (!/\S+@\S+\.\S+/.test(email)) {
      setError("Please enter a valid email address.");
      return;
    } else {
      setError("");
    }
    setLoading(true);
    pendingRef.current = { subject, email, body };
    window.grecaptcha.execute(widgetIdRef.current ?? undefined);
  }

  useEffect(() => {
    window.onRecaptchaLoad = () => {
      widgetIdRef.current = window.grecaptcha.render("recaptcha-container", {
        sitekey: RECAPTCHA_SITE_KEY,
        size: "invisible",
        callback: (token: string) => {
          const data = pendingRef.current;
          if (!data) return;
          emailjs
            .send(
              "service_we08gqy",
              "template_e1nzbdp",
              { subject: data.subject, from_email: data.email, message: data.body, "g-recaptcha-response": token },
              { publicKey: "BKQ0Is5sVk3mUNZN9" }
            )
            .then(() => {
              setLoading(false);
              setSubmitted(true);
              pendingRef.current = null;
              window.grecaptcha.reset(widgetIdRef.current ?? undefined);
              setTimeout(() => setSubmitted(false), 1500);
            })
            .catch((err) => {
              setLoading(false);
              setError("Something went wrong. Please try again.");
              pendingRef.current = null;
              window.grecaptcha.reset(widgetIdRef.current ?? undefined);
            });
        },
      });
    };

    const script = document.createElement("script");
    script.src = "https://www.google.com/recaptcha/api.js?onload=onRecaptchaLoad&render=explicit";
    script.async = true;
    script.defer = true;
    document.body.appendChild(script);
    return () => {
      document.body.removeChild(script);
      window.onRecaptchaLoad = undefined as unknown as () => void;
    };
  }, []);

  return (
    <section id="contact" className="relative">
      <i className="sparkle sparkle-contact-1">✦</i>
      <i className="sparkle sparkle-contact-2">+</i>
      <i className="sparkle sparkle-contact-3">✦</i>
      <div className="max-w-[1140px] mx-auto px-12 py-20 max-md:px-6 max-md:py-[60px]">
        <h2 className="text-[clamp(22px,3.5vw,32px)] font-bold text-white mb-10">
          Lets Connect <span className="text-[#a78bfa] text-[0.75em] align-middle">✦</span>
        </h2>
        <p className="text-white/55 text-[15px] leading-[1.7] mb-6">
          I'm currently open to new opportunities. Let's build something
          great together.
        </p>
        <form className="w-full flex flex-col gap-4 mt-2" action={handleSubmit} noValidate>
          <div className="flex flex-col gap-1.5 text-left">
            <label htmlFor="contact-subject" className="text-[13px] font-medium text-white/55">To</label>
            <p className="w-full bg-[#1a1a1a] border border-white/[0.08] rounded-lg px-4 py-3 text-sm text-white outline-none resize-y ">
              marcelinopozo2001@gmail.com
            </p>
          </div>
          <div className="flex flex-col gap-1.5 text-left">
            <label htmlFor="contact-email" className="text-[13px] font-medium text-white/55">Your email</label>
            <input
              id="contact-email"
              type="email"
              placeholder="you@example.com"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              required
              className="w-full bg-[#1a1a1a] border border-white/[0.08] rounded-lg px-4 py-3 text-sm text-white outline-none transition-colors duration-[180ms] placeholder:text-white/25 focus:border-[#a78bfa]"
            />
          </div>
          <div className="flex flex-col gap-1.5 text-left">
            <label htmlFor="contact-subject" className="text-[13px] font-medium text-white/55">Subject</label>
            <input
              id="contact-subject"
              type="text"
              placeholder="Type of opportunity (e.g. contract, full-time, etc.)"
              value={subject}
              onChange={(e) => setSubject(e.target.value)}
              required
              className="w-full bg-[#1a1a1a] border border-white/[0.08] rounded-lg px-4 py-3 text-sm text-white outline-none transition-colors duration-[180ms] resize-y placeholder:text-white/25 focus:border-[#a78bfa]"
            />
          </div>
          <div className="flex flex-col gap-1.5 text-left">
            <label htmlFor="contact-body" className="text-[13px] font-medium text-white/55">Message</label>
            <textarea
              id="contact-body"
              placeholder="Give me some details about this opportunity..."
              rows={5}
              value={body}
              onChange={(e) => setBody(e.target.value)}
              required
              className="w-full bg-[#1a1a1a] border border-white/[0.08] rounded-lg px-4 py-3 text-sm text-white outline-none transition-colors duration-[180ms] resize-y placeholder:text-white/25 focus:border-[#a78bfa]"
              style={{ minHeight: "120px", maxHeight: "320px" }}
            />
          </div>
          <p className="flex justify-center text-red-700">{error}</p>
          <div id="recaptcha-container"></div>
          <button 
            type="submit"
            disabled={loading || !subject || !email || !body}
            className="
              self-start 
              inline-flex 
              items-center 
              justify-center 
              px-[22px] py-[10px] 
              rounded-full 
              text-sm font-medium text-white
              transition-all 
              duration-200 
              bg-gradient-to-br from-[#a78bfa] to-[#f0abfc] 
              hover:opacity-85 hover:-translate-y-px
              relative overflow-hidden
              disabled:opacity-70 disabled:cursor-not-allowed disabled:translate-y-0
            "
          >
            <span
              className="transition-opacity duration-200"
              style={{ opacity: loading || submitted ? 0 : 1 }}
            >
              Send message
            </span>
            <span
              className="absolute transition-opacity duration-200"
              style={{ opacity: loading ? 1 : 0 }}
            >
              <svg className="animate-spin h-4 w-4 text-white" xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24">
                <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4" />
                <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8v4a4 4 0 00-4 4H4z" />
              </svg>
            </span>
            <span
              className="absolute transition-opacity duration-200"
              style={{ opacity: submitted ? 1 : 0 }}
            >
              Submitted!
            </span>
          </button>
        </form>
      </div>
    </section>
  );
}
