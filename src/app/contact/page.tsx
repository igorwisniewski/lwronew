'use client';

import {
    MapPinIcon,
    PhoneIcon,
    EnvelopeIcon,
    BuildingLibraryIcon,
} from '@heroicons/react/24/solid';
import Footer from "@/comps/footer";
import NavDefault from "@/comps/nav";
import Head from "next/head";
import { useRef } from "react";
import Script from 'next/script';

declare global {
    interface Window {
        gtag?: (...args: unknown[]) => void;
    }
}

const KontaktSection = () => {
    const formRef = useRef<HTMLFormElement>(null);

    // ZMIANA: Zaktualizowana funkcja handleSubmit
    const handleSubmit = (e: React.FormEvent<HTMLFormElement>) => {
        // 1. Zapobiegamy domyślnej wysyłce formularza, aby ją opóźnić
        e.preventDefault();

        // 2. Definiujemy funkcję zwrotną (callback), która fizycznie wyśle formularz
        const callback = () => {
            if (formRef.current) {
                formRef.current.submit();
            }
        };

        // 3. Sprawdzamy, czy funkcja gtag istnieje
        if (typeof window.gtag === 'function') {
            // Wysyłamy zdarzenie do Google z prośbą o uruchomienie callbacku po zakończeniu
            window.gtag('event', 'ads_conversion_Contact_1', {
                'event_callback': callback,
                'event_timeout': 2000, // Czas awaryjny - jeśli Google nie odpowie w 2s, formularz i tak się wyśle
            });
        } else {
            // Jeśli z jakiegoś powodu gtag się nie załadował, od razu wysyłamy formularz
            callback();
        }
    };

    return (
        <>
            <Head>
                <title>Kontakt | LWRO</title>
            </Head>

            <Script
                strategy="afterInteractive"
                src="https://www.googletagmanager.com/gtag/js?id=AW-16570063009"
            />
            <Script id="gtag-init" strategy="afterInteractive">
                {`
                    window.dataLayer = window.dataLayer || [];
                    function gtag(){dataLayer.push(arguments);}
                    gtag('js', new Date());
                    gtag('config', 'AW-16570063009');
                `}
            </Script>

            <main>
                <NavDefault />
                <section className="bg-gray-50 py-20 min-h-[100vh] mt-10">
                    <div className="max-w-7xl mx-auto px-4">
                        <div className="text-center mb-12">
                            <h2 className="text-4xl font-bold">Skontaktuj się z nami</h2>
                            <p className="text-gray-600 mt-2">Masz pytania dotyczące kursów? Napisz do nas!</p>
                        </div>

                        <div className="grid md:grid-cols-2 gap-8 ">
                            <div className="bg-white p-6 rounded-xl shadow space-y-4 content-center">
                                {/* ... dane kontaktowe bez zmian ... */}
                                <div className="flex items-start gap-4">
                                    <MapPinIcon className="h-6 w-6 text-lwro-500" />
                                    <p>Aleksandra Ostrowskiego 9/201, 53-238 Wrocław</p>
                                </div>
                                <div className="flex items-start gap-4">
                                    <PhoneIcon className="h-6 w-6 text-lwro-500" />
                                    <p>+48 787 222 001</p>
                                </div>
                                <div className="flex items-start gap-4">
                                    <EnvelopeIcon className="h-6 w-6 text-lwro-500" />
                                    <p>kontakt@lwro.pl</p>
                                </div>
                                <div className="flex items-start gap-4">
                                    <BuildingLibraryIcon className="h-6 w-6 text-lwro-500" />
                                    <p>Numer Rachunku Bankowego: PL 55 1090 2415 0000 0001 5612 5537</p>
                                </div>
                            </div>

                            {/* ZMIANA: Atrybut onSubmit jest teraz przekazywany bez opakowania w funkcję anonimową */}
                            <form
                                ref={formRef}
                                className="bg-white p-6 rounded-xl shadow space-y-4"
                                action="https://formspree.io/f/xblgngnd"
                                method="POST"
                                onSubmit={handleSubmit}
                            >
                                {/* ... pola formularza bez zmian ... */}
                                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                                    <input
                                        type="text"
                                        name="name"
                                        placeholder="Imię"
                                        className="w-full border rounded-md px-4 py-2"
                                    />
                                    <input
                                        type="text"
                                        name="surname"
                                        placeholder="Nazwisko"
                                        className="w-full border rounded-md px-4 py-2"
                                    />
                                </div>
                                <input
                                    type="email"
                                    name="email"
                                    placeholder="Email"
                                    className="w-full border rounded-md px-4 py-2"
                                />
                                <input
                                    type="tel"
                                    name="phone"
                                    placeholder="Telefon"
                                    className="w-full border rounded-md px-4 py-2"
                                />
                                <textarea
                                    name="message"
                                    placeholder="Wiadomość"
                                    className="w-full border rounded-md px-4 py-2"
                                />
                                <button
                                    type="submit"
                                    className="w-full bg-lwro-500 hover:bg-white hover:text-lwro-500 font-semibold py-2 px-4 rounded-md transition"
                                >
                                    Wyślij wiadomość
                                </button>
                            </form>
                        </div>

                        <div className="mt-16">
                            <div className="h-96 w-full bg-gray-300 rounded-xl flex items-center justify-center text-gray-600">
                                <iframe
                                    src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d2505.7086362802247!2d16.9735737769508!3d51.09538444071839!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x470fc175755a3df1%3A0x273c2fadd40476eb!2sLWRO!5e0!3m2!1spl!2spl!4v1745079379942!5m2!1spl!2spl"
                                    className="h-96 w-full rounded-xl"
                                    style={{ border: "0" }}
                                    loading="lazy"
                                    referrerPolicy="no-referrer-when-downgrade"
                                ></iframe>
                            </div>
                        </div>
                    </div>
                </section>
                <Footer />
            </main>
        </>
    );
};

export default KontaktSection;
