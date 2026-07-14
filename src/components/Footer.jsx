import React from "react";
import Logo from "./Logo.jsx";

const columns = [
  ["Explore", "Home", "Blogs", "Reviews", "Gallery"],
  ["Study Resources", "Workbooks & Notes", "PYQs Book", "CoreBTR Offline", "CoreBTR Bootcamp"],
  ["Plans & Purchases", "Solo Plans", "Group Plans", "Shipping & Delivery", "Cancellation & Refund"],
  ["Support", "Contact Us", "FAQ's", "Device Policy"],
  ["Legal & Updates", "Privacy Policy", "Terms & Conditions", "Fair Usage Policy", "Newsletter"],
];

export default function Footer() {
  return (
    <footer className="footer" id="footer">
      <div className="footer-brand">
        <div className="footer-logo"><Logo /></div>
        <div className="socials">
          <a href="https://www.instagram.com/" target="_blank" rel="noreferrer">◎</a>
          <a href="https://www.youtube.com/" target="_blank" rel="noreferrer">▶</a>
        </div>
      </div>

      {columns.map(([heading, ...links]) => (
        <div className="footer-column" key={heading}>
          <h3>{heading}</h3>
          {links.map((link) => <button key={link} onClick={() => alert(`${link} page would open here.`)}>{link}</button>)}
        </div>
      ))}

      <p className="copyright">
        © 2026 CoreBTR, All rights reserved. | Designed &amp; Managed By: Believers Destination Pvt Ltd
      </p>
    </footer>
  );
}
