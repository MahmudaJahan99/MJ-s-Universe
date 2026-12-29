import { useState, type FormEvent } from "react";
import { LuSend } from "react-icons/lu";

import { contactSubjects } from "../../data/contact.data";

import CosmicButton from "../../../../components/layout/ui/CosmicButton/CosmicButton";

import styles from "./ContactForm.module.css";

type SubmissionStatus = "idle" | "submitting" | "success" | "error";

type ContactFormData = {
  name: string;
  email: string;
  subject: string;
  message: string;
};

const ContactForm = () => {
  const [status, setStatus] = useState<SubmissionStatus>("idle");

  const handleSubmit = async (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();

    const form = event.currentTarget;

    if (!form.reportValidity()) return;

    const formData = new FormData(form);

    const data: ContactFormData = {
      name: String(formData.get("name") ?? ""),
      email: String(formData.get("email") ?? ""),
      subject: String(formData.get("subject") ?? ""),
      message: String(formData.get("message") ?? ""),
    };

    const endpoint = import.meta.env.VITE_FORMSPREE_ENDPOINT;

    if (!endpoint) {
      setStatus("error");
      return;
    }

    setStatus("submitting");

    try {
      const response = await fetch(endpoint, {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          Accept: "application/json",
        },
        body: JSON.stringify(data),
      });

      const result = await response.json();

      console.log("Formspree response:", response.status, result);

      if (!response.ok) {
        throw new Error(
          result?.errors
            ?.map((error: { message: string }) => error.message)
            .join(", ") || "Message submission failed.",
        );
      }

      form.reset();
      setStatus("success");
    } catch (error) {
      console.error("Contact form error:", error);
      setStatus("error");
    }
  };

  return (
    <article className={styles.card}>
      {/* Form heading */}
      <h3 className={styles.heading}>
        Every journey leads somewhere. Perhaps ours leads to something
        extraordinary.
      </h3>

      {/* Form */}
      <form className={styles.form} onSubmit={handleSubmit}>
        {/* Name field */}
        <div className={styles.field}>
          <label htmlFor="contact-name">Your Name</label>
          <input
            id="contact-name"
            name="name"
            type="text"
            placeholder="What should I call you?"
            autoComplete="name"
            maxLength={100}
            required
          />
        </div>

        {/* Email field */}
        <div className={styles.field}>
          <label htmlFor="contact-email">Email Address</label>
          <input
            id="contact-email"
            name="email"
            type="email"
            placeholder="Where can I reach you?"
            autoComplete="email"
            maxLength={254}
            required
          />
        </div>

        {/* Subject field */}
        <div className={styles.field}>
          <label htmlFor="contact-subject">Subject</label>
          <select id="contact-subject" name="subject" defaultValue="" required>
            <option value="" disabled>
              What would you like to discuss?
            </option>

            {contactSubjects.map((subject) => (
              <option key={subject} value={subject}>
                {subject}
              </option>
            ))}
          </select>
        </div>

        {/* Message field */}
        <div className={styles.field}>
          <label htmlFor="contact-message">Your Message</label>
          <textarea
            id="contact-message"
            name="message"
            placeholder="Tell me about your ideas, project, or just say hi!"
            rows={5}
            maxLength={5000}
            required
          />
        </div>

        {/* Send button */}
        <CosmicButton
          type="submit"
          className={styles.submitButton}
          showArrow={false}
          disabled={status === "submitting"}
        >
          <span className={styles.submitLabel}>
            {status === "submitting" ? "SENDING..." : "SEND MESSAGE"}
            <LuSend size={16} aria-hidden="true" />
          </span>
        </CosmicButton>

        {/* feedback */}
        <p
          className={styles.feedback}
          role="status"
          aria-live="polite"
          data-status={status}
        >
          {status === "success" &&
            "Your message has been sent. Thank you for reaching out!"}

          {status === "error" &&
            "Something went wrong. Please try again in a moment."}
        </p>
      </form>
    </article>
  );
};

export default ContactForm;
