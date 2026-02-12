import React from 'react';
import './Footer.css';

function Footer() {
    return (
        <footer className="site-footer">
            <div className="footer-content">
                <div className="footer-links">
                    <span className="footer-link">FAQ</span>
                    <span className="footer-link">Help Center</span>
                    <span className="footer-link">Account</span>
                    <span className="footer-link">Media Center</span>
                    <span className="footer-link">Investor Relations</span>
                    <span className="footer-link">Jobs</span>
                    <span className="footer-link">Ways to Watch</span>
                    <span className="footer-link">Terms of Use</span>
                    <span className="footer-link">Privacy</span>
                    <span className="footer-link">Cookie Preferences</span>
                    <span className="footer-link">Corporate Information</span>
                    <span className="footer-link">Contact Us</span>
                </div>

                <div className="service-code">
                    <button>Service Code</button>
                </div>

                <div className="copyright">
                    &copy; 2024 MOVIEDB, Inc.
                </div>
            </div>
        </footer>
    );
}

export default Footer;
