import styles from "./footer.module.css";
import { Link } from "react-router-dom";

const Footer = () => {
  return (
    <footer>
      <h1 className={styles.title}>Rakhimov</h1>
      <div className={styles.links}>
        <ul>
          <li>
            <Link to="/">Home</Link>
          </li>
          <li>
            <Link to="/about">About</Link>
          </li>
          <li>
            <Link to="/insights">Letters</Link>
          </li>
          <li>
            <Link to="/404">404</Link>
          </li>
        </ul>

        <p className={styles.copyright}>
          &copy; {new Date().getFullYear()} Memoir. Created by Rakhimov Dev.
        </p>
      </div>
    </footer>
  );
};

export default Footer;
