"use client";

import { useState } from "react";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import ProposalOutput from "@/components/ProposalOutput";
import ProposalSkeleton from "@/components/ProposalSkeleton";
import type { ProposalFormData, Tone } from "@/lib/types";

const TONE_OPTIONS: { value: Tone; label: string; desc: string }[] = [
  { value: "professional", label: "Professional", desc: "Formal & confident" },
  { value: "friendly", label: "Friendly", desc: "Warm & approachable" },
  { value: "premium", label: "Premium", desc: "Elevated & refined" },
];

const INITIAL_FORM: ProposalFormData = {
  clientName: "",
  clientIndustry: "",
  projectType: "",
  projectDescription: "",
  deliverables: "",
  timeline: "",
  budget: "",
  tone: "professional",
};

interface FieldProps {
  label: string;
  hint?: string;
  required?: boolean;
  children: React.ReactNode;
}

function Field({ label, hint, required, children }: FieldProps) {
  return (
    <div className="space-y-1.5">
      <label className="flex items-center gap-1 text-xs font-medium text-ash/60 tracking-wide uppercase">
        {label}
        {required && <span className="text-accent">*</span>}
      </label>
      {hint && <p className="text-xs text-ash/30">{hint}</p>}
      {children}
    </div>
  );
}

const inputClass =
  "w-full bg-ink-soft border border-white/8 text-ash text-sm px-4 py-3 rounded-sm placeholder:text-ash/20 focus:outline-none focus:border-accent/40 transition-colors";

export default function GeneratePage() {
  const [form, setForm] = useState<ProposalFormData>(INITIAL_FORM);
  const [loading, setLoading] = useState(false);
  const [proposal, setProposal] = useState<string | null>(null);
  const [warning, setWarning] = useState<string | undefined>();
  const [copied, setCopied] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const set = (key: keyof ProposalFormData) => (
    e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>
  ) => setForm((f) => ({ ...f, [key]: e.target.value }));

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);
    setProposal(null);
    setWarning(undefined);
    setError(null);

    try {
      const res = await fetch("/api/generate-proposal", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(form),
      });
      const data = await res.json();
      if (!res.ok) throw new Error(data.error || "Failed to generate proposal.");
      setProposal(data.proposal);
      setWarning(data.error);
    } catch (err: unknown) {
      setError(err instanceof Error ? err.message : "Something went wrong.");
    } finally {
      setLoading(false);
    }
  };

  const handleCopy = () => {
    if (!proposal) return;
    navigator.clipboard.writeText(proposal).then(() => {
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    });
  };

  const handleReset = () => {
    setProposal(null);
    setWarning(undefined);
    setError(null);
    setForm(INITIAL_FORM);
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  return (
    <div className="min-h-screen bg-ink text-ash">
      <Navbar />

      <main className="max-w-6xl mx-auto px-6 pt-28 pb-24">
        {/* Page header */}
        <div className="mb-12">
          <p className="text-accent/60 text-xs tracking-widest uppercase mb-3">Generator</p>
          <h1 className="font-display text-4xl sm:text-5xl font-light text-ash/90">
            Create your proposal
          </h1>
          <p className="text-ash/40 text-sm mt-2">
            Fill in the details below and we&rsquo;ll generate a complete proposal in seconds.
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
          {/* Form panel */}
          <div className="lg:sticky lg:top-24 lg:self-start">
            <div className="border border-white/5 bg-ink-soft p-6 sm:p-8 rounded-sm">
              <h2 className="text-sm font-medium text-ash/60 tracking-widest uppercase mb-6">
                Project Details
              </h2>
              <form onSubmit={handleSubmit} className="space-y-5">
                {/* Row: client name + industry */}
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                  <Field label="Client Name" required>
                    <input
                      className={inputClass}
                      placeholder="Acme Inc."
                      value={form.clientName}
                      onChange={set("clientName")}
                      required
                    />
                  </Field>
                  <Field label="Industry">
                    <input
                      className={inputClass}
                      placeholder="SaaS, Retail, Healthcare…"
                      value={form.clientIndustry}
                      onChange={set("clientIndustry")}
                    />
                  </Field>
                </div>

                <Field label="Project Type" required>
                  <input
                    className={inputClass}
                    placeholder="Website redesign, Brand identity, Marketing campaign…"
                    value={form.projectType}
                    onChange={set("projectType")}
                    required
                  />
                </Field>

                <Field
                  label="Project Description"
                  hint="What do you need to accomplish? What's the goal?"
                  required
                >
                  <textarea
                    className={`${inputClass} resize-none`}
                    rows={4}
                    placeholder="We need to redesign the marketing site to improve conversion, update the brand identity, and prepare a launch campaign for Q3…"
                    value={form.projectDescription}
                    onChange={set("projectDescription")}
                    required
                  />
                </Field>

                <Field label="Key Deliverables" hint="Comma-separated list">
                  <input
                    className={inputClass}
                    placeholder="Landing page, 3 ad creatives, Email sequence, Analytics dashboard"
                    value={form.deliverables}
                    onChange={set("deliverables")}
                  />
                </Field>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                  <Field label="Timeline">
                    <input
                      className={inputClass}
                      placeholder="6 weeks, 3 months…"
                      value={form.timeline}
                      onChange={set("timeline")}
                    />
                  </Field>
                  <Field label="Budget">
                    <input
                      className={inputClass}
                      placeholder="$5,000 – $8,000"
                      value={form.budget}
                      onChange={set("budget")}
                    />
                  </Field>
                </div>

                {/* Tone selector */}
                <Field label="Tone">
                  <div className="grid grid-cols-3 gap-2">
                    {TONE_OPTIONS.map((t) => (
                      <button
                        key={t.value}
                        type="button"
                        onClick={() => setForm((f) => ({ ...f, tone: t.value }))}
                        className={`p-3 rounded-sm border text-left transition-all ${
                          form.tone === t.value
                            ? "border-accent/60 bg-accent/10 text-ash"
                            : "border-white/5 text-ash/40 hover:border-white/10 hover:text-ash/60"
                        }`}
                      >
                        <div className="text-xs font-medium">{t.label}</div>
                        <div className="text-xs mt-0.5 opacity-60">{t.desc}</div>
                      </button>
                    ))}
                  </div>
                </Field>

                {/* Error */}
                {error && (
                  <div className="px-4 py-3 bg-red-500/10 border border-red-500/20 text-red-400/80 text-xs rounded-sm">
                    {error}
                  </div>
                )}

                <button
                  type="submit"
                  disabled={loading}
                  className="w-full py-4 bg-accent text-ink font-medium text-sm tracking-wide rounded-sm hover:bg-accent/90 disabled:opacity-50 disabled:cursor-not-allowed transition-all flex items-center justify-center gap-2"
                >
                  {loading ? (
                    <>
                      <span className="w-4 h-4 border-2 border-ink/20 border-t-ink rounded-full animate-spin" />
                      Generating…
                    </>
                  ) : (
                    "Generate Proposal →"
                  )}
                </button>
              </form>
            </div>
          </div>

          {/* Output panel */}
          <div>
            <div className="border border-white/5 bg-ink-soft p-6 sm:p-8 rounded-sm min-h-[400px]">
              {!proposal && !loading && (
                <div className="flex flex-col items-center justify-center h-full min-h-[360px] text-center">
                  <div className="text-5xl mb-4 text-accent/20">◈</div>
                  <p className="text-ash/30 text-sm max-w-xs leading-relaxed">
                    Fill in your project details and click{" "}
                    <span className="text-ash/50">Generate Proposal</span> to see your proposal here.
                  </p>
                </div>
              )}
              {loading && <ProposalSkeleton />}
              {proposal && !loading && (
                <ProposalOutput
                  proposal={proposal}
                  warning={warning}
                  onReset={handleReset}
                  onCopy={handleCopy}
                  copied={copied}
                />
              )}
            </div>
          </div>
        </div>
      </main>

      <Footer />
    </div>
  );
}
