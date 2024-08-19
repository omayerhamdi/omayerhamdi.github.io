const AboutMe = () => {
  return (
    <section
      id="about"
      className="mb-16 scroll-mt-16 md:mb-24 lg:mb-36 lg:scroll-mt-24"
      aria-label="About me"
    >
      <div className="sticky top-0 z-20 -mx-6 mb-4 w-screen bg-slate-900/75 px-6 py-5 backdrop-blur md:-mx-12 md:px-12 lg:sr-only lg:relative lg:top-auto lg:mx-auto lg:w-full lg:px-0 lg:py-0 lg:opacity-0">
        <h2 className="text-sm font-bold uppercase tracking-widest text-slate-200 lg:sr-only">
          About
        </h2>
      </div>
      <div>
        <p className="mb-4">
          My coding journey began in early 2023 with HTML, CSS, and JavaScript
          as my foundation. Shortly after, I was introduced to WordPress and
          quickly fell in love with its versatility. It wasn't long before I
          discovered Elementor, which became a central focus of my development
          efforts. I deepened my knowledge through resources like{" "}
          <a
            className="font-medium text-slate-200 hover:text-orange-500 focus-visible:text-orange-500"
            href="https://elementor.com/academy/"
            target="_blank"
            rel="noreferrer noopener"
            aria-label="Upstatement (opens in a new tab)"
          >
            Elementor Academy
          </a>{" "}
          and{" "}
          <a
            className="font-medium text-slate-200 hover:text-orange-500 focus-visible:text-orange-500"
            href="https://ferdy.com/"
            target="_blank"
            rel="noreferrer noopener"
            aria-label="Upstatement (opens in a new tab)"
          >
            Ferdy
          </a>
          , mastering the art of building dynamic and visually appealing
          websites.
        </p>

        <p className="mb-4">
          In addition to WordPress and Elementor, I’ve been consistently
          learning the fundamentals of SEO through{" "}
          <a
            className="font-medium text-slate-200 hover:text-orange-500 focus-visible:text-orange-500"
            href="https://www.semrush.com/"
            target="_blank"
            rel="noreferrer noopener"
            aria-label="Upstatement (opens in a new tab)"
          >
            Semrush
          </a>{" "}
          and honing my UI/UX design skills with guidance from{" "}
          <a
            className="font-medium text-slate-200 hover:text-orange-500 focus-visible:text-orange-500"
            href="https://www.flux-academy.com/"
            target="_blank"
            rel="noreferrer noopener"
            aria-label="Upstatement (opens in a new tab)"
          >
            Flux Academy
          </a>
          . My approach to website development prioritizes UI/UX, SEO, and
          performance optimization, ensuring that every site I build is both
          user-friendly and efficient.
        </p>

        <p>
          I am committed to continuous learning, constantly evolving my skills
          in both development and design to stay ahead in the ever-changing
          digital landscape.
        </p>
      </div>
    </section>
  );
};

export default AboutMe;
