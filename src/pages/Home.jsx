import { Link } from "react-router-dom";

export default function Home() {
  return (
    <>
      <div className="hero">
        <br/>
        <br/>
        <br/>
        <br/>

        <h1>Savannah Grace Creative</h1>
        <h2 className="mb-5">Running towards a new future: creating a life I'm proud of.</h2>
        </div>
        <div>
            <p className="content">
              I spent this last several years building and creating a life I'm proud of. That's what started 
                Savannah Grace Creative. This is my portfolio of all my creative work: whether it be art, content, or web development. It would make my day for you to 
                browse through the content of these pages and see all I've been working on. And maybe, 
                if you're in need of a creative solution, then reach out - I just might be the right person for you!
            </p>
        </div>
      
   
    <br/>
    <div className="container" id="projects-guide">
        <div className="row">
          <div className="col-sm-6">
              <div className="d-none d-lg-block">
            <img src="/images/Portfolio Headers/CloverCatCafe Portfolio.jpg" className="img-fluid rounded" alt="Savannah Grace coding on laptop" title="Savannah Grace coding on laptop"/>
          </div>
      </div>
          <div className="col-sm-6">
            <h2 className="mb-3">Graphic Design</h2>
            <p className="desc-paragraphs">
              Design can make or break the success of a business, project, or event. With experience in all things design, we build beautiful solutions that yield positive results.
            </p>
            <div className="mt-5">
              <Link to="/design" className="btn-branding" title="SGC Graphic Design">Design Portfolio</Link>
            </div>
          </div>
        </div>
        <div className="row mt-5">
          <div className="col-sm-6">
            <h2 className="mb-3">Development</h2>
            <p className="desc-paragraphs">
              We are always up to the challenge to create beautiful and functional websites and applications. Check out some of our previous projects!
            </p>
            <div className="mt-5">
              <Link to="/development" className="btn-branding" title="development">Development Portfolio</Link>
            </div>
          </div>
          <div className="col-sm-6">
              <div className="d-none d-lg-block">
                  <img src="/images/savcoding.jpeg" className="img-fluid rounded" title="Screen View of the World Clock App" alt="Screen View of the World Clock App"/>
                </div>
          </div>
        </div>
        <div className="row mt-5">
          <div className="col-sm-6">
              <div className="d-none d-lg-block">
                  <img src="/images/artfolder/IMG_7260.jpg" className="img-fluid rounded" title="Weather App Savannah Grace Creative" alt="Weather App Savannah Grace Creative"/>
                </div>
          </div>
          <div className="col-sm-6">
            <h2 className="mb-3">Fine Art</h2>
            <p className="desc-paragraphs">
                I am open to inquiries about miscellaneous artistic services I may be able to provide for you. Browse my past commissions, my paintings, my writings, and photography. 
                I've also completed many projects with Epoxy Resin, Vinyl, Fabric, and more.
            </p>
            <div className="mt-5">
              <Link to="/art" className="btn-branding" title="Savannah Grace Weather App">Art Portfolio</Link>
            </div>
          </div>
        </div>
      </div>
    </>
  );
}
