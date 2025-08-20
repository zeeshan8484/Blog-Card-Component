import "./App.css";
import image from "./assets/image.jpg";
import image2 from "./assets/image2.jpg";

function App() {
  return (
    <>
      <div className="container">
        <img src={image} alt="image" className="card-img"/>
        <div className="text">
        <div className="type-btn">
          <h3 className="tech">TECHNOLOGY</h3>
        </div>
        <div className="content">
          <h2>How I Built Web Development Chanllenges Website</h2>
          <p>If you're looking for inspiration to build your own side project...</p>
        </div>
        <div className="bel-img">
          <img src={image2} alt="image2" className="card-img2"/>
          <h3>Zeeshan</h3>
          <p>4 h ago</p>

        </div>
        </div>
      </div>
    </>
  );
}

export default App;
