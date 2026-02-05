import { useState } from "react";
import { Menu, X, Mail } from "lucide-react";
import styles from "./hamburger-menu.module.css";

export function HamburgerMenu() {
  const [isOpen, setIsOpen] = useState(false);

  const toggleMenu = () => {
    setIsOpen(!isOpen);
  };

  const openGmail = (email: string) => {
    const subject = 'General Inquiry';
    const body = "Hi, I'd like to discuss OpenClaw AI agent setup services.";
    const gmailUrl = `https://mail.google.com/mail/?view=cm&fs=1&to=${email}&su=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`;
    window.open(gmailUrl, '_blank');
  };

  return (
    <>
      <button className={styles.menuButton} onClick={toggleMenu} aria-label="Toggle menu">
        {isOpen ? <X className={styles.menuIcon} /> : <Menu className={styles.menuIcon} />}
      </button>

      <div className={`${styles.menuOverlay} ${isOpen ? styles.open : ""}`} onClick={toggleMenu} />

      <div className={`${styles.menuPanel} ${isOpen ? styles.open : ""}`}>
        <div className={styles.menuContent}>
          <h3 className={styles.menuTitle}>Contact</h3>
          <div className={styles.emailList}>
            <button
              onClick={() => openGmail('gauravforbuissness@gmail.com')}
              className={styles.emailItem}
            >
              <Mail className={styles.emailIcon} />
              <span>gauravforbuissness@gmail.com</span>
            </button>
            <button
              onClick={() => openGmail('mavrick7193@gmail.com')}
              className={styles.emailItem}
            >
              <Mail className={styles.emailIcon} />
              <span>mavrick7193@gmail.com</span>
            </button>
          </div>
        </div>
      </div>
    </>
  );
}
