import styles from "./Sidebar.module.css";
import { Link, NavLink } from "react-router-dom";
import profilePic from "../assets/icons/profile.png";
import { House, CircleUser, ScrollText, ArrowRight, Pin } from "lucide-react";
import { FaTelegramPlane } from "react-icons/fa";
import { FaXTwitter } from "react-icons/fa6";
import { MdOutlineEmail } from "react-icons/md";
import img from "../assets/images/pinnedImg.png";

const Sidebar = () => {
  const activeClass = ({ isActive }) =>
    isActive ? `${styles.activeLink}` : "";

  return (
    <div className={styles.wrapper}>
      <div className={styles.topInfo}>
        <div className={styles.profile}>
          <div className={styles.profilePic}>
            <img src={profilePic} alt="profile picture" />
          </div>
          <div className={styles.profileInfo}>
            <h1>Rakhimov Dev.</h1>
            <p>Writer & Web Developer</p>
          </div>
        </div>

        <div className={styles.links}>
          <ul>
            <li className={styles.navItem}>
              <NavLink to="/" className={activeClass}>
                <House /> <span>Home</span>
              </NavLink>
            </li>
            <li className={styles.navItem}>
              <NavLink to="/about" className={activeClass}>
                <CircleUser /> <span>About</span>
              </NavLink>
            </li>
            <li className={styles.navItem}>
              <NavLink to="/insights" className={activeClass}>
                <div className={styles.linkRow}>
                  <ScrollText />
                  <span>Letters</span>
                </div>
                <span className={styles.badge}>6</span>
              </NavLink>
            </li>
          </ul>

          <h1 className={styles.socialTitle}>Find Me</h1>

          <ul className={styles.socials}>
            <li>
              <Link to="/" className={styles.letterBtn}>
                <div className={styles.linkRow}>
                  <FaTelegramPlane />
                  <span>Telegram</span>
                </div>
                <span className={styles.arrowIcon}>
                  <ArrowRight />
                </span>
              </Link>
            </li>
            <li>
              <Link to="/" className={styles.letterBtn}>
                <div className={styles.linkRow}>
                  <FaXTwitter />
                  <span>Twitter</span>
                </div>
                <span className={styles.arrowIcon}>
                  <ArrowRight />
                </span>
              </Link>
            </li>
            <li>
              <Link to="/" className={styles.letterBtn}>
                <div className={styles.linkRow}>
                  <MdOutlineEmail />
                  <span>Email</span>
                </div>
                <span className={styles.arrowIcon}>
                  <ArrowRight />
                </span>
              </Link>
            </li>
          </ul>
        </div>
      </div>

      <div className={styles.pinned}>
        <h3>
          <Pin /> <span>Pinned</span>
        </h3>
        <div className={styles.image}>
          <img src={img} alt="pinned blog image" />
        </div>
        <div className={styles.desc}>
          <h1>The Only Writing Tools I Actually Use</h1>
          <span className={styles.arrowIcon}>
            <ArrowRight />
          </span>
        </div>
      </div>
    </div>
  );
};

export default Sidebar;
