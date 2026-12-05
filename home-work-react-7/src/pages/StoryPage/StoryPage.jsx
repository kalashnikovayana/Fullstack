import { Link } from 'react-router'
import './StoryPage.css'

export const StoryPage = () => {
  return (
    <>
      <section className="container">
        <h1 className="page-title">Our Story</h1>

        <div className="story__columns">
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

        <div className="story__gallery">
          <div className="image-placeholder"></div>
          <div className="image-placeholder"></div>
          <div className="image-placeholder"></div>
        </div>
      </section>

      <section className="story__together">
        <div className="container story__together-inner">
          <div>
            <h2 className="section-title">We Grow Together With Our Customer</h2>
            <p className="text">
              We believe that we are big not because of us but because of them.
              They are the ones who motivate us to continue to innovate.
            </p>
            <Link to="/community" className="button button--brown">
              Explore Our Events
            </Link>
          </div>

          <div className="story__together-image image-placeholder"></div>
        </div>
      </section>
    </>
  )
}
