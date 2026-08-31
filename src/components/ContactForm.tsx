"use client";

import React, { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Mail, Send, CheckCircle, AlertCircle } from "lucide-react";

export default function ContactForm() {
  const [formState, setFormState] = useState({
    name: "Abhijit Patra",
    email: "",
    subject: "",
    message: "",
  });
  const [status, setStatus] = useState<"idle" | "submitting" | "success" | "error">("idle");
  const [errorMessage, setErrorMessage] = useState("");

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    const { name, value } = e.target;
    setFormState((prev) => ({ ...prev, [name]: value }));
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!formState.name || !formState.email || !formState.message) {
      setErrorMessage("Please fill in all the required fields.");
      setStatus("error");
      return;
    }

    if (typeof window !== "undefined" && !navigator.onLine) {
      setErrorMessage("You appear to be offline. Please check your internet connection and try again.");
      setStatus("error");
      return;
    }

    setStatus("submitting");

    try {
      const response = await fetch("/api/send-email", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({
          to: formState.email,
          senderName: formState.name,
          subject: formState.subject || "No Subject",
          message: formState.message,
        }),
      });

      const result = await response.json();
      if (response.ok && result.success) {
        setStatus("success");
        setFormState({
          name: "Abhijit Patra",
          email: "",
          subject: "",
          message: "",
        });
      } else {
        console.warn("Email submission failed:", result.error || result);
        setErrorMessage(result.error || "Failed to send the email. Please make sure your SMTP credentials are configured.");
        setStatus("error");
      }
    } catch (error) {
      console.warn("Email submission failed due to network error:", error);
      setErrorMessage("Unable to send email due to a network connection issue or backend error. Please try again later.");
      setStatus("error");
    }
  };

  return (
    <div className="rounded-2xl glass-card p-6 md:p-8 relative overflow-hidden">
      {/* Glow highlight */}
      <div className="absolute -top-24 -left-24 w-48 h-48 rounded-full radial-gradient-glow-1 opacity-20 pointer-events-none" />

      <AnimatePresence mode="wait">
        {status === "success" ? (
          <motion.div
            key="success"
            initial={{ opacity: 0, scale: 0.95 }}
            animate={{ opacity: 1, scale: 1 }}
            exit={{ opacity: 0, scale: 0.95 }}
            transition={{ duration: 0.3 }}
            className="flex flex-col items-center justify-center text-center py-16"
          >
            <div className="w-16 h-16 rounded-full bg-cyber-emerald/10 border border-cyber-emerald/30 flex items-center justify-center mb-6 shadow-[0_0_15px_rgba(16,185,129,0.2)]">
              <CheckCircle className="w-8 h-8 text-cyber-emerald" />
            </div>
            <h3 className="text-2xl font-bold text-white mb-2">Email Sent Successfully!</h3>
            <p className="text-slate-400 text-sm max-w-sm">
              Your email has been sent from your address to the recipient.
            </p>
            <button
              onClick={() => setStatus("idle")}
              type="button"
              className="mt-8 px-6 py-2.5 rounded-full border border-slate-800 hover:border-slate-700 text-slate-300 hover:text-white text-xs font-semibold font-mono tracking-wider transition-all duration-300"
            >
              SEND ANOTHER MESSAGE
            </button>
          </motion.div>
        ) : (
          <motion.form
            key="form"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.3 }}
            onSubmit={handleSubmit}
            className="space-y-6"
          >
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
              {/* Name */}
              <div className="flex flex-col gap-2">
                <label htmlFor="name" className="text-xs font-mono font-semibold text-slate-400">
                  SENDER NAME *
                </label>
                <input
                  type="text"
                  id="name"
                  name="name"
                  value={formState.name}
                  onChange={handleChange}
                  required
                  className="w-full bg-slate-950/80 border border-slate-900 rounded-xl px-4 py-3 text-sm text-white focus:outline-none focus:border-cyber-purple focus:shadow-[0_0_15px_rgba(124,58,237,0.15)] transition-all duration-300"
                  placeholder="Abhijit Patra"
                />
              </div>

              {/* Email */}
              <div className="flex flex-col gap-2">
                <label htmlFor="email" className="text-xs font-mono font-semibold text-slate-400">
                  RECIPIENT EMAIL (TO) *
                </label>
                <input
                  type="email"
                  id="email"
                  name="email"
                  value={formState.email}
                  onChange={handleChange}
                  required
                  className="w-full bg-slate-950/80 border border-slate-900 rounded-xl px-4 py-3 text-sm text-white focus:outline-none focus:border-cyber-purple focus:shadow-[0_0_15px_rgba(124,58,237,0.15)] transition-all duration-300"
                  placeholder="recipient@example.com"
                />
              </div>
            </div>

            {/* Subject */}
            <div className="flex flex-col gap-2">
              <label htmlFor="subject" className="text-xs font-mono font-semibold text-slate-400">
                SUBJECT
              </label>
              <input
                type="text"
                id="subject"
                name="subject"
                value={formState.subject}
                onChange={handleChange}
                className="w-full bg-slate-950/80 border border-slate-900 rounded-xl px-4 py-3 text-sm text-white focus:outline-none focus:border-cyber-purple focus:shadow-[0_0_15px_rgba(124,58,237,0.15)] transition-all duration-300"
                placeholder="Collaboration Opportunity"
              />
            </div>

            {/* Message */}
            <div className="flex flex-col gap-2">
              <label htmlFor="message" className="text-xs font-mono font-semibold text-slate-400">
                MESSAGE *
              </label>
              <textarea
                id="message"
                name="message"
                value={formState.message}
                onChange={handleChange}
                required
                rows={5}
                className="w-full bg-slate-950/80 border border-slate-900 rounded-xl px-4 py-3 text-sm text-white focus:outline-none focus:border-cyber-purple focus:shadow-[0_0_15px_rgba(124,58,237,0.15)] transition-all duration-300 resize-none"
                placeholder="Hi Abhijit, I would love to talk about a project opportunity..."
              />
            </div>

            {status === "error" && (
              <div className="flex items-center gap-2 text-xs text-cyber-pink font-mono">
                <AlertCircle className="w-4 h-4 flex-shrink-0" />
                <span>{errorMessage}</span>
              </div>
            )}

            {/* Submit button */}
            <button
              type="submit"
              disabled={status === "submitting"}
              className="w-full relative group py-3 px-6 rounded-xl bg-gradient-to-r from-cyber-purple to-cyber-blue hover:shadow-[0_0_20px_rgba(124,58,237,0.4)] disabled:opacity-50 text-white text-sm font-bold tracking-wider hover:scale-[1.01] active:scale-[0.99] transition-all duration-300 flex items-center justify-center gap-2 overflow-hidden"
            >
              {status === "submitting" ? (
                <>
                  <span className="w-4 h-4 border-2 border-white border-t-transparent rounded-full animate-spin" />
                  SENDING MESSAGE...
                </>
              ) : (
                <>
                  <Send className="w-4 h-4" />
                  SEND MESSAGE
                </>
              )}
              <span className="absolute inset-0 bg-white opacity-0 group-hover:opacity-10 transition-opacity duration-300" />
            </button>
          </motion.form>
        )}
      </AnimatePresence>
    </div>
  );
}

