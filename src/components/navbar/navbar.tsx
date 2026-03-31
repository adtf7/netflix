import { useState } from 'react'
import { useAuth } from '../../context/AuthContext'
import styles from './navbar.module.css'

export default function Navbar({ onWatchlistClick }: { onWatchlistClick?: () => void }) {
  const { user, logout } = useAuth()
  const [showMenu, setShowMenu] = useState(false)

  return (
    <div className={styles.navbar}>
      <img className={styles.logo} src="https://upload.wikimedia.org/wikipedia/commons/0/08/Netflix_2015_logo.svg" alt="Netflix" />

      <div className={styles.navLinks}>
        <span className={styles.navLink} onClick={onWatchlistClick}>My List</span>
      </div>

      <div className={styles.right} onMouseEnter={() => setShowMenu(true)} onMouseLeave={() => setShowMenu(false)}>
        <img className={styles.avatar} src="https://upload.wikimedia.org/wikipedia/commons/0/0b/Netflix-avatar.png" alt="Profile" />
        <span className={styles.caret}>▾</span>

        {showMenu && (
          <div className={styles.dropdown}>
            <div className={styles.dropdownItem}>
              <img src="https://upload.wikimedia.org/wikipedia/commons/0/0b/Netflix-avatar.png" alt="" className={styles.dropAvatar} />
              <span>{user?.email}</span>
            </div>
            <div className={styles.divider} />
            <div className={styles.dropdownItem} onClick={logout}>
              <span>Sign out of Netflix</span>
            </div>
          </div>
        )}
      </div>
    </div>
  )
}
