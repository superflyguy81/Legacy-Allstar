import { Link } from 'react-router-dom'
import Icon from './Icon'
import { CONTACT_EMAIL, FACEBOOK_URL, INSTAGRAM_URL, YOUTUBE_URL, TIKTOK_URL } from '../data/content'

function Footer() {
  const year = new Date().getFullYear()

  return (
    <footer className="site-footer">
      <div className="site-footer-inner">
        <div className="footer-brand">
          <span className="footer-title">Legacy All-Stars</span>
          <p className="footer-motto">Building Leaders. Creating Legacy.</p>
        </div>

        <div className="footer-columns">
          <nav className="footer-nav">
            <span className="footer-heading">Organization</span>
            <Link to="/about">About</Link>
            <Link to="/programs">The Legacy Experience</Link>
            <Link to="/donate">Donate</Link>
            <Link to="/contact">Contact</Link>
          </nav>
          <nav className="footer-nav">
            <span className="footer-heading">For Families</span>
            <Link to="/families/enroll">Register a Student</Link>
            <Link to="/families/parent-information">Parent Information</Link>
            <Link to="/families/faqs">FAQs</Link>
            <Link to="/families/youth-safety">Youth Safety</Link>
          </nav>
          <nav className="footer-nav">
            <span className="footer-heading">Get Involved</span>
            <Link to="/get-involved/mentor">Become a Mentor</Link>
            <Link to="/get-involved/volunteer">Volunteer</Link>
            <Link to="/get-involved/partner">Partner With Us</Link>
          </nav>
        </div>

        <div className="footer-contact">
          Email: &nbsp; <a href={`mailto:${CONTACT_EMAIL}`}>{CONTACT_EMAIL}</a>
          <div className="social-links">
            <a
              href={FACEBOOK_URL}
              target="_blank"
              rel="noopener noreferrer"
              aria-label="Legacy All-Stars on Facebook"
              className="social-link"
            >
              <Icon name="facebook" className="social-icon" />
            </a>
            <a
              href={INSTAGRAM_URL}
              target="_blank"
              rel="noopener noreferrer"
              aria-label="Legacy All-Stars on Instagram"
              className="social-link"
            >
              <Icon name="instagram" className="social-icon" />
            </a>
            <a
              href={YOUTUBE_URL}
              target="_blank"
              rel="noopener noreferrer"
              aria-label="Legacy All-Stars on YouTube"
              className="social-link"
            >
              <Icon name="youtube" className="social-icon" />
            </a>
            <a
              href={TIKTOK_URL}
              target="_blank"
              rel="noopener noreferrer"
              aria-label="Legacy All-Stars on TikTok"
              className="social-link"
            >
              <Icon name="tiktok" className="social-icon" />
            </a>
          </div>
        </div>
      </div>
      <div className="footer-bottom">
        &copy; {year} Legacy All-Stars. A nonprofit youth development organization.
      </div>
    </footer>
  )
}

export default Footer
