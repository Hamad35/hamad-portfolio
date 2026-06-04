import { motion } from "framer-motion";
import {
  ArrowRight,
  CalendarCheck,
  GraduationCap,
  Loader2,
  Send,
  Sparkles,
} from "lucide-react";
import { useMemo, useState, type FormEvent } from "react";
import { contactLinks, courses, services } from "../data/portfolio";
import {
  submitPortfolioLead,
  type IntakeType,
  type PortfolioLeadPayload,
} from "../lib/portfolioBackend";
import { Section } from "./Section";

const intakeOptions: Array<{
  type: IntakeType;
  label: string;
  icon: typeof Sparkles;
}> = [
  { type: "service_request", label: "Service Request", icon: Sparkles },
  { type: "consultation_call", label: "Book Call", icon: CalendarCheck },
  {
    type: "course_enrollment",
    label: "Course Enrollment",
    icon: GraduationCap,
  },
  { type: "general_lead", label: "General Lead", icon: Send },
];

const initialForm = {
  name: "",
  email: "",
  phone: "",
  company: "",
  service: services[0]?.title ?? "",
  course: courses[0]?.title ?? "",
  budget: "",
  timeline: "",
  preferredDate: "",
  timezone: "Asia/Karachi",
  experienceLevel: "Beginner",
  message: "",
};

type FormState = typeof initialForm;
type SubmitStatus = "idle" | "submitting" | "success" | "error";

const getSubmitLabel = (intakeType: IntakeType) => {
  if (intakeType === "consultation_call") return "Book Consultation";
  if (intakeType === "course_enrollment") return "Enroll Now";
  if (intakeType === "service_request") return "Submit Request";
  return "Send Lead";
};

export function Contact() {
  const [intakeType, setIntakeType] = useState<IntakeType>("service_request");
  const [form, setForm] = useState<FormState>(initialForm);
  const [status, setStatus] = useState<SubmitStatus>("idle");
  const [feedback, setFeedback] = useState("");

  const selectedIntro = useMemo(() => {
    if (intakeType === "consultation_call")
      return "Pick a preferred time and share the topic you want to discuss.";
    if (intakeType === "course_enrollment")
      return "Choose your course and I will follow up with enrollment details.";
    if (intakeType === "service_request")
      return "Tell me the service you need, budget range, and expected timeline.";
    return "Send a quick note and I will store it as a lead for follow-up.";
  }, [intakeType]);

  const updateField = (field: keyof FormState, value: string) => {
    setForm((current) => ({ ...current, [field]: value }));
    if (status !== "idle") {
      setStatus("idle");
      setFeedback("");
    }
  };

  const handleSubmit = async (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    setStatus("submitting");
    setFeedback("");

    const payload: PortfolioLeadPayload = {
      intakeType,
      name: form.name.trim(),
      email: form.email.trim(),
      phone: form.phone.trim(),
      company: form.company.trim(),
      service: intakeType === "service_request" ? form.service : undefined,
      course: intakeType === "course_enrollment" ? form.course : undefined,
      budget: intakeType === "service_request" ? form.budget.trim() : undefined,
      timeline:
        intakeType === "service_request" ? form.timeline.trim() : undefined,
      preferredDate:
        intakeType === "consultation_call" ? form.preferredDate : undefined,
      timezone:
        intakeType === "consultation_call" ? form.timezone.trim() : undefined,
      experienceLevel:
        intakeType === "course_enrollment" ? form.experienceLevel : undefined,
      message: form.message.trim(),
    };

    try {
      const result = await submitPortfolioLead(payload);
      setStatus("success");
      setFeedback(result.message);
      setForm(initialForm);
    } catch (error) {
      setStatus("error");
      setFeedback(
        error instanceof Error
          ? error.message
          : "Something went wrong. Please try again.",
      );
    }
  };

  return (
    <Section
      id="contact"
      eyebrow="Contact"
      title="Tell me what you want to build next."
      intro="Submit a service request, book a consultation, enroll in a course, or send a lead. Every submission is saved in Supabase and can trigger email notifications."
    >
      <div className="mx-auto grid max-w-6xl gap-6 lg:grid-cols-[1fr_0.8fr]">
        <motion.form
          className="glass-card grid gap-5 p-6 md:p-8"
          initial={{ opacity: 0, x: -28 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true, amount: 0.3 }}
          transition={{ duration: 0.6 }}
          onSubmit={handleSubmit}
        >
          <div className="grid gap-2 rounded-[1.25rem] border border-slate-950/10 bg-white/55 p-2 dark:border-white/10 dark:bg-white/5 sm:grid-cols-2">
            {intakeOptions.map((option) => {
              const Icon = option.icon;
              const isActive = intakeType === option.type;

              return (
                <button
                  key={option.type}
                  type="button"
                  className={`intake-tab ${isActive ? "intake-tab-active" : ""}`}
                  onClick={() => setIntakeType(option.type)}
                >
                  <Icon size={16} />
                  {option.label}
                </button>
              );
            })}
          </div>

          <p className="text-sm leading-6 text-slate-600 dark:text-slate-300">
            {selectedIntro}
          </p>

          <div className="grid gap-4 md:grid-cols-2">
            <label className="field-label">
              Name
              <input
                className="field-input"
                type="text"
                value={form.name}
                onChange={(event) => updateField("name", event.target.value)}
                placeholder="Your name"
                required
              />
            </label>
            <label className="field-label">
              Email
              <input
                className="field-input"
                type="email"
                value={form.email}
                onChange={(event) => updateField("email", event.target.value)}
                placeholder="you@example.com"
                required
              />
            </label>
          </div>

          <div className="grid gap-4 md:grid-cols-2">
            <label className="field-label">
              Phone
              <input
                className="field-input"
                type="tel"
                value={form.phone}
                onChange={(event) => updateField("phone", event.target.value)}
                placeholder="+92 3033 33 6042"
              />
            </label>
            <label className="field-label">
              Company
              <input
                className="field-input"
                type="text"
                value={form.company}
                onChange={(event) => updateField("company", event.target.value)}
                placeholder="Company or brand"
              />
            </label>
          </div>

          {intakeType === "service_request" ? (
            <div className="grid gap-4 md:grid-cols-3">
              <label className="field-label">
                Service
                <select
                  className="field-input"
                  value={form.service}
                  onChange={(event) =>
                    updateField("service", event.target.value)
                  }
                  required
                >
                  {services.map((service) => (
                    <option key={service.title}>{service.title}</option>
                  ))}
                </select>
              </label>
              <label className="field-label">
                Budget
                <input
                  className="field-input"
                  type="text"
                  value={form.budget}
                  onChange={(event) =>
                    updateField("budget", event.target.value)
                  }
                  placeholder="$1k - $5k"
                />
              </label>
              <label className="field-label">
                Timeline
                <input
                  className="field-input"
                  type="text"
                  value={form.timeline}
                  onChange={(event) =>
                    updateField("timeline", event.target.value)
                  }
                  placeholder="2-4 weeks"
                />
              </label>
            </div>
          ) : null}

          {intakeType === "consultation_call" ? (
            <div className="grid gap-4 md:grid-cols-2">
              <label className="field-label">
                Preferred Date & Time
                <input
                  className="field-input"
                  type="datetime-local"
                  value={form.preferredDate}
                  onChange={(event) =>
                    updateField("preferredDate", event.target.value)
                  }
                  required
                />
              </label>
              <label className="field-label">
                Timezone
                <input
                  className="field-input"
                  type="text"
                  value={form.timezone}
                  onChange={(event) =>
                    updateField("timezone", event.target.value)
                  }
                  placeholder="Asia/Karachi"
                  required
                />
              </label>
            </div>
          ) : null}

          {intakeType === "course_enrollment" ? (
            <div className="grid gap-4 md:grid-cols-2">
              <label className="field-label">
                Course
                <select
                  className="field-input"
                  value={form.course}
                  onChange={(event) =>
                    updateField("course", event.target.value)
                  }
                  required
                >
                  {courses.map((course) => (
                    <option key={course.title}>{course.title}</option>
                  ))}
                </select>
              </label>
              <label className="field-label">
                Experience Level
                <select
                  className="field-input"
                  value={form.experienceLevel}
                  onChange={(event) =>
                    updateField("experienceLevel", event.target.value)
                  }
                  required
                >
                  <option>Beginner</option>
                  <option>Intermediate</option>
                  <option>Advanced</option>
                </select>
              </label>
            </div>
          ) : null}

          <label className="field-label">
            Message
            <textarea
              className="field-input min-h-36 resize-none"
              value={form.message}
              onChange={(event) => updateField("message", event.target.value)}
              placeholder="Share the goal, scope, or question."
              required
            />
          </label>

          {feedback ? (
            <p
              className={`rounded-2xl px-4 py-3 text-sm font-semibold ${status === "success" ? "bg-emerald-500/10 text-emerald-600 dark:text-emerald-300" : "bg-rose-500/10 text-rose-600 dark:text-rose-300"}`}
            >
              {feedback}
            </p>
          ) : null}

          <button
            className="primary-button w-full justify-center sm:w-fit"
            type="submit"
            disabled={status === "submitting"}
          >
            {status === "submitting" ? (
              <Loader2 className="animate-spin" size={18} />
            ) : (
              <Send size={18} />
            )}
            {status === "submitting"
              ? "Submitting..."
              : getSubmitLabel(intakeType)}
          </button>
        </motion.form>

        <motion.aside
          className="glass-card flex flex-col justify-between p-6 md:p-8"
          initial={{ opacity: 0, x: 28 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true, amount: 0.3 }}
          transition={{ duration: 0.6 }}
        >
          <div>
            <span className="section-eyebrow">Backend Ready</span>
            <h3 className="mt-4 text-3xl font-semibold text-slate-950 dark:text-white">
              Supabase intake pipeline.
            </h3>
            <p className="mt-4 leading-7 text-slate-600 dark:text-slate-300">
              Submissions are routed through a Supabase Edge Function, stored as
              leads, categorized by request type, and forwarded by email when
              notifications are configured.
            </p>
          </div>

          <div className="mt-8 grid gap-3">
            {contactLinks.map((link) => {
              const Icon = link.icon;

              return (
                <a
                  key={link.label}
                  href={link.href}
                  className="contact-link"
                  target={
                    link.href.startsWith("mailto:") ? undefined : "_blank"
                  }
                  rel="noreferrer"
                >
                  <span className="icon-tile h-11 w-11">
                    <Icon size={18} />
                  </span>
                  <span>{link.label}</span>
                  <ArrowRight className="ml-auto" size={18} />
                </a>
              );
            })}
          </div>
        </motion.aside>
      </div>
    </Section>
  );
}
