import About from "./components/About";
import ComIntro from "./components/ComIntro";
import Footer from "./components/Footer";
import Header from "./components/Header";
//import Project from "./components/Project";
import Qualifications from "./components/Qualifications";

export default function Home() {
  return (
    <div className="bg-white">
      <Header />
      <main className="container">
      <section id="about" className="mt-4">
          <About />
        </section>
        <section className="mt-4">
           <ComIntro />
        </section>
        <section id='qualifications' className="mt-4">
          <Qualifications />
        </section>
      </main>
      <Footer />
    </div>
  );
}
