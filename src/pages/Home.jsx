import { Link } from "react-router-dom";

export default function Home() {
  return (
    <div>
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
  <div className="category-grid">

    <Link to="/design" className="category-card design-card">
      <i className="fa-solid fa-pen-nib"></i>

      <h2>Graphic Design</h2>

      <p>
        Brands with personality and human-centered
        designs made with intention.
      </p>

      <span className="category-link">
        Design Portfolio
        <i className="fa-solid fa-arrow-up-right-from-square"></i>
      </span>
    </Link>

    <Link to="/development" className="category-card development-card">
      <i className="fa-solid fa-code"></i>

      <h2>Development</h2>

      <p>
        Beautiful, functional websites and applications
        built with creativity.
      </p>

      <span className="category-link">
        Development Portfolio
        <i className="fa-solid fa-arrow-up-right-from-square"></i>
      </span>
    </Link>

    <Link to="/art" className="category-card art-card">
      <i className="fa-solid fa-palette"></i>

      <h2>Fine Art</h2>

      <p>
        Creating with my hands, from paintings and
        photography to commissioned art pieces.
      </p>

      <span className="category-link">
        Art Portfolio
        <i className="fa-solid fa-arrow-up-right-from-square"></i>
      </span>
    </Link>

    <Link to="/content" className="category-card content-card">
      <i className="fa-solid fa-camera"></i>

      <h2>Content Creation</h2>

      <p>
        Documenting my journey towards building a
        life I'm proud of.
      </p>

      <span className="category-link">
        See Content
        <i className="fa-solid fa-arrow-up-right-from-square"></i>
      </span>
    </Link>

  </div>
</div>
</div>
  );}
