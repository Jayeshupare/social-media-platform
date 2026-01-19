import "./footer.css";

function Footer() {
  return (
    <footer className="footer">
      <div className="footer-container">

        {/* Logo / About */}
        <div className="footer-section">
          <h3 className="footer-logo">Social Gram</h3>
          <p className="footer-desc">
            Social Gram is a modern social networking platform to connect,
            share posts, and communicate with friends securely.
          </p>
        </div>

        {/* Quick Links */}
        <div className="footer-section">
          <h4>Quick Links</h4>
          <ul className="footer-links">
            <li>About Us</li>
            <li>Privacy Policy</li>
            <li>Terms of Service</li>
            <li>Contact Us</li>
          </ul>
        </div>

        {/* Social / Contact */}
        <div className="footer-section">
          <h4>Connect</h4>
          <div className="footer-social">
            <i className="fab fa-facebook"></i>
            <i className="fab fa-instagram"></i>
            <i className="fab fa-twitter"></i>
            <i className="fab fa-linkedin"></i>
          </div>
          <p className="footer-contact">Email: support@socialgram.com</p>
          <p className="footer-contact">Phone: +91 98765 43210</p>
        </div>

      </div>

      <div className="footer-bottom">
        © {new Date().getFullYear()} Social Gram. All rights reserved.
      </div>
    </footer>
  );
}

export default Footer;
