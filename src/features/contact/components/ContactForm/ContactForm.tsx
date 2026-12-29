import { LuSend } from "react-icons/lu";
import { contactSubjects } from "../../data/contact.data";

import CosmicButton from "../../../../components/layout/ui/CosmicButton/CosmicButton";

import styles from "./ContactForm.module.css";

const ContactForm = () => {
  return (
    <article className={styles.card}>
      {/* Form heading */}
      <h3 className={styles.heading}>
        Every journey leads somewhere. Perhaps ours leads to something
        extraordinary.
      </h3>

      {/* Form */}
      <form className={styles.form}>
        {/* Name field */}
        <div className={styles.field}>
          <label htmlFor="contact-name">Your Name</label>
          <input
            id="contact-name"
            name="name"
            type="text"
            placeholder="What should I call you?"
            autoComplete="name"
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
            required
          />
        </div>

        {/* Send button */}
        <CosmicButton
          type="submit"
          className={styles.submitButton}
          showArrow={false}
        >
          <span className={styles.submitLabel}>
            Send Message
            <LuSend size={16} aria-hidden="true" />
          </span>
        </CosmicButton>
      </form>
    </article>
  );
};

export default ContactForm;
