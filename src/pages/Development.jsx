export default function Development() {
  return (
    <>
      <div className="hero">
        <br/>
        <br/>
        <br/>
        <h1>Savannah Grace Creative</h1>
        <h2 className="mb-5"> Frontend Development | Coding & Design.</h2>
        <p>
            Explore my thoughtfully coded projects, below. 
        </p>
      </div>

    <br/>
    <div className="container">
        <div className="row">
          <div className="col-sm-6">
              <div className="d-none d-lg-block">
            <img src="/images/savcoding.jpeg" className="img-fluid rounded" alt="Savannah Grace coding on laptop" title="avannah Grace coding on laptop"/>
          </div>
      </div>
          <div className="col-sm-6">
            <h2 className="mb-3">Daily Meal Plan Generator</h2>
            <p className="desc-paragraphs">
              The AI Add-On Project was easy to follow. I created a meal plan generator because I like to track macros myself, but I have food allergies and it can be difficult to think of meal ideas. I feel confident about implementing LLM AI into my next project if needed. 
              <em>This project is optimized for computer use and is not mobile friendly.</em> 
            </p>
            <div className="mt-5">
              <a href="https://ss-aimealplangen.netlify.app/" className="btn-branding" target="_blank" rel="noopener noreferrer" title="meal plan app">Launch AI Meal Plan App</a>
            </div>
          </div>
        </div>
        <div className="row mt-5">
          <div className="col-sm-6">
            <h2 className="mb-3">World Clock app</h2>
            <p className="desc-paragraphs">
              What time is it in Mexico City? Well, now you know with the world clock app! Featuring a fun and electric design - just because! <em>This project is optimized for computer use and is not mobile friendly.</em> 
            </p>
            <div className="mt-5">
              <a href="https://worldclocksavannahy.netlify.app" className="btn-branding" target="_blank" rel="noopener noreferrer" title="World Clock App">Launch World Clock App</a>
            </div>
          </div>
          <div className="col-sm-6">
              <div className="d-none d-lg-block">
                  <img src="/images/worldclockapp.jpeg" className="img-fluid rounded" title="Screen View of the World Clock App" alt="Screen View of the World Clock App"/>
                </div>
          </div>
        </div>
        <div className="row mt-5">
          <div className="col-sm-6">
              <div className="d-none d-lg-block">
                  <img src="/images/weatherapp.jpeg" className="img-fluid rounded" title="Weather App Savannah Grace Creative" alt="Weather App Savannah Grace Creative"/>
                </div>
          </div>
          <div className="col-sm-6">
            <h2 className="mb-3">Weather app</h2>
            <p className="desc-paragraphs">
              I created this app as part of the SheCodes curriculum. Please give it a try to see how it works for you! <em>This project is optimized for computer use and is not mobile friendly.</em> </p>
            <div className="mt-5">
              <a href="https://savgy-weather.netlify.app/" className="btn-branding" title="Savannah Grace Weather App">Launch Weather App</a>
            </div>
          </div>
        </div>
      </div>
    </>
  );
}
