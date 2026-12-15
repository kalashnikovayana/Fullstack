import { Button } from '../../components/Button/Button.jsx'
import styles from './EventsPage.module.scss'

const upcomingEvents = [
  { id: 1, title: 'Latte Art Workshop', date: '20 Feb 2023' },
  { id: 2, title: 'Exhibition Coffee Hardware', date: '20 Mar 2023' },
  { id: 3, title: 'Factory Visit', date: '20 Apr 2023' },
]

const closedEvents = [
  { id: 4, title: 'Bezzera Latte Art Competition', date: '20 Feb 2023' },
  { id: 5, title: 'Sensory and Cupping Class', date: '20 Mar 2023' },
  { id: 6, title: 'Public Cupping', date: '20 Feb 2023' },
  { id: 7, title: 'Competitions and Showcases', date: '20 Mar 2023' },
  { id: 8, title: 'Art and Coffee Festival', date: '20 Mar 2023' },
]

export const EventsPage = () => {
  return (
    <section className="container">
      <div className={styles.intro}>
        <h1 className="page-title">Our Upcoming Events</h1>
        <div className={styles.introText}>
          <p className="text">
            We believe that we are big not because of us but because of them.
            They are the ones who motivate us to continue to innovate to provide
            a quality coffee taste and comfortable space.
          </p>
          <Button to="/join" text="Join the club" isBrown />
        </div>
      </div>

      <div className={styles.list}>
        {upcomingEvents.map((event) => {
          return (
            <div key={event.id}>
              <div className={`${styles.image} image-placeholder`}></div>
              <p className={styles.title}>{event.title}</p>
              <p className="meta">{event.date}</p>
            </div>
          )
        })}
      </div>

      <h2 className={`section-title ${styles.closedTitle}`}>Events Closed</h2>

      <div className={styles.list}>
        {closedEvents.map((event) => {
          return (
            <div key={event.id} className={styles.closed}>
              <div className={`${styles.image} image-placeholder`}></div>
              <p className={styles.title}>{event.title}</p>
              <p className="meta">{event.date}</p>
            </div>
          )
        })}
      </div>
    </section>
  )
}
