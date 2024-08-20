import AboutMe from "@/components/About";
import Experience from "@/components/Experience";
import Header from "@/components/Header";
import Project from "@/components/Projects";


const Home = () => {
  return (

    <body>
      {/* <div
          className="pointer-events-none fixed inset-0 z-30 transition duration-300 lg:absolute"
          style={{
            background:
              "radial-gradient(600px at 598px 573px, rgba(29, 78, 216, 0.15), transparent 80%)",
          }}
        ></div> */}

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
