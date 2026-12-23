import { Link } from "react-router-dom";

export default function Design() {
  return (
    <>
      <br/>
      <br/>
      <br/>
      <br/>
      <div className="about-section container">
        <div className="row">
          <div className="col-lg-6">
            <div className="about-section-content">
              <h1 className="mb-4">Graphic Design</h1>
              <p className="mb-5">
                Tired of AI-slop? Here you will find design crafted only by human intelligence. This is design learned from books, lectures, and experience. 
              </p>
              <Link to="/design#design-portfolio" className="btn-branding">Samples</Link>
            </div>
          </div>
          <div className="col-lg-6">
            <img src="/images/savannah-grace-creative-logo-orange.svg" alt="Savannah Grace Creative Logo" className="img-fluid rounded padded-image"/>
          </div>
          <br/>
          <div id="design-portfolio">
            <h3>
                Portfolio
              </h3>
          </div>
        </div>
      </div>
  <br/>

<div className="container">
  <div className="row">
    <div className="col-sm-4 mb-4">
      <Link to="/design/clover-cat-cafe" aria-label="Read the Clover Cat Cafe case study"><img src="/images/Portfolio Headers/CloverCatCafe Portfolio.jpg" className="img-fluid p-2 shadow rounded" alt="Clover Cat Cafe design"/></Link>
    </div>
    <div className="col-sm-4 mb-4">
  <Link to="/design/cooper-river-design">
    <img
      src="/images/Portfolio Headers/CRBRPortfolio.png"
      className="img-fluid p-2 shadow rounded"
      alt="Cooper River Bridge Run design portfolio"
    />
  </Link>
</div>
<div className="col-sm-4 mb-4">
  <Link to="/About">
    <img
      src="/images/Portfolio Headers/SGCreative.png"
      className="img-fluid p-2 shadow rounded"
      alt="First Logo for Savannah Grace Creative"
    />
  </Link>
</div>
  </div>
      </div>
    </>
  );
}
