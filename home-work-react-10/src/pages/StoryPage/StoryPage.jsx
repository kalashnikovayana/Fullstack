import { Button } from '../../components/Button/Button.jsx'
import styles from './StoryPage.module.scss'

export const StoryPage = () => {
  return (
    <>
      <section className="container">
        <h1 className="page-title">Our Story</h1>

        <div className={styles.columns}>
          <p className="text">
            Our story begins in 2010 with a simple idea from our founder that
            the most comfortable place to work is anywhere, because ideas are
            not limited by space and time, and the most comfortable place is in
            a café where their favorite coffee is available.
          </p>
          <p className="text">
            All the best local coffee bean varieties from throughout Indonesia
            are available with us. Directly from selected farmers, high-quality
            beans are processed and roasted to perfection by ourselves, then
            passed on to our skilled baristas.
          </p>
        </div>

        <div className={styles.gallery}>
          <div className="image-placeholder"></div>
          <div className="image-placeholder"></div>
          <div className="image-placeholder"></div>
        </div>
      </section>

      <section className={styles.together}>
        <div className={`container ${styles.togetherInner}`}>
          <div>
            <h2 className="section-title">We Grow Together With Our Customer</h2>
            <p className="text">
              We believe that we are big not because of us but because of them.
              They are the ones who motivate us to continue to innovate.
            </p>
            <Button to="/community" text="Explore Our Events" isBrown />
          </div>

          <div className={`${styles.togetherImage} image-placeholder`}></div>
        </div>
      </section>
    </>
  )
}
