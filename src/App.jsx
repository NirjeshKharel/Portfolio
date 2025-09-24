import "./App.css";
import About from "./Components/About";
import Contacts from "./Components/Contacts";
import Navbar from "./Components/Navbar";
import Projects from "./Components/Projects";
import Tech from "./Components/Tech";


function App() {
  return (
    <>
      <div className="  min-h-screen  ">
        <div className="fixed top-0 min-h-screen -z-10 w-full bg-neutral-950 bg-[radial-gradient(ellipse_80%_80%_at_50%_-20%,RGB(79,100,229,0.3),rgba(255,255,255,0))]"></div>
        <Navbar/>
        <About/>
        <Projects/>
        <Tech/>
        <Contacts/>
      </div>
    </>
  );
}

export default App;
