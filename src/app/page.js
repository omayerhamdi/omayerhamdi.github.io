import AboutMe from "@/components/About";
import Experience from "@/components/Experience";
import Header from "@/components/Header";
import Project from "@/components/Projects";

const Home = () => {
  return (
    <body>
      <div className="mx-auto min-h-screen max-w-screen-xl px-6 py-12 font-sans md:px-12 md:py-20 lg:px-24 lg:py-0">
        <div className="lg:flex lg:justify-between">
          <Header></Header>
          <main className="pt-24 lg:py-24 lg:w-1/2">
            <AboutMe></AboutMe>
            <Experience></Experience>
            <Project></Project>
          </main>
        </div>
      </div>
    </body>
  );
};

export default Home;
