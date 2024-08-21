import { AiFillGithub, AiFillLinkedin, AiFillMail } from "react-icons/ai";
import { FaXTwitter } from "react-icons/fa6";

const Header = () => {
  return (
    <header className="lg:sticky lg:top-0 lg:flex lg:max-h-screen lg:w-1/2 lg:flex-col lg:justify-between lg:py-24">
      <div>
        <h1 className="text-4xl font-bold font-Poppins tracking-tight text-slate-200 sm:text-5xl">
          <a href="/">Omayer Hamdi</a>
        </h1>
        <h2 className="mt-3 text-lg font-medium tracking-tight text-slate-200 sm:text-xl">
          Front-End Developer and Elementor Expert
        </h2>
        <p className="mt-4 max-w-xs leading-normal">
        I craft dynamic, user-focused websites that deliver seamless experiences.
        </p>
        

        <nav className="nav hidden lg:block" aria-label="In-page jump links">
  <ul className="mt-16 w-max">
    <li><a className="group flex items-center py-3 active" href="#about"><span
          className="nav-indicator mr-4 h-px w-8 bg-slate-600 transition-all group-hover:w-16 group-hover:bg-slate-200 group-focus-visible:w-16 group-focus-visible:bg-slate-200 motion-reduce:transition-none "></span><span
          className="nav-text text-xs font-bold uppercase tracking-widest text-slate-500 group-hover:text-slate-200 group-focus-visible:text-slate-200 hover:text-slate-200 active:text-slate-200">About</span></a>
    </li>
    <li><a className="group flex items-center py-3 " href="#experience"><span
          className="nav-indicator mr-4 h-px w-8 bg-slate-600 transition-all group-hover:w-16 group-hover:bg-slate-200 group-focus-visible:w-16 group-focus-visible:bg-slate-200 motion-reduce:transition-none"></span><span
          className="nav-text text-xs font-bold uppercase tracking-widest text-slate-500 group-hover:text-slate-200 group-focus-visible:text-slate-200 hover:text-slate-200 active:text-slate-200">Experience</span></a>
    </li>
    <li><a className="group flex items-center py-3 " href="#projects"><span
          className="nav-indicator mr-4 h-px w-8 bg-slate-600 transition-all group-hover:w-16 group-hover:bg-slate-200 group-focus-visible:w-16 group-focus-visible:bg-slate-200 motion-reduce:transition-none active:text-slate-200"></span><span
          className="nav-text text-xs font-bold uppercase tracking-widest text-slate-500 group-hover:text-slate-200 group-focus-visible:text-slate-200 hover:text-slate-200 active:text-slate-200">Projects</span></a>
    </li>
  </ul>
</nav>


      </div>

      <ul className="ml-1 mt-8 flex gap-3 text-xl items-center" aria-label="Social media">
        {/* Your social media links */}
        <a className="hover:text-white" href="https://github.com/omayerhamdi" target="_blank"> <AiFillGithub /> </a>
        <a className="hover:text-white" href="https://www.linkedin.com/in/omayerhamdi1/" target="_blank">< AiFillLinkedin /></a>
        <a className="hover:text-white" href="https://twitter.com/omayerhamdi" target="_blank"><FaXTwitter /></a>
        <a className="hover:text-white" href="mailto:omayerhamdi@gmail.com" target="_blank"><AiFillMail /></a>

      </ul>
    </header>
  );
};

export default Header;
