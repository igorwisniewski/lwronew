'use client'
import { AcademicCapIcon } from '@heroicons/react/24/solid';
import { useEffect, useState } from 'react';
import NavDefault from "@/comps/nav";
import Footer from "@/comps/footer";
import Head from "next/head";

const packages = [
    {
        name: "Dodatkowe godziny",
        price: "140zł",
        features: [" Cena za jedną godzinę "],
    },
    {
        name: "Kurs na prawo jazdy kategorii B",
        price: "3999zł ",
        features: ["30 godzin wykładów", "30 godzin zajęć praktycznych", "Możliwość płatności w ratach","egzamin wewnętrzny praktyczny i teroretyczny"],
        highlighted: true,
    },
    {
        name: "Kurs przyspieszony na prawo jazdy kat. B",
        price: "4999zł",
        features: ["30 godzin wykładów", "30 godzin zajęć praktycznych", "Możliwość płatności w ratach","egzamin wewnętrzny praktyczny i teroretyczny"],
        highlighted: true,
    },
    {
        name: "Dodatkowe godziny dla naszych kursantów",
        price: "120zł",
        features: [" Cena za jedną godzinę "],
    },
];

const KursySection = () => {
    const [dates, setDates] = useState([]);
    useEffect(() => {
        const startDate = new Date("2024-04-28");
        const today = new Date();
        const datesArray: Date[] = [];

        const tempDate = new Date(startDate); // kopia, by nie modyfikować oryginalnego obiektu

        while (datesArray.length < 3) {
            if (tempDate >= today) {
                const adjustedDate = new Date(tempDate);
                if (adjustedDate.getDay() === 0) { // 0 = niedziela
                    adjustedDate.setDate(adjustedDate.getDate() + 1); // przesuń na poniedziałek
                }
                datesArray.push(adjustedDate);
            }
            tempDate.setDate(tempDate.getDate() + 14);
        }
        // @ts-expect-error zwykle

        setDates(datesArray);
    }, []);

    return (
        <>            <Head>
            <title>Kursy | LWRO</title>

        </Head>
        <main>
            <NavDefault/>
            <section className="bg-gray-50 py-20 mt-10">
                <div className="text-center mb-12">
                    <h2 className="text-4xl font-bold">Wybierz idealny kurs jazdy</h2>
                    <p className="text-gray-600 mt-2">
                        Pakiety dostosowane do Twoich potrzeb i budżetu
                    </p>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-4 gap-8 max-w-3/4 mx-auto px-4">
                    {packages.map((pkg) => (
                        <div
                            key={pkg.name}
                            className={`p-6 rounded-xl shadow-lg text-center flex flex-col items-center ${
                                pkg.highlighted ? "bg-lwro-600 text-white" : "bg-white"
                            }`}
                        >
                            <AcademicCapIcon
                                className={`h-10 w-10 mb-4 ${pkg.highlighted ? "text-white" : "text-lwro-600"}`}/>
                            <h3 className="text-2xl font-bold mb-2">{pkg.name}</h3>
                            <p className="text-3xl font-semibold mb-4">{pkg.price}<span
                                className="text-base font-normal"> </span></p>
                            <ul className="mb-6 space-y-2 text-sm">
                                {pkg.features.map((feature) => (
                                    <li key={feature}>✓ {feature}</li>
                                ))}
                            </ul>

                        </div>
                    ))}
                </div>

                <div className="max-w-4xl mx-auto mt-16 text-center">
                    <h3 className="text-2xl font-bold mb-4">Najbliższe terminy kursów</h3>
                    <ul className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-4 text-gray-700">
                        {dates.map((date, i) => (
                            <li
                                key={i}
                                className="bg-white rounded-lg shadow p-4 font-medium"
                            >

                                {// @ts-expect-error zwykle

                                    date.toLocaleDateString("pl-PL", {
                                        weekday: "long",
                                        year: "numeric",
                                        month: "long",
                                        day: "numeric",
                                    })}
                            </li>
                        ))}
                    </ul>
                </div>
            </section>
            <Footer/>
        </main></>
    );
};

export default KursySection;
