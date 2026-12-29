import { featuredQuote } from "../../data/quote.data";
import styles from "./QuoteSection.module.css";

const QuoteSection = () => {
  return (
    <section className={styles.quoteSection} aria-label="A final thought">
      <div className={styles.container}>
        <figure className={styles.quote}>
          <blockquote className={styles.quoteText}>
            <p>{featuredQuote.firstLine}</p>
            <p className={styles.highlight}>{featuredQuote.secondLine}</p>
          </blockquote>
        </figure>
      </div>
    </section>
  );
};

export default QuoteSection;
