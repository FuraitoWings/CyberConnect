import { useAuth } from "../../auth/AuthProvider";
import { Link } from "react-router-dom";
import image from "../../assets/logo.png";
import styles from "./Nav.module.css";

export function Nav({ children }: { children: React.ReactNode }) {
  const { logout, userProfile } = useAuth();
  console.log("User Profile:", userProfile);
  return (
    <div className={styles.navContainer}>
      <div className={styles.header}>
        <img src={image} alt="CyberConnect Logo" className={styles.logo} />
        <div className={styles.userInfo}>
          <p>{userProfile?.firstName} {userProfile?.lastName}</p>
          <button onClick={logout} className={styles.logoutButton}>
            Logout
          </button>
        </div>
      </div>
      <div className={styles.navContent}>
        <nav className={styles.navLinks}>
          <ul>
            <li><Link to="/">Home</Link></li>
            <li><Link to="/asset">Assets</Link></li>
            <li><Link to="/vulnerabilities">Vulnerabilities</Link></li>
            <li><Link to="/reports">Reports</Link></li>
            <li><Link to="/osint">OSINT</Link></li>
            <li><Link to="/integrations">Integrations</Link></li>
            <li><Link to="/profile">Profile</Link></li>
          </ul>
        </nav>
        <div className={styles.content}>
          {children}
        </div>

      </div>
    </div>
  )
}