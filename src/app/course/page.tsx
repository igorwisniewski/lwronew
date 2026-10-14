'use client'
import { AcademicCapIcon } from '@heroicons/react/24/solid';
import { useEffect, useState } from 'react';
import NavDefault from "@/comps/nav";
import Footer from "@/comps/footer";

const packages = [
    {
        name: "Kurs na prawo jazdy kategorii B",
        price: "4499zł",
        features: ["30 godzin wykładów", "30 godzin zajęć praktycznych", "Możliwość płatności w ratach", "Egzamin wewnętrzny praktyczny i teoretyczny"],
        highlighted: true,
    },
    {
        name: "Kurs poranny na prawo jazdy kat. B",
        price: "4299zł",
        features: ["Jazdy do godziny 12:00", "30 godzin wykładów", "30 godzin zajęć praktycznych", "Możliwość płatności w ratach", "Egzamin wewnętrzny praktyczny i teoretyczny"],
        highlighted: true,
    },
    {
        name: "Kurs przyspieszony na prawo jazdy kat. B",
        price: "5699zł",
        features: ["30 godzin wykładów", "30 godzin zajęć praktycznych", "Możliwość płatności w ratach", "Egzamin wewnętrzny praktyczny i teoretyczny"],
        highlighted: true,
    },
    {
        name: "Kurs na prawo jazdy w języku angielskim",
        price: "5499zł",
        features: ["Zajęcia prowadzone w języku angielskim", "30 godzin wykładów", "30 godzin zajęć praktycznych", "Możliwość płatności w ratach", "Egzamin wewnętrzny praktyczny i teoretyczny"],
        highlighted: true,
    },
    {
        name: "Dodatkowe godziny dla naszych kursantów",
        price: "140zł",
        features: ["Cena za jedną godzinę"],
    },
    {
        name: "Dodatkowe godziny dla kursantów spoza szkoły",
        price: "160zł",
        features: ["Cena za jedną godzinę"],
    },
];

const KursySection = () => {
    // Poprawione typowanie: tablica obiektów Date
    const [dates, setDates] = useState<Date[]>([]);

    useEffect(() => {
        const today = new Date();
        const currentYear = today.getFullYear();
        
        // USTAWIENIE DATY STARTOWEJ: 23 lutego bieżącego roku
        // Miesiące w JS są indeksowane od 0 (0 = styczeń, 1 = luty)
        const startDate = new Date(currentYear, 1, 23); 

        const datesArray: Date[] = [];
        const tempDate = new Date(startDate);

        // Pętla generująca daty. 
        // Jeśli chcesz wypisać wszystkie do końca roku, zmień warunek pętli na: 
        // while (tempDate.getFullYear() === currentYear)
        // Obecnie: szuka 3 najbliższych terminów.
        
        while (datesArray.length < 3) {
            
            // Logika: Jeśli wyliczona data (tempDate) jest dzisiaj lub w przyszłości -> dodaj do listy
            // Jeśli jest w przeszłości -> pomiń i dodaj 14 dni, aż trafisz na przyszłą datę
            
            if (tempDate >= today) {
                datesArray.push(new Date(tempDate));
            } else {
                // Opcjonalnie: Jeśli dzisiaj jest np. maj, a my zaczynamy pętlę od lutego,
                // ten warunek `else` jest pusty, po prostu data się inkrementuje poniżej
                // i pętla kręci się tak długo, aż znajdzie aktualny termin.
            }

            // Dodaj 14 dni do aktualnej daty w pętli
            tempDate.setDate(tempDate.getDate() + 14);

            // Zabezpieczenie (break), żeby nie wyszło poza następny rok w przypadku błędu
            if (tempDate.getFullYear() > currentYear + 1) break;
        }

        setDates(datesArray);
    }, []);

    return (
        <>            
     
            <main>
                <NavDefault/>
                <section className="bg-white py-20 mt-10 px-8">
                    <div className="text-center mb-12">
                        <h2 className="text-4xl font-bold">Wybierz idealny kurs jazdy</h2>
                        <p className="text-gray-600 mt-2">
                            Pakiety dostosowane do Twoich potrzeb i budżetu
                        </p>
                    </div>

                    <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6 max-w-screen-xl mx-auto">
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
                                    {/* Usunięto @ts-expect-error, bo teraz dates jest poprawnie otypowane */}
                                    {date.toLocaleDateString("pl-PL", {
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
            </main>
        </>
    );
};

export default KursySection;
