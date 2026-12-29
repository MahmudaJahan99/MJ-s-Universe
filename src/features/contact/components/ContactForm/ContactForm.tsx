import { contactSubjects } from "../../data/contact.data";
import styles from "./ContactForm.module.css";

const ContactForm = () => {
  return (
    <article className={styles.card}>
      <h3 className={styles.heading}>
        Every journey leads somewhere. Perhaps ours leads to something
        extraordinary.
      </h3>

      <form className={styles.form}>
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

        <div className={styles.field}>
          <label htmlFor="contact-message">Your Message</label>
          <textarea
            id="contact-message"
            name="message"
            placeholder="Tell me what's on your mind..."
            rows={5}
            required
          />
        </div>

        <button type="submit" className={styles.submitButton}>
          SEND MESSAGE
        </button>
      </form>
    </article>
  );
};

export default ContactForm;
