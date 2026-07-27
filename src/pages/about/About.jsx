import styles from "./about.module.css";
import Signature from "../../components/signature/Signature";
import img from "../../assets/images/pinnedImg.png";
import Footer from "../../components/footer/Footer";

const About = () => {
  return (
    <div className={styles.wrapper}>
      {/* about */}

      {/* about info */}
      <div className={styles.about}>
        {/* about me */}
        <div className={styles.info}>
          <span className={styles.mark}>Who's writing</span>
          <h1 className={styles.title}>Hey, I'm Rakhimov.</h1>

          <p>
            I'm a writer and digital creator sharing what I learn about building
            an independent career online. Most of what I publish comes from
            testing ideas, making mistakes, and finding what works-one project
            at a time.
          </p>

          <p>
            I started out writing as a side project, but after a few small wins
            (and a lot of failures), I turned it into my main thing. Now I focus
            on helping other creators do the same, without the hype or
            sugarcoating.
          </p>

          <Signature className={styles.signature} />
        </div>
        {/* about image */}
        <div className={styles.image}>
          <img src={img} alt="image" />
        </div>
      </div>

      {/* quick-facts */}
      <div className={styles.facts}>
        <h1 className={styles.subtitle}>Quick-fire facts</h1>

        {/* lists */}
        <div className={styles.cover}>
          {/* list */}
          <div className={styles.list}>
            <h2>Based in</h2>
            <h2>Uzbekistan</h2>
          </div>

          <hr className={styles.line} />

          {/* list */}
          <div className={styles.list}>
            <h2>Current project</h2>
            <h2>Building a course for writers</h2>
          </div>

          <hr className={styles.line} />

          {/* list */}
          <div className={styles.list}>
            <h2>First win</h2>
            <h2>100 email subscribers in 30 days</h2>
          </div>

          <hr className={styles.line} />

          {/* list */}
          <div className={styles.list}>
            <h2>Tools I can't quit</h2>
            <h2>Notion</h2>
          </div>

          <hr className={styles.line} />

          {/* list */}
          <div className={styles.list}>
            <h2>Writing vibe</h2>
            <h2>Coffee with a friend</h2>
          </div>

          <hr className={styles.line} />

          {/* list */}
          <div className={styles.list}>
            <h2>Coffee order</h2>
            <h2>Mocha</h2>
          </div>
        </div>
      </div>

      {/* footer */}
      <Footer />
    </div>
  );
};

export default About;
