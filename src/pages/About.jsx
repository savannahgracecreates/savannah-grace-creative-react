import { Link } from "react-router-dom";

export default function About() {
  return (
    <>
      <div className="about-section container">
            <div className="row">
              <div className="col-lg-6">
                <div className="about-section-content">
                  <h1 className="mb-4">Get to know me</h1>
                  <h3 className="mb-4">Why I'm Here...</h3>
                  <p className="mb-5">
                    Savannah Grace Creative started as a way for me to put all my creative talents together into a portfolio. In a world of niche industries, I love the flexibility to practice 'art' in its many forms.
                  </p>
                  <Link to="/#projects-guide" className="btn-branding">See my projects</Link>
                </div>
              </div>
              <div className="col-lg-6">
                <img src="/images/savannah.jpeg" alt="Image of Savannah Grace" className="img-fluid rounded padded-image about-image"/>
              </div>
              <br/>
              <div>
                <h3>
                    Coastal Sunshine and Iced Espresso
                  </h3>
                  <p>
                    What do we have in common? A South Carolina native and Charleston resident, I live for days when I can soak in rays of sunshine beside a blue-green coastline, with an iced coffee in my hand. Maybe it's basic, but can you fault a gal for that? Additionally, I'm a huge animal lover and spend my evenings playing with or walking my sweet pup. 
            I wanted my brand to reflect my lifestyle. That's why you'll see vibrant and fun colors throughout my website and business.
                  </p>
              </div>
            </div>
          </div>
      <br/>
    
    <div className="container">
      <div className="row">
        <div className="col-sm-4 mb-4">
          <img src="/images/IMG_7172.jpg" className="img-fluid p-2 shadow rounded" alt="Savannah Grace Creative Logos"/>
        </div>
        <div className="col-sm-4 mb-4">
          <img src="/images/IMG_7198.jpg" className="img-fluid p-2 shadow rounded" alt="Savannah Grace Creative logo"/>
        </div>
        <div className="col-sm-4 mb-4">
          <img src="/images/IMG_7212.jpg" className="img-fluid p-2 shadow rounded" alt="Savannah Grace and her paint brushes" />
        </div>
      </div>

      <div className="container card mt-5 d-block d-md-flex flex-row">
        <div className="row col-md-4 me-md-3">
          <img className="img-fluid rounded-circle p-4 member-photo mx-auto" src="/images/savgreendress.jpeg" alt="Photo of Savannah Grace" />
        </div>
        <div className="row col-md-8 p-3">
          <h2>Savannah Grace | Founder &amp; CEO</h2>
          <p>
            <b>Hobbies:</b> Fitness, Art, Sewing <br />
            <b>Favorite Show:</b> The Office<br />
            <b>Favorite Movie:</b> Lilo &amp; Stitch <br />
            <b>Pets:</b> One awesome doggie!<br />
            <b>How She Takes Her Coffee:</b> Hot and black OR an iced vanilla latte with oat milk<br />
          </p>
        </div>
      </div>
    </div>
    </>
  );
}
