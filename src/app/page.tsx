'use client'
import Footer from "@/comps/footer"
import NavDefault from "@/comps/nav";
import { UserGroupIcon, CheckBadgeIcon, AcademicCapIcon, StarIcon,BookOpenIcon, BoltIcon, ClockIcon  } from '@heroicons/react/24/solid';
import CountUp from 'react-countup';
import { useInView } from 'react-intersection-observer';
import CookieBanner from "@/comps/CookieBannner";
import {useEffect, useState, useRef} from "react";
import styles from "../comps/Main.module.css"
import Link from "next/link";
import Image from "next/image";
import Head from "next/head";
import Script from "next/script"; // <-- DODAJ TEN IMPORT

export default function HomePage() {

// @ts-expect-error zwykle
const FadeInSection = ({ children }) => {
        const [isVisible, setVisible] = useState(false);
// @ts-expect-error zwykle

        const domRef = useRef();

        useEffect(() => {
            const observer = new IntersectionObserver(entries => {
                entries.forEach(entry => setVisible(entry.isIntersecting));
            });
// @ts-expect-error zwykle

            observer.observe(domRef.current);
            return () => observer.disconnect();
        }, []);

        return (
            <div
                className={`${styles.fadeInSection} ${isVisible ? styles.isVisible : ''}`}
// @ts-expect-error zwykle


                ref={domRef}
            >
                {children}
            </div>
        );
    };
// @ts-expect-error zwykle

    const FeatureBox = ({ icon: Icon, title, number, suffix = '', prefix = ''}) => {
        const { ref, inView } = useInView({
            triggerOnce: true,
            threshold: 0.5
        });


        return (
            <div
                ref={ref}
                className="w-64 min-h-[250px] bg-white shadow-md rounded-2xl p-6 flex flex-col items-center text-center gap-4 transform transition duration-300 hover:scale-105"
            >
                <Icon className="h-12 w-12 text-lwro-500"/>
                <h3 className="text-3xl font-bold text-gray-900">
                    {inView ? (
                        <CountUp end={number} duration={2} separator="," suffix={suffix} prefix={prefix}/>
                    ) : (
                        `${prefix}0${suffix}`
                    )}
                </h3>
                <p className="text-gray-600 text-lg">{title}</p>
            </div>
        );
    };

    return (
        <>
            <Head>
                <title>Strona Główna | LWRO</title>
                {/* Google Tag Manager - nie musisz już nic tutaj dodawać */}
            </Head>
        <main>
            <NavDefault/>
            <section
                className="relative w-full h-[100vh] bg-cover bg-center flex items-center justify-center text-white"
                style={{backgroundImage: 'url(/images/header.webp)',}}>
                <div className="text-center px-4">
                    <h1 className="text-4xl md:text-5xl font-bold mb-4">Twój najlepszy wybór na szkołę jazdy</h1>
                    <p className="text-lg mb-6">Profesjonalizm, doświadczenie i skuteczność</p>
                    <Link href="/contact"
                       className="bg-lwro-400 text-black font-semibold px-6 py-3 rounded-full shadow hover:bg-black hover:text-lwro-400 transition">Zapisz
                        się teraz</Link>
                </div>
            </section>
            <FadeInSection>
            <section className="max-w-7xl mx-auto px-4 py-16 min-h-screen flex flex-col justify-center">
                <h2 className="text-4xl md:text-5xl font-bold mb-12 text-center">
                    Niech liczby same przemówią
                </h2>

                <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-4 gap-6 place-items-center">
                    <FeatureBox
                        icon={UserGroupIcon}
                        title="Zadowoleni kursanci"
                        number={1500}
                        suffix="+"
                    />
                    <FeatureBox
                        icon={CheckBadgeIcon}
                        title="Zdanych egzaminów"
                        number={92}
                        suffix="%"
                    />
                    <FeatureBox
                        icon={AcademicCapIcon}
                        title="Lat doświadczenia"
                        number={10}
                        suffix="+"
                    />
                    <FeatureBox
                        icon={StarIcon}
                        title="Ocena kursantów"
                        number={5}
                        suffix="/5"
                    />
                </div>
            </section>
            </FadeInSection>

            <FadeInSection>
            <section
                className="max-w-7xl mx-auto px-4 py-16 grid grid-cols-1 md:grid-cols-2 gap-10 items-center min-h-[100vh] content-center">
                <div>
                    <h2 className="text-3xl font-bold mb-4">Dlaczego warto wybrać nas?</h2>
                    <p className="text-gray-700 mb-4">Jesteśmy renomowaną szkołą jazdy we Wrocławiu, która z dumą może
                        poszczycić się sukcesem setek zadowolonych absolwentów. Nasza misja to nie tylko przygotowanie
                        do egzaminu państwowego,</p>
                    <p className="text-gray-700 mb-4">ale przede wszystkim ukształtowanie odpowiedzialnych i pewnych
                        siebie kierowców. Wierzymy, że kluczem do sukcesu jest indywidualne podejście i stworzenie
                        solidnych fundamentów bezpiecznej jazdy na całe życie.</p>
                    <p className="text-gray-700 mb-4">Nasza kadra instruktorska to zespół doświadczonych
                        profesjonalistów, dla których nauczanie jest pasją. Dzięki ich wiedzy, cierpliwości i
                        zaangażowaniu, proces nauki przebiega w bezstresowej i przyjaznej atmosferze.</p>
                    <p className="text-gray-700 mb-4">Oferujemy elastyczne godziny jazd, dopasowane do Twojego
                        harmonogramu, a nasze nowoczesne pojazdy zapewniają komfort i bezpieczeństwo podczas każdej
                        lekcji. Stawiamy na indywidualne podejście do każdego kursanta, aby w pełni wykorzystać jego
                        potencjał i dostosować metody nauczania do jego potrzeb.</p>


                </div>
                <Image
                    src="/images/mainbanner.webp"
                    alt="Nauka jazdy"
                    className="rounded-xl shadow-lg object-cover" 
                    layout="responsive"
                    width={300} 
                    height={900}  
                />
            </section>
            </FadeInSection>

            <FadeInSection>
            <section className="bg-gray-50 py-16 min-h-[100vh] content-center">
                <div className="max-w-7xl mx-auto px-4 text-center">
                    <h2 className="text-3xl font-bold mb-10">Nasze Kursy</h2>

                    <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
                        <div className="bg-white p-6 rounded-xl shadow flex flex-col items-center text-center">
                            <BookOpenIcon className="h-10 w-10 text-lwro-500 mb-4"/>
                            <h3 className="font-bold text-xl mb-2">Kurs Podstawowy</h3>
                            <p className="text-sm text-gray-600 mb-4">
                                Dla początkujących, pełny zakres godzin i teorii.
                            </p>
                            <Link href="/course" className="text-lime-500 font-semibold hover:underline">
                                Dowiedz się więcej
                            </Link>
                        </div>

                        <div className="bg-white p-6 rounded-xl shadow flex flex-col items-center text-center">
                            <BoltIcon className="h-10 w-10 text-lwro-500 mb-4"/>
                            <h3 className="font-bold text-xl mb-2">Kurs Ekspresowy</h3>
                            <p className="text-sm text-gray-600 mb-4">
                                Intensywny kurs dla osób chcących zdobyć prawo jazdy szybciej.
                            </p>
                            <Link href="/course" className="text-lime-500 font-semibold hover:underline">
                                Dowiedz się więcej
                            </Link>
                        </div>

                        <div className="bg-white p-6 rounded-xl shadow flex flex-col items-center text-center">
                            <ClockIcon className="h-10 w-10 text-lwro-500 mb-4"/>
                            <h3 className="font-bold text-xl mb-2">Dodatkowe godziny</h3>
                            <p className="text-sm text-gray-600 mb-4">
                                Dla osób potrzebujących dodatkowych jazd przed egzaminem.
                            </p>
                            <Link href="/course" className="text-lime-500 font-semibold hover:underline">
                                Dowiedz się więcej
                            </Link>
                        </div>
                    </div>
                </div>
            </section>
            </FadeInSection>
            <FadeInSection>
            <section className="max-w-7xl mx-auto px-4 py-16">
                <h2 className="text-3xl font-bold text-center mb-10">Co mówią nasi kursanci?</h2>
                <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
                    <div className="bg-white p-6 rounded-xl shadow">
                        <p className="italic">&quot;Dzięki profesjonalnemu podejściu i świetnej atmosferze udało mi się zdać egzamin za pierwszym razem! Jeśli ktoś szuka szkoły, w której naprawdę dobrze przygotują do jazdy, to nie ma lepszego wyboru! Polecam instruktora Łukasza&quot;</p>
                        <p className="mt-4 font-semibold">Agata R.</p>
                    </div>
                    <div className="bg-white p-6 rounded-xl shadow">
                        <p className="italic">&quot;Zdecydowanie jedna z najlepszych szkół jazdy we Wrocławiu. Zawsze miła atmosfera, bardzo spoko terminy, chłopaki zawsze się dopasowują pod kursanta i do tego bardzo duży profesjonalizm&quot;</p>
                        <p className="mt-4 font-semibold">Ola P.</p>
                    </div>
                    <div className="bg-white p-6 rounded-xl shadow">
                        <p className="italic">&quot;Polecam tą szkołę jazdy. Wszystko było na najwyższym poziomie , świetna organizacja i profesjonalny instruktor Czarek. Egzamin zdany za pierwszym razem . Jeśli ktoś szuka szkół jazdy gdzie faktycznie można nauczyć się jeździć w komfortowej atmosferze to miejsce będzie idealnym wybore&quot;</p>
                        <p className="mt-4 font-semibold">Wojciech P.</p>
                    </div>
                </div>
            </section>
            </FadeInSection>
            <CookieBanner/>
            <Footer/>
        </main>

        {/* --- DODAJ TE DWA SKRYPTY TUTAJ --- */}
        <Script
            strategy="afterInteractive"
            src="https://www.googletagmanager.com/gtag/js?id=AW-16570063009"
        />
        <Script id="google-analytics-config" strategy="afterInteractive">
            {`
                window.dataLayer = window.dataLayer || [];
                function gtag(){dataLayer.push(arguments);}
                gtag('js', new Date());
                gtag('config', 'AW-16570063009');
            `}
        </Script>
        </>
    )
}