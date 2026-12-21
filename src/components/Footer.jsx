import WorkInquiry from "./WorkInquiry";

export default function Footer({ showWorkInquiry = true }) {
  return (
    <footer className="container">
      {showWorkInquiry && <WorkInquiry />}
      <div className="d-flex justify-content-center mb-5">
        <p className="text-muted footer-sm">
          This website was coded from scratch like grandma's biscuits by Savannah Grace. It is open-sourced on{" "}
          <a href="https://github.com/savannahgracecreates" target="_blank" rel="noopener noreferrer">Github</a> and hosted on Netlify.
        </p>
      </div>
      <div className="social-links d-flex justify-content-center">
        <a href="https://github.com/savannahgracecreates" target="_blank" rel="noopener noreferrer" aria-label="GitHub">
          <i className="fab fa-github" aria-hidden="true"></i>
        </a>
        <a href="https://www.instagram.com/savannahgcreates/" target="_blank" rel="noopener noreferrer" aria-label="Instagram">
          <i className="fab fa-instagram" aria-hidden="true"></i>
        </a>
        <a href="https://www.linkedin.com/in/savannahgyoung/" target="_blank" rel="noopener noreferrer" aria-label="LinkedIn">
          <i className="fa-brands fa-linkedin" aria-hidden="true"></i>
        </a>
      </div>
    </footer>
  );
}
