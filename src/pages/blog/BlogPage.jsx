import styles from "./blogPage.module.css";
import { ChevronLeft } from "lucide-react";
import { ChevronRight } from "lucide-react";

const BlogPage = () => {
  return (
    <div className={styles.wrapper}>
      {/* top */}
      <div className={styles.top}>
        <button>Back</button>
        <span>Business • 2 min read</span>
        <div className={styles.arrows}>
          <button className={styles.btn}>
            <ChevronLeft />
          </button>
          <button className={styles.btn}>
            <ChevronRight />
          </button>
        </div>
      </div>
    </div>
  );
};

export default BlogPage;
