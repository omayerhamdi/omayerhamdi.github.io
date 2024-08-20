import Image from "next/image";


const Project = () => {
    return (
        <section id="projects" className="mb-16 scroll-mt-16 md:mb-24 lg:mb-36 lg:scroll-mt-24" aria-label="Selected projects">
            <div className="sticky top-0 z-20 -mx-6 mb-4 w-screen bg-slate-900/75 px-6 py-5 backdrop-blur md:-mx-12 md:px-12 lg:sr-only lg:relative lg:top-auto lg:mx-auto lg:w-full lg:px-0 lg:py-0 lg:opacity-0">
                <h2 className="text-sm font-bold uppercase tracking-widest text-slate-200 lg:sr-only">Projects</h2>
            </div>

            <div>
                <ul className="group/list">

                    {/* Project 1 */}

                    <li className="mb-12">
                        <div className="group relative grid gap-4 pb-1 transition-all sm:grid-cols-8 sm:gap-8 md:gap-4 lg:hover:!opacity-100 lg:group-hover/list:opacity-50">
                            {/* Background overlay */}
                            <div className="absolute -inset-x-4 -inset-y-4 z-0 hidden rounded-md transition motion-reduce:transition-none lg:-inset-x-6 lg:block lg:group-hover:bg-slate-800/50 lg:group-hover:shadow-[inset_0_1px_0_0_rgba(148,163,184,0.1)] lg:group-hover:drop-shadow-lg"></div>

                            {/* Project content */}
                            <div className="z-10 sm:order-2 sm:col-span-6">
                                <h3>
                                    <a className="inline-flex items-baseline font-medium leading-tight text-slate-200 hover:text-orange-500 focus-visible:text-orange-500 group/link text-base" href="https://dev-bapsnthat.pantheonsite.io/" target="_blank" rel="noreferrer noopener" aria-label="Baps N That website (opens in a new tab)">
                                        <span className="absolute -inset-x-4 -inset-y-2.5 hidden rounded md:-inset-x-6 md:-inset-y-4 lg:block"></span>
                                        <span>Catering and Food Truck Website
                                            <span className="inline-block">
                                                <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 20 20" fill="currentColor" className="inline-block h-4 w-4 shrink-0 transition-transform group-hover/link:-translate-y-1 group-hover/link:translate-x-1 group-focus-visible/link:-translate-y-1 group-focus-visible/link:translate-x-1 motion-reduce:transition-none ml-1 translate-y-px" aria-hidden="true">
                                                    <path fill-rule="evenodd" d="M5.22 14.78a.75.75 0 001.06 0l7.22-7.22v5.69a.75.75 0 001.5 0v-7.5a.75.75 0 00-.75-.75h-7.5a.75.75 0 000 1.5h5.69l-7.22 7.22a.75.75 0 000 1.06z" clip-rule="evenodd"></path>
                                                </svg>
                                            </span>
                                        </span>
                                    </a>
                                </h3>
                                <p className="mt-2 text-sm leading-normal">I created a fast-loading WordPress website with Elementor for a catering and food truck organization, focusing on SEO optimization for a competitive edge. The site offers a seamless user experience, effectively showcasing the organization's offerings.</p>

                                <ul class="mt-2 flex flex-wrap" aria-label="Related links">
                                    <li class="mr-4">
                                        <a
                                            class="relative mt-2 inline-flex items-center text-sm font-medium text-slate-300 hover:text-orange-500 focus-visible:text-orange-500"
                                            href="https://dev-bapsnthat.pantheonsite.io/"
                                            target="_blank"
                                            rel="noreferrer noopener"
                                            aria-label="Baps N That (opens in a new tab)"
                                        >
                                            <svg
                                                xmlns="http://www.w3.org/2000/svg"
                                                viewBox="0 0 20 20"
                                                fill="currentColor"
                                                class="mr-1 h-3 w-3"
                                                aria-hidden="true"
                                            >
                                                <path
                                                    d="M12.232 4.232a2.5 2.5 0 013.536 3.536l-1.225 1.224a.75.75 0 001.061 1.06l1.224-1.224a4 4 0 00-5.656-5.656l-3 3a4 4 0 00.225 5.865.75.75 0 00.977-1.138 2.5 2.5 0 01-.142-3.667l3-3z"
                                                ></path>
                                                <path
                                                    d="M11.603 7.963a.75.75 0 00-.977 1.138 2.5 2.5 0 01.142 3.667l-3 3a2.5 2.5 0 01-3.536-3.536l1.225-1.224a.75.75 0 00-1.061-1.06l-1.224 1.224a4 4 0 105.656 5.656l3-3a4 4 0 00-.225-5.865z"
                                                ></path>
                                            </svg>
                                            <span>bapsnthat.com</span>
                                        </a>

                                    </li>
                                    <li class="mr-4">
                                        <a
                                            class="relative mt-2 inline-flex items-center text-sm font-medium text-slate-300 hover:text-orange-500 focus-visible:text-orange-500"
                                            href="https://www.behance.net/gallery/203160361/Catering-Services-Modern-Responsive-Website-Design"
                                            target="_blank"
                                            rel="noreferrer noopener"
                                            aria-label="9to5Mac (opens in a new tab)"
                                        >
                                            <svg
                                                xmlns="http://www.w3.org/2000/svg"
                                                viewBox="0 0 20 20"
                                                fill="currentColor"
                                                class="mr-1 h-3 w-3"
                                                aria-hidden="true"
                                            >
                                                <path
                                                    d="M12.232 4.232a2.5 2.5 0 013.536 3.536l-1.225 1.224a.75.75 0 001.061 1.06l1.224-1.224a4 4 0 00-5.656-5.656l-3 3a4 4 0 00.225 5.865.75.75 0 00.977-1.138 2.5 2.5 0 01-.142-3.667l3-3z"
                                                ></path>
                                                <path
                                                    d="M11.603 7.963a.75.75 0 00-.977 1.138 2.5 2.5 0 01.142 3.667l-3 3a2.5 2.5 0 01-3.536-3.536l1.225-1.224a.75.75 0 00-1.061-1.06l-1.224 1.224a4 4 0 105.656 5.656l3-3a4 4 0 00-.225-5.865z"
                                                ></path>
                                            </svg>
                                            <span>Case Study</span>
                                        </a>
                                    </li>
                                  
                                </ul>

                 {/* Technologies Used */}

                                <ul className="mt-2 flex flex-wrap" aria-label="Technologies used">

                                    <li className="mr-1.5 mt-2">
                                        <div className="flex items-center rounded-full bg-orange-700 text-slate-100 px-2 py-1 text-xs font-medium leading-4">
                                            <span>WordPress</span>
                                        </div>
                                    </li>
                                    <li className="mr-1.5 mt-2">
                                        <div className="flex items-center rounded-full bg-orange-700 text-slate-100 px-2 py-1 text-xs font-medium leading-4">
                                            <span>Elementor</span>
                                        </div>
                                    </li>
                                    <li className="mr-1.5 mt-2">
                                        <div className="flex items-center rounded-full bg-orange-700 text-slate-100 px-2 py-1 text-xs font-medium leading-4">
                                            <span>Custom Code</span>
                                        </div>
                                    </li>
                                    
                                </ul>

                            </div>



                            {/* Project image */}
                            <Image
                                className="rounded border-2 border-slate-200/10 transition group-hover:border-slate-200/30 sm:order-1 sm:col-span-2 sm:translate-y-1" style={{ color: "transparent" }}
                                alt="Build a Spotify Connected App Newline course marketing card"
                                loading="lazy"
                                width={200}
                                height={48}
                                decoding="async"
                                src="/bapsnthat.png"  // Reference the image from the public folder
                            />

                        </div>
                
                    </li>


                    {/* Project 2 */}

                    <li className="mb-12">
                        <div className="group relative grid gap-4 pb-1 transition-all sm:grid-cols-8 sm:gap-8 md:gap-4 lg:hover:!opacity-100 lg:group-hover/list:opacity-50">
                            {/* Background overlay */}
                            <div className="absolute -inset-x-4 -inset-y-4 z-0 hidden rounded-md transition motion-reduce:transition-none lg:-inset-x-6 lg:block lg:group-hover:bg-slate-800/50 lg:group-hover:shadow-[inset_0_1px_0_0_rgba(148,163,184,0.1)] lg:group-hover:drop-shadow-lg"></div>

                            {/* Project content */}
                            <div className="z-10 sm:order-2 sm:col-span-6">
                                <h3>
                                    <a className="inline-flex items-baseline font-medium leading-tight text-slate-200 hover:text-orange-500 focus-visible:text-orange-500 group/link text-base" href="https://dev-metacareusa.pantheonsite.io/" target="_blank" rel="noreferrer noopener" aria-label="Blood Donation Application (opens in a new tab)">
                                        <span className="absolute -inset-x-4 -inset-y-2.5 hidden rounded md:-inset-x-6 md:-inset-y-4 lg:block"></span>
                                        <span> Healthcare Clinic Website Redesign
                                            <span className="inline-block">
                                                <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 20 20" fill="currentColor" className="inline-block h-4 w-4 shrink-0 transition-transform group-hover/link:-translate-y-1 group-hover/link:translate-x-1 group-focus-visible/link:-translate-y-1 group-focus-visible/link:translate-x-1 motion-reduce:transition-none ml-1 translate-y-px" aria-hidden="true">
                                                    <path fill-rule="evenodd" d="M5.22 14.78a.75.75 0 001.06 0l7.22-7.22v5.69a.75.75 0 001.5 0v-7.5a.75.75 0 00-.75-.75h-7.5a.75.75 0 000 1.5h5.69l-7.22 7.22a.75.75 0 000 1.06z" clip-rule="evenodd"></path>
                                                </svg>
                                            </span>
                                        </span>
                                    </a>
                                </h3>
                                <p className="mt-2 text-sm leading-normal">I created a fast-loading WordPress website with Elementor for a catering and food truck organization, focusing on SEO optimization for a competitive edge. The site offers a seamless user experience, effectively showcasing the organization's offerings.</p>

                                <ul class="mt-2 flex flex-wrap" aria-label="Related links">
                                    <li class="mr-4">
                                        <a
                                            class="relative mt-2 inline-flex items-center text-sm font-medium text-slate-300 hover:text-orange-500 focus-visible:text-orange-500"
                                            href="https://dev-metacareusa.pantheonsite.io/"
                                            target="_blank"
                                            rel="noreferrer noopener"
                                            aria-label="MusicKit.js (opens in a new tab)"
                                        >
                                            <svg
                                                xmlns="http://www.w3.org/2000/svg"
                                                viewBox="0 0 20 20"
                                                fill="currentColor"
                                                class="mr-1 h-3 w-3"
                                                aria-hidden="true"
                                            >
                                                <path
                                                    d="M12.232 4.232a2.5 2.5 0 013.536 3.536l-1.225 1.224a.75.75 0 001.061 1.06l1.224-1.224a4 4 0 00-5.656-5.656l-3 3a4 4 0 00.225 5.865.75.75 0 00.977-1.138 2.5 2.5 0 01-.142-3.667l3-3z"
                                                ></path>
                                                <path
                                                    d="M11.603 7.963a.75.75 0 00-.977 1.138 2.5 2.5 0 01.142 3.667l-3 3a2.5 2.5 0 01-3.536-3.536l1.225-1.224a.75.75 0 00-1.061-1.06l-1.224 1.224a4 4 0 105.656 5.656l3-3a4 4 0 00-.225-5.865z"
                                                ></path>
                                            </svg>
                                            <span>metacareusa.com</span>
                                        </a>

                                    </li>
                                    <li class="mr-4">
                                        <a
                                            class="relative mt-2 inline-flex items-center text-sm font-medium text-slate-300 hover:text-orange-500 focus-visible:text-orange-500"
                                            href="https://bizup360.net/transforming-healthcare-through-innovative-website-development/"
                                            target="_blank"
                                            rel="noreferrer noopener"
                                            aria-label="9to5Mac (opens in a new tab)"
                                        >
                                            <svg
                                                xmlns="http://www.w3.org/2000/svg"
                                                viewBox="0 0 20 20"
                                                fill="currentColor"
                                                class="mr-1 h-3 w-3"
                                                aria-hidden="true"
                                            >
                                                <path
                                                    d="M12.232 4.232a2.5 2.5 0 013.536 3.536l-1.225 1.224a.75.75 0 001.061 1.06l1.224-1.224a4 4 0 00-5.656-5.656l-3 3a4 4 0 00.225 5.865.75.75 0 00.977-1.138 2.5 2.5 0 01-.142-3.667l3-3z"
                                                ></path>
                                                <path
                                                    d="M11.603 7.963a.75.75 0 00-.977 1.138 2.5 2.5 0 01.142 3.667l-3 3a2.5 2.5 0 01-3.536-3.536l1.225-1.224a.75.75 0 00-1.061-1.06l-1.224 1.224a4 4 0 105.656 5.656l3-3a4 4 0 00-.225-5.865z"
                                                ></path>
                                            </svg>
                                            <span>Case Study</span>
                                        </a>
                                    </li>
                                  
                                </ul>

                 {/* Technologies Used */}

                                <ul className="mt-2 flex flex-wrap" aria-label="Technologies used">

                                    <li className="mr-1.5 mt-2">
                                        <div className="flex items-center rounded-full bg-orange-700 text-slate-100 px-2 py-1 text-xs font-medium leading-4">
                                            <span>WordPress</span>
                                        </div>
                                    </li>
                                    <li className="mr-1.5 mt-2">
                                        <div className="flex items-center rounded-full bg-orange-700 text-slate-100 px-2 py-1 text-xs font-medium leading-4">
                                            <span>Elementor</span>
                                        </div>
                                    </li>
                                    <li className="mr-1.5 mt-2">

                                    </li>
                                </ul>

                            </div>



                            {/* Project image */}
                            <Image
                                className="rounded border-2 border-slate-200/10 transition group-hover:border-slate-200/30 sm:order-1 sm:col-span-2 sm:translate-y-1" style={{ color: "transparent" }}
                                alt="Build a Spotify Connected App Newline course marketing card"
                                loading="lazy"
                                width={200}
                                height={48}
                                decoding="async"
                                src="/metacare.png"  // Reference the image from the public folder
                            />

                        </div>
                    </li>

                    {/* Project 3 */}

                    <li className="mb-12">
                        <div className="group relative grid gap-4 pb-1 transition-all sm:grid-cols-8 sm:gap-8 md:gap-4 lg:hover:!opacity-100 lg:group-hover/list:opacity-50">
                            {/* Background overlay */}
                            <div className="absolute -inset-x-4 -inset-y-4 z-0 hidden rounded-md transition motion-reduce:transition-none lg:-inset-x-6 lg:block lg:group-hover:bg-slate-800/50 lg:group-hover:shadow-[inset_0_1px_0_0_rgba(148,163,184,0.1)] lg:group-hover:drop-shadow-lg"></div>

                            {/* Project content */}
                            <div className="z-10 sm:order-2 sm:col-span-6">
                                <h3>
                                    <a className="inline-flex items-baseline font-medium leading-tight text-slate-200 hover:text-orange-500 focus-visible:text-orange-500 group/link text-base" href="https://dev-fotocube.pantheonsite.io/" target="_blank" rel="noreferrer noopener" aria-label="Blood Donation Application (opens in a new tab)">
                                        <span className="absolute -inset-x-4 -inset-y-2.5 hidden rounded md:-inset-x-6 md:-inset-y-4 lg:block"></span>
                                        <span> Photo Booth Service Website Redesign.
                                            <span className="inline-block">
                                                <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 20 20" fill="currentColor" className="inline-block h-4 w-4 shrink-0 transition-transform group-hover/link:-translate-y-1 group-hover/link:translate-x-1 group-focus-visible/link:-translate-y-1 group-focus-visible/link:translate-x-1 motion-reduce:transition-none ml-1 translate-y-px" aria-hidden="true">
                                                    <path fill-rule="evenodd" d="M5.22 14.78a.75.75 0 001.06 0l7.22-7.22v5.69a.75.75 0 001.5 0v-7.5a.75.75 0 00-.75-.75h-7.5a.75.75 0 000 1.5h5.69l-7.22 7.22a.75.75 0 000 1.06z" clip-rule="evenodd"></path>
                                                </svg>
                                            </span>
                                        </span>
                                    </a>
                                </h3>
                                <p className="mt-2 text-sm leading-normal">I revamped a photo booth service company's website, utilizing WordPress and Elementor to enhance its user interface and experience. The redesign focused on improving navigation and aesthetics, resulting in a more engaging and user-friendly platform. Notably, the website was developed in German to cater to the company's specific audience, showcasing attention to localization and customization.</p>

                                <ul class="mt-2 flex flex-wrap" aria-label="Related links">
                                    <li class="mr-4">
                                        <a
                                            class="relative mt-2 inline-flex items-center text-sm font-medium text-slate-300 hover:text-orange-500 focus-visible:text-orange-500"
                                            href="https://dev-fotocube.pantheonsite.io/"
                                            target="_blank"
                                            rel="noreferrer noopener"
                                            aria-label="MusicKit.js (opens in a new tab)"
                                        >
                                            <svg
                                                xmlns="http://www.w3.org/2000/svg"
                                                viewBox="0 0 20 20"
                                                fill="currentColor"
                                                class="mr-1 h-3 w-3"
                                                aria-hidden="true"
                                            >
                                                <path
                                                    d="M12.232 4.232a2.5 2.5 0 013.536 3.536l-1.225 1.224a.75.75 0 001.061 1.06l1.224-1.224a4 4 0 00-5.656-5.656l-3 3a4 4 0 00.225 5.865.75.75 0 00.977-1.138 2.5 2.5 0 01-.142-3.667l3-3z"
                                                ></path>
                                                <path
                                                    d="M11.603 7.963a.75.75 0 00-.977 1.138 2.5 2.5 0 01.142 3.667l-3 3a2.5 2.5 0 01-3.536-3.536l1.225-1.224a.75.75 0 00-1.061-1.06l-1.224 1.224a4 4 0 105.656 5.656l3-3a4 4 0 00-.225-5.865z"
                                                ></path>
                                            </svg>
                                            <span>fotocube.com</span>
                                        </a>

                                    </li>
                                    <li class="mr-4">
                                        <a
                                            class="relative mt-2 inline-flex items-center text-sm font-medium text-slate-300 hover:text-orange-500 focus-visible:text-orange-500"
                                            href="https://www.behance.net/gallery/205805343/Photo-Booth-Service-Website-Redesign"
                                            target="_blank"
                                            rel="noreferrer noopener"
                                            aria-label="9to5Mac (opens in a new tab)"
                                        >
                                            <svg
                                                xmlns="http://www.w3.org/2000/svg"
                                                viewBox="0 0 20 20"
                                                fill="currentColor"
                                                class="mr-1 h-3 w-3"
                                                aria-hidden="true"
                                            >
                                                <path
                                                    d="M12.232 4.232a2.5 2.5 0 013.536 3.536l-1.225 1.224a.75.75 0 001.061 1.06l1.224-1.224a4 4 0 00-5.656-5.656l-3 3a4 4 0 00.225 5.865.75.75 0 00.977-1.138 2.5 2.5 0 01-.142-3.667l3-3z"
                                                ></path>
                                                <path
                                                    d="M11.603 7.963a.75.75 0 00-.977 1.138 2.5 2.5 0 01.142 3.667l-3 3a2.5 2.5 0 01-3.536-3.536l1.225-1.224a.75.75 0 00-1.061-1.06l-1.224 1.224a4 4 0 105.656 5.656l3-3a4 4 0 00-.225-5.865z"
                                                ></path>
                                            </svg>
                                            <span>Case Study</span>
                                        </a>
                                    </li>
                                  
                                </ul>

                 {/* Technologies Used */}

                                <ul className="mt-2 flex flex-wrap" aria-label="Technologies used">

                                    <li className="mr-1.5 mt-2">
                                        <div className="flex items-center rounded-full bg-orange-700 text-slate-100 px-2 py-1 text-xs font-medium leading-4">
                                            <span>WordPress</span>
                                        </div>
                                    </li>
                                    <li className="mr-1.5 mt-2">
                                        <div className="flex items-center rounded-full bg-orange-700 text-slate-100 px-2 py-1 text-xs font-medium leading-4">
                                            <span>Elementor</span>
                                        </div>
                                    </li>
                                    <li className="mr-1.5 mt-2">

                                    </li>
                                </ul>

                            </div>



                            {/* Project image */}
                            <Image
                                className="rounded border-2 border-slate-200/10 transition group-hover:border-slate-200/30 sm:order-1 sm:col-span-2 sm:translate-y-1" style={{ color: "transparent" }}
                                alt="Build a Spotify Connected App Newline course marketing card"
                                loading="lazy"
                                width={200}
                                height={48}
                                decoding="async"
                                src="/fotocube.png"  // Reference the image from the public folder
                            />

                        </div>
                    </li>

                    {/* Project 4 */}

                    <li className="mb-12">
                        <div className="group relative grid gap-4 pb-1 transition-all sm:grid-cols-8 sm:gap-8 md:gap-4 lg:hover:!opacity-100 lg:group-hover/list:opacity-50">
                            {/* Background overlay */}
                            <div className="absolute -inset-x-4 -inset-y-4 z-0 hidden rounded-md transition motion-reduce:transition-none lg:-inset-x-6 lg:block lg:group-hover:bg-slate-800/50 lg:group-hover:shadow-[inset_0_1px_0_0_rgba(148,163,184,0.1)] lg:group-hover:drop-shadow-lg"></div>

                            {/* Project content */}
                            <div className="z-10 sm:order-2 sm:col-span-6">
                                <h3>
                                    <a className="inline-flex items-baseline font-medium leading-tight text-slate-200 hover:text-orange-500 focus-visible:text-orange-500 group/link text-base" href="https://dev-eleganteats.pantheonsite.io/" target="_blank" rel="noreferrer noopener" aria-label="Blood Donation Application (opens in a new tab)">
                                        <span className="absolute -inset-x-4 -inset-y-2.5 hidden rounded md:-inset-x-6 md:-inset-y-4 lg:block"></span>
                                        <span> ElegantEats: A Catering Agency Website Showcase
                                            <span className="inline-block">
                                                <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 20 20" fill="currentColor" className="inline-block h-4 w-4 shrink-0 transition-transform group-hover/link:-translate-y-1 group-hover/link:translate-x-1 group-focus-visible/link:-translate-y-1 group-focus-visible/link:translate-x-1 motion-reduce:transition-none ml-1 translate-y-px" aria-hidden="true">
                                                    <path fill-rule="evenodd" d="M5.22 14.78a.75.75 0 001.06 0l7.22-7.22v5.69a.75.75 0 001.5 0v-7.5a.75.75 0 00-.75-.75h-7.5a.75.75 0 000 1.5h5.69l-7.22 7.22a.75.75 0 000 1.06z" clip-rule="evenodd"></path>
                                                </svg>
                                            </span>
                                        </span>
                                    </a>
                                </h3>
                                <p className="mt-2 text-sm leading-normal">Introducing ElegantEats, a website crafted for a specialized catering agency. With meticulous attention to detail, I prioritized user interface, user experience, and SEO to ensure a seamless browsing experience. Leveraging the power of WordPress and Elementor, I designed and developed this platform to showcase the agency's offerings in a visually captivating and accessible manner.</p>

                                <ul class="mt-2 flex flex-wrap" aria-label="Related links">
                                    <li class="mr-4">
                                        <a
                                            class="relative mt-2 inline-flex items-center text-sm font-medium text-slate-300 hover:text-orange-500 focus-visible:text-orange-500"
                                            href="https://dev-eleganteats.pantheonsite.io/"
                                            target="_blank"
                                            rel="noreferrer noopener"
                                            aria-label="MusicKit.js (opens in a new tab)"
                                        >
                                            <svg
                                                xmlns="http://www.w3.org/2000/svg"
                                                viewBox="0 0 20 20"
                                                fill="currentColor"
                                                class="mr-1 h-3 w-3"
                                                aria-hidden="true"
                                            >
                                                <path
                                                    d="M12.232 4.232a2.5 2.5 0 013.536 3.536l-1.225 1.224a.75.75 0 001.061 1.06l1.224-1.224a4 4 0 00-5.656-5.656l-3 3a4 4 0 00.225 5.865.75.75 0 00.977-1.138 2.5 2.5 0 01-.142-3.667l3-3z"
                                                ></path>
                                                <path
                                                    d="M11.603 7.963a.75.75 0 00-.977 1.138 2.5 2.5 0 01.142 3.667l-3 3a2.5 2.5 0 01-3.536-3.536l1.225-1.224a.75.75 0 00-1.061-1.06l-1.224 1.224a4 4 0 105.656 5.656l3-3a4 4 0 00-.225-5.865z"
                                                ></path>
                                            </svg>
                                            <span>eleganteats.com</span>
                                        </a>

                                    </li>
                                    <li class="mr-4">
                                        <a
                                            class="relative mt-2 inline-flex items-center text-sm font-medium text-slate-300 hover:text-orange-500 focus-visible:text-orange-500"
                                            href="https://www.behance.net/gallery/205708219/User-Centric-Website-for-the-Catering-Industry"
                                            target="_blank"
                                            rel="noreferrer noopener"
                                            aria-label="9to5Mac (opens in a new tab)"
                                        >
                                            <svg
                                                xmlns="http://www.w3.org/2000/svg"
                                                viewBox="0 0 20 20"
                                                fill="currentColor"
                                                class="mr-1 h-3 w-3"
                                                aria-hidden="true"
                                            >
                                                <path
                                                    d="M12.232 4.232a2.5 2.5 0 013.536 3.536l-1.225 1.224a.75.75 0 001.061 1.06l1.224-1.224a4 4 0 00-5.656-5.656l-3 3a4 4 0 00.225 5.865.75.75 0 00.977-1.138 2.5 2.5 0 01-.142-3.667l3-3z"
                                                ></path>
                                                <path
                                                    d="M11.603 7.963a.75.75 0 00-.977 1.138 2.5 2.5 0 01.142 3.667l-3 3a2.5 2.5 0 01-3.536-3.536l1.225-1.224a.75.75 0 00-1.061-1.06l-1.224 1.224a4 4 0 105.656 5.656l3-3a4 4 0 00-.225-5.865z"
                                                ></path>
                                            </svg>
                                            <span>Case Study</span>
                                        </a>
                                    </li>
                                  
                                </ul>

                 {/* Technologies Used */}

                                <ul className="mt-2 flex flex-wrap" aria-label="Technologies used">

                                    <li className="mr-1.5 mt-2">
                                        <div className="flex items-center rounded-full bg-orange-700 text-slate-100 px-2 py-1 text-xs font-medium leading-4">
                                            <span>WordPress</span>
                                        </div>
                                    </li>
                                    <li className="mr-1.5 mt-2">
                                        <div className="flex items-center rounded-full bg-orange-700 text-slate-100 px-2 py-1 text-xs font-medium leading-4">
                                            <span>Elementor</span>
                                        </div>
                                    </li>
                                    <li className="mr-1.5 mt-2">

                                    </li>
                                </ul>

                            </div>



                            {/* Project image */}
                            <Image
                                className="rounded border-2 border-slate-200/10 transition group-hover:border-slate-200/30 sm:order-1 sm:col-span-2 sm:translate-y-1" style={{ color: "transparent" }}
                                alt="Build a Spotify Connected App Newline course marketing card"
                                loading="lazy"
                                width={200}
                                height={48}
                                decoding="async"
                                src="/catering.png"  // Reference the image from the public folder
                            />

                        </div>
                    </li>
                    

                    

                    {/* Project 3 */}
                    <li className="mb-12">
                        {/* ... (similar structure for other projects) */}
                    </li>

                    {/* Project 4 */}
                    <li className="mb-12">
                        {/* ... (similar structure for other projects) */}
                    </li>
                </ul>


            </div>
        </section>

    )
}

export default Project;