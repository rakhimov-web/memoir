import styles from "./home.module.css";
import { Search } from "lucide-react";
import { Link } from "react-router-dom";
import { ArrowRight } from "lucide-react";
import img from "../../assets/images/pinnedImg.png";
import Footer from "../../components/footer/Footer";

const Home = () => {
  return (
    <div className={styles.wrapper}>
      {/* home header */}
      <div className={styles.header}>
        <div className={styles.top}>
          <span className={styles.mark}>From the desk of Rakhimov</span>
          <h1 className={styles.title}>
            Ideas ans insights for <br /> the <span>modern</span> creator.
          </h1>
        </div>

        {/* email input */}
        <div className={styles.topInput}>
          <input type="email" placeholder="Your email" />
          <button>Subscribe</button>
        </div>

        {/* small mark */}
        <p className={styles.text}>No spam, unsubscribe anytime</p>
      </div>

      {/* main content */}
      <div className={styles.mainContent}>
        {/* main content header */}
        <div className={styles.mainTOp}>
          {/* filter */}
          <div className={styles.filter}>
            <ul>
              <li className={styles.active}>
                <span>All</span>
              </li>
              <li>
                <span>Coding</span>
              </li>
              <li>
                <span>Writing</span>
              </li>
              <li>
                <span>Business</span>
              </li>
              <li>
                <span>Mindset</span>
              </li>
            </ul>
          </div>

          {/* search */}
          <div className={styles.search}>
            <Search />
            <input type="search" placeholder="Search..." />
          </div>
        </div>

        {/* cards */}

        <div className={styles.cards}>
          {/* card */}
          <Link to="/">
            <div className={styles.card}>
              <div className={styles.image}>
                <img src={img} alt="image" />
              </div>

              <div className={styles.desc}>
                <h1>The Truth About Sharing My Earnings Online</h1>
                <span className={styles.arrowIcon}>
                  <ArrowRight />
                </span>
              </div>

              <p className={styles.info}>Coding ● 3 min</p>
            </div>
          </Link>

          {/* card */}
          <Link to="/">
            <div className={styles.card}>
              <div className={styles.image}>
                <img src={img} alt="image" />
              </div>

              <div className={styles.desc}>
                <h1>The Truth About Sharing My Earnings Online</h1>
                <span className={styles.arrowIcon}>
                  <ArrowRight />
                </span>
              </div>

              <p className={styles.info}>Coding ● 3 min</p>
            </div>
          </Link>

          {/* card */}
          <Link to="/">
            <div className={styles.card}>
              <div className={styles.image}>
                <img src={img} alt="image" />
              </div>

              <div className={styles.desc}>
                <h1>The Truth About Sharing My Earnings Online</h1>
                <span className={styles.arrowIcon}>
                  <ArrowRight />
                </span>
              </div>

              <p className={styles.info}>Coding ● 3 min</p>
            </div>
          </Link>

          {/* card */}
          <Link to="/">
            <div className={styles.card}>
              <div className={styles.image}>
                <img src={img} alt="image" />
              </div>

              <div className={styles.desc}>
                <h1>The Truth About Sharing My Earnings Online</h1>
                <span className={styles.arrowIcon}>
                  <ArrowRight />
                </span>
              </div>

              <p className={styles.info}>Coding ● 3 min</p>
            </div>
          </Link>

          {/* card */}
          <Link to="/">
            <div className={styles.card}>
              <div className={styles.image}>
                <img src={img} alt="image" />
              </div>

              <div className={styles.desc}>
                <h1>The Truth About Sharing My Earnings Online</h1>
                <span className={styles.arrowIcon}>
                  <ArrowRight />
                </span>
              </div>

              <p className={styles.info}>Coding ● 3 min</p>
            </div>
          </Link>

          {/* card */}
          <Link to="/">
            <div className={styles.card}>
              <div className={styles.image}>
                <img src={img} alt="image" />
              </div>

              <div className={styles.desc}>
                <h1>The Truth About Sharing My Earnings Online</h1>
                <span className={styles.arrowIcon}>
                  <ArrowRight />
                </span>
              </div>

              <p className={styles.info}>Coding ● 3 min</p>
            </div>
          </Link>
        </div>
      </div>

      {/* footer */}
      <Footer />
    </div>
  );
};

export default Home;
