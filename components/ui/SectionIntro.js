import { Reveal } from './Reveal';
import styles from './SectionIntro.module.css';

export default function SectionIntro({ eyebrow, title, copy, align = 'left', dark = false }) {
  return (
    <Reveal className={`${styles.root} ${align === 'center' ? styles.center : ''} section-intro section-intro--${align} ${dark ? 'section-intro--dark' : ''}`}>
      <span className="eyebrow">{eyebrow}</span>
      <h2>{title}</h2>
      {copy ? <p>{copy}</p> : null}
    </Reveal>
  );
}
