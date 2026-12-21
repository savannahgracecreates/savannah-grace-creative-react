import { Link } from "react-router-dom";

export default function WorkInquiry() {
  return (
    <div className="contact-box justify-content-between mb-5 d-none d-md-flex">
      <div>
        <h4>Work Inquiry</h4>
        <p className="text-muted">Let's work together!</p>
      </div>
      <div>
        <Link to="/contact" className="btn-branding mt-3">Get in touch!</Link>
      </div>
    </div>
  );
}
