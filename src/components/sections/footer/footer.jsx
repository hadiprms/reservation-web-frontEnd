import { Link } from "react-router-dom";
import Button from "../../../generics/button";
import "../../../styles/footer.css"
import Input from "../../../generics/input";

const Footer = () => {
    return (
<footer className="footer">
  <div className="footer-top">
    <div className="footer-logo">
      <h2>YourTravelSite</h2>
      <p>Your Journey Starts Here</p>
    </div>

    <div className="footer-links">
      <h4>Quick Links</h4>
      <ul>
        <li>Home</li>
        <li>Hotels</li>
        <li>Tours</li>
        <li>About Us</li>
        <li>Contact</li>
      </ul>
    </div>

    <div className="footer-support">
      <h4>Support</h4>
      <ul>
        <li>FAQ</li>
        <li>Help Center</li>
        <li>Terms & Conditions</li>
        <li>Privacy Policy</li>
      </ul>
    </div>

    <div className="footer-newsletter">
      <h4>Subscribe</h4>
      <p>Get the latest travel deals straight to your inbox</p>
        <div className="newsletterIns">
            <Input
                type="email"
                placeholder="Email"
                required
                />
            <Button 
                text="Subscribe"
                style={{ display: "flex", margin: "auto", justifyContent: "center", alignItems: "center"}}
            />
        </div>
    </div>
  </div>

  <div className="footer-bottom">
    <p>© 2025 YourTravelSite. All rights reserved.</p>
  </div>
</footer>

    );
};

export default Footer;