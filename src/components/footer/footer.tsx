import styles from './footer.module.css'

export default function Footer() {
  return (
    <div className={styles.footer}>
      <div className={styles.container}>
        <div className={styles.links}>
          <div className={styles.column}>
            <a href="#">FAQ</a>
            <a href="#">Investor Relations</a>
            <a href="#">Ways to Watch</a>
            <a href="#">Corporate Information</a>
            <a href="#">Netflix Originals</a>
          </div>
          <div className={styles.column}>
            <a href="#">Help Centre</a>
            <a href="#">Jobs</a>
            <a href="#">Terms of Use</a>
            <a href="#">Contact Us</a>
          </div>
          <div className={styles.column}>
            <a href="#">Account</a>
            <a href="#">Redeem Gift Cards</a>
            <a href="#">Privacy</a>
            <a href="#">Speed Test</a>
          </div>
          <div className={styles.column}>
            <a href="#">Media Centre</a>
            <a href="#">Buy Gift Cards</a>
            <a href="#">Cookie Preferences</a>
            <a href="#">Legal Notices</a>
          </div>
        </div>
        <div className={styles.bottom}>
          <p>&copy; 2026 Netflix Clone. All rights reserved.</p>
        </div>
      </div>
    </div>
  )
}