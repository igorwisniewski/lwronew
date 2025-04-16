'use client'
import NavDefault from "@/comps/nav";

export default function Home() {
    return (
        <>
            <NavDefault />
            <section className="bg-[url('/mainBg.webp')] w-full h-screen bg-cover bg-center bg-no-repeat flex items-center justify-center">
                <div className="min-w-[30%] max-w-sm p-6 bg-white border border-gray-200 rounded-lg shadow-sm flex flex-col gap-6 backdrop-blur-lg">
                    <h5 className="text-5xl font-bold tracking-tight text-gray-900 sm:text-3xl"><span className="text-[#cad42f] sm:text-6xl">TWOJA PRZYGODA NA KOŁACH</span> <br /> ROZPOCZYNA SIĘ TUTAJ</h5>
                    <p className="font-normal text-xl text-gray-700 dark:text-gray-400">ZDOBĄDŹ PRAWO JAZDY Z <span className="text-[#cad42f]">L</span>WRO</p>
                    <div className="w-full flex gap-[3%] justify-center align-center">
                        <a href="#" className="w-[50%] inline-flex items-center justify-center px-4 py-2 border border-transparent text-base font-medium rounded-md shadow-sm text-black bg-[#cad42f] transition hover:bg-[#72771f] hover:text-white ">
                            KONTAKT
                        </a>
                        <a href="/aboutUs" className="w-[50%] inline-flex items-center justify-center px-4 py-2 text-base font-medium rounded-md shadow-sm text-black border-2 border-[#cad42f] sm:w-[25%]">
                            O NAS
                        </a>
                    </div>
                </div>
            </section>

            <section className="w-full min-h-screen flex flex-col gap-[2rem] center">
                <h2 className="font-light leading-snug tracking-normal text-slate-800 mx-auto my-6 w-full text-2xl lg:max-w-3xl lg:text-4xl text-center">Nagłówek 1</h2>
                <div className="md:flex md:flex-row md:space-x-4 flex flex-col">
                    <div className="text-center w-full flex justify-center items-center mb-4 md:mb-0 lg:w-1/2">
                        {
                            //do zmiany  next img
                        }

                        <img
                            className="h-96 w-[95%] rounded-[20px] object-cover object-center"
                            src="https://images.unsplash.com/photo-1682407186023-12c70a4a35e0?ixlib=rb-4.0.3&ixid=MnwxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8&auto=format&fit=crop&w=2832&q=80"
                            alt="nature image"
                        />
                    </div>
                    <div className="text-center flex justify-center items-center lg:w-1/2">
                        <p className='w-[90%] text-justify text-base'>ec commodo elit vitae consequat eleifend. Morbi ac consectetur tellus. Mauris sem metus, efficitur nec congue sed, lobortis id sapien. Vestibulum ante ipsum primis in faucibus orci luctus et ultrices posuere cubilia curae; Donec iaculis, massa vitae egestas tristique, velit ante posuere quam, eu aliquet elit augue eu metus. Morbi dictum dui est. Sed fringilla accumsan leo a mattis. Nulla maximus feugiat placerat. Donec quam ante, lacinia a pharetra eu, imperdiet sed neque. Integer pulvinar, justo nec egestas cursus, ante nibh dignissim ligula, et interdum dolor lectus eu lectus.</p>
                    </div>
                </div>
                <div className="flex flex-col md:flex-row md:space-x-18 items-center justify-center">
                    <div className="text-center rounded-[20px] w-[90%] md:w-[30%] h-[35vh] flex justify-center items-center mb-4 md:mb-0 bg-gray-300">
                        {/* Zawartość pierwszego elementu */}
                    </div>
                    <div className="text-center rounded-[20px] w-[90%] md:w-[30%] h-[35vh] flex justify-center items-center mb-4 md:mb-0 bg-gray-300">
                        {/* Zawartość drugiego elementu */}
                    </div>
                    <div className="text-center rounded-[20px] w-[90%] md:w-[30%] h-[35vh] flex justify-center items-center mb-4 md:mb-0 bg-gray-300">
                        {/* Zawartość trzeciego elementu */}
                    </div>
                </div>
            </section>

            { /* Carousel section place */}

            <section className="w-full bg-white relative overflow-y-auto flex">
                <div className="relative w-full h-full flex">
                    <div className="md:w-3/5 p-0 md:p-5 text-center flex flex-col justify-around mx-auto z-10 relative">
                        <h3
                            className="text-left text-5xl mt-8 mb-8 md:mt-20 md:mb-20 font-light w-full md:w-4/5 mx-auto"
                            style={{ maxWidth: '90%' }}
                        >
                            Nagłówek
                        </h3>
                        <p
                            className="w-full md:w-4/5 text-xl text-justify mx-auto px-0"
                            style={{ maxWidth: '90%', textShadow: '1px 1px 2px white' }}
                        >
                            Lorem ipsum dolor sit amet, consectetur adipiscing elit. Praesent aliquet
                            urna vel sodales aliquam. Aenean eget eleifend urna. Mauris facilisis
                            nisi faucibus dui scelerisque auctor. Vestibulum aliquam auctor
                            placerat. In hac habitasse platea dictumst. Nulla condimentum tortor
                            in purus accumsan, a ullamcorper dolor pulvinar. Praesent hendrerit
                            efficitur odio sed maximus. Phasellus congue luctus posuere. Nullam
                            viverra placerat sapien ac tincidunt. Aliquam erat volutpat. Duis ipsum
                            felis, aliquam ut blandit vel, efficitur nec felis. Praesent vel leo sit
                            amet diam bibendum consectetur. Morbi risus magna, lacinia volutpat eros
                            nec, tempor fermentum nunc. Aenean vitae augue lectus. Donec commodo
                            elit vitae consequat eleifend. Morbi ac consectetur tellus. Mauris sem
                            metus, efficitur nec congue sed, lobortis id sapien. Vestibulum ante
                            ipsum primis in faucibus orci luctus et ultrices posuere cubilia curae;
                            Donec iaculis, massa vitae egestas tristique, velit ante posuere quam,
                            eu aliquet elit augue eu metus. Morbi dictum dui est. Sed fringilla
                            accumsan leo a mattis.
                        </p>
                    </div>
                    <img
                        src="/image.png"
                        alt="Obraz samochodu"
                        className="md:static md:w-auto md:h-full md:mt-0 absolute inset-0 w-full h-full object-cover max-sm:blur-md"
                    />
                </div>
            </section>
        </>
    );
}