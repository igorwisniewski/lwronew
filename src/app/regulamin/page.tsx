import Footer from "@/comps/footer";
import NavDefault from "@/comps/nav";

export default function RegulaminPage() {
    return (
        <main>
            <NavDefault />
            <section className="max-w-4xl mx-auto px-4 py-16 mt-10">
                <h1 className="text-3xl font-bold mb-6">REGULAMIN USŁUGI ONLINE</h1>
                <p className="font-semibold text-lg mb-2">„Lwro Łukasz Wiśniewski&quot;</p>
                <div className="text-sm text-gray-600 mb-8 border-b pb-4">
                    <p>Obowiązuje od: 20.03.2026</p>
                    <p>Wersja: 1.0</p>
                </div>

                <div className="space-y-12">
                    <section>
                        <h2 className="text-xl font-bold mb-4 border-l-4 border-lwro-500 pl-4 py-1">§ 1. POSTANOWIENIA OGÓLNE</h2>
                        <ol className="list-decimal pl-6 space-y-3">
                            <li>Niniejszy Regulamin określa zasady korzystania z usługi online dostępnego pod adresem <a href="https://lwro.pl" className="text-lwro-600 hover:underline">https://lwro.pl</a> (dalej: „Sklep&quot;), zasady zawierania umów sprzedaży za pośrednictwem Sklepu oraz prawa i obowiązki Sprzedawcy i Klientów.</li>
                            <li>Właścicielem i operatorem Sklepu jest:
                                <ul className="mt-2 space-y-1 font-medium">
                                    <li>Firma: Lwro Łukasz Wiśniewski</li>
                                    <li>Adres: Szczepińska 6 lok. 43, 53-655 Wrocław, woj. dolnośląskie</li>
                                    <li>NIP: 7642355990</li>
                                    <li>REGON: 369546240</li>
                                    <li>E-mail: kontakt@lwro.pl</li>
                                    <li className="font-normal italic">(dalej: „Sprzedawca&quot;)</li>
                                </ul>
                            </li>
                            <li>Sklep prowadzi sprzedaż za pośrednictwem sieci Internet. Informacje zamieszczone na stronach Sklepu nie stanowią oferty w rozumieniu art. 66 Kodeksu cywilnego, lecz zaproszenie do zawarcia umowy (art. 71 k.c.).</li>
                            <li>Do korzystania ze Sklepu niezbędne jest urządzenie z dostępem do Internetu oraz przeglądarka internetowa obsługująca JavaScript i pliki cookies. Sprzedawca nie ponosi odpowiedzialności za problemy techniczne wynikające z konfiguracji sprzętu Klienta.</li>
                            <li>Regulamin jest dostępny w języku polskim pod adresem <a href="https://lwro.pl/regulamin" className="text-lwro-600 hover:underline">https://lwro.pl/regulamin</a>.</li>
                            <li>Sprzedawca zastrzega sobie prawo do zmiany Regulaminu. O każdej zmianie Klienci posiadający konto zostaną powiadomieni drogą elektroniczną z 14-dniowym wyprzedzeniem. Zmiany nie dotyczą umów zawartych przed ich wprowadzeniem.</li>
                        </ol>
                    </section>

                    <section>
                        <h2 className="text-xl font-bold mb-4 border-l-4 border-lwro-500 pl-4 py-1">§ 2. DEFINICJE</h2>
                        <div className="space-y-3">
                            <p><strong>Sklep</strong> — Usługi online prowadzony przez Sprzedawcę w sieci Internet pod adresem <a href="https://lwro.pl" className="text-lwro-600 hover:underline">https://lwro.pl</a>.</p>
                            <p><strong>Sprzedawca</strong> — Lwro Łukasz Wiśniewski — właściciel i operator Sklepu.</p>
                            <p><strong>Klient</strong> — osoba fizyczna posiadająca pełną zdolność do czynności prawnych, osoba prawna lub jednostka organizacyjna nieposiadająca osobowości prawnej, która złożyła lub zamierza złożyć Zamówienie w Sklepie.</p>
                            <p><strong>Konsument</strong> — Klient będący osobą fizyczną dokonujący zakupu niezwiązanego bezpośrednio z jego działalnością gospodarczą lub zawodową (art. 22¹ k.c.).</p>
                            <p><strong>Przedsiębiorca na prawach konsumenta</strong> — osoba fizyczna prowadząca jednoosobową działalność gospodarczą, która zawiera umowę bezpośrednio związaną z jej działalnością, lecz nieposiadającą dla niej charakteru zawodowego (art. 38a ustawy o prawach konsumenta).</p>
                            <p><strong>Zamówienie</strong> — oświadczenie woli Klienta zmierzające bezpośrednio do zawarcia umowy sprzedaży produktu ze Sprzedawcą za pośrednictwem Sklepu.</p>
                            <p><strong>Umowa sprzedaży</strong> — umowa sprzedaży produktu zawierana albo zawarta między Klientem a Sprzedawcą za pośrednictwem Sklepu internetowego.</p>
                            <p><strong>Produkt</strong> — dostępny w Sklepie towar lub usługa będący przedmiotem umowy sprzedaży między Klientem a Sprzedawcą.</p>
                            <p><strong>Koszyk</strong> — element oprogramowania Sklepu, w którym widoczne są wybrane przez Klienta Produkty do zakupu, umożliwiający ustalenie i modyfikację danych Zamówienia.</p>
                            <p><strong>Konto</strong> — indywidualny panel administracyjny Klienta uruchomiony po zarejestrowaniu i zalogowaniu w Sklepie.</p>
                            <p><strong>Regulamin</strong> — niniejszy regulamin Sklepu dostępny pod adresem <a href="https://lwro.pl/regulamin" className="text-lwro-600 hover:underline">https://lwro.pl/regulamin</a> (dalej: „Regulamin&quot;).</p>
                        </div>
                    </section>

                    <section>
                        <h2 className="text-xl font-bold mb-4 border-l-4 border-lwro-500 pl-4 py-1">§ 3. REJESTRACJA I KONTO UŻYTKOWNIKA</h2>
                        <ol className="list-decimal pl-6 space-y-3">
                            <li>Klient może korzystać ze Sklepu bez zakładania konta lub zarejestrować się i korzystać z Konta.</li>
                            <li>Rejestracja Konta jest dobrowolna i bezpłatna. Wymaga:
                                <ul className="list-disc pl-6 mt-1">
                                    <li>podania adresu e-mail i hasła;</li>
                                    <li>zaakceptowania Regulaminu;</li>
                                    <li>potwierdzenia rejestracji kliknięciem w link aktywacyjny wysłany e-mailem.</li>
                                </ul>
                            </li>
                            <li>Klient zobowiązany jest do zachowania hasła w poufności i nieudostępniania go osobom trzecim.</li>
                            <li>Klient może w każdej chwili usunąć Konto poprzez zgłoszenie żądania na adres <a href="mailto:kontakt@lwro.pl" className="text-lwro-600 hover:underline">kontakt@lwro.pl</a>. Usunięcie Konta nie wpływa na złożone i zrealizowane Zamówienia.</li>
                            <li>Sprzedawca uprawniony jest do usunięcia Konta w przypadku naruszenia przez Klienta postanowień Regulaminu.</li>
                        </ol>
                    </section>

                    <section>
                        <h2 className="text-xl font-bold mb-4 border-l-4 border-lwro-500 pl-4 py-1">§ 4. WARUNKI I ZASADY SKŁADANIA ZAMÓWIEŃ</h2>
                        <ol className="list-decimal pl-6 space-y-3">
                            <li>Zamówienia można składać przez całą dobę, 7 dni w tygodniu, przez cały rok.</li>
                            <li>Procedura złożenia Zamówienia:
                                <ul className="list-disc pl-6 mt-1">
                                    <li>wybór Produktu i kliknięcie „Dodaj do koszyka&quot;;</li>
                                    <li>przejście do Koszyka i weryfikacja wybranych Produktów;</li>
                                    <li>wypełnienie formularza zamówienia (dane adresowe, wybór dostawy i płatności);</li>
                                    <li>zaakceptowanie Regulaminu i kliknięcie przycisku „Zamów i zapłać&quot; — co stanowi złożenie oferty zawarcia umowy sprzedaży;</li>
                                    <li>dokonanie płatności.</li>
                                </ul>
                            </li>
                            <li>Po złożeniu Zamówienia Klient otrzymuje na podany adres e-mail potwierdzenie jego przyjęcia. Umowa sprzedaży zostaje zawarta z chwilą przesłania przez Sprzedawcę potwierdzenia przyjęcia Zamówienia do realizacji.</li>
                            <li>W przypadku braku możliwości realizacji Zamówienia (np. brak towaru na stanie) Sprzedawca niezwłocznie informuje Klienta e-mailem i proponuje rozwiązanie alternatywne lub dokonuje zwrotu płatności.</li>
                            <li>Sprzedawca zastrzega sobie prawo do weryfikacji Zamówień budzących wątpliwości co do ich autentyczności.</li>
                            <li>Ceny Produktów podane w Sklepie są cenami brutto (zawierają podatek VAT) i wyrażone są w polskich złotych (PLN). Cena wiążąca Klienta to cena obowiązująca w chwili złożenia Zamówienia.</li>
                        </ol>
                    </section>

                    <section>
                        <h2 className="text-xl font-bold mb-4 border-l-4 border-lwro-500 pl-4 py-1">§ 5. PŁATNOŚCI</h2>
                        <ol className="list-decimal pl-6 space-y-3">
                            <li>Sprzedawca udostępnia następujące metody płatności: Przelew bankowy, BLIK, Karta płatnicza.</li>
                            <li>W przypadku wyboru przelewu bankowego Klient zobowiązany jest do dokonania wpłaty w terminie 3 dni roboczych od daty złożenia Zamówienia. Po upływie tego terminu Zamówienie może zostać anulowane.</li>
                            <li>Płatności elektroniczne obsługiwane są przez zewnętrznego operatora płatności. Administratorem danych dotyczących transakcji jest odpowiednio operator systemu płatności. Sprzedawca nie przechowuje danych kart płatniczych.</li>
                            <li>Sprzedawca wystawia dokument sprzedaży (paragon lub fakturę VAT na życzenie) na dane podane przy składaniu Zamówienia. Fakturę VAT wystawia się na wyraźne żądanie Klienta zgłoszone najpóźniej w chwili złożenia Zamówienia.</li>
                        </ol>
                    </section>

                    <section>
                        <h2 className="text-xl font-bold mb-4 border-l-4 border-lwro-500 pl-4 py-1">§ 6. DOSTAWA I REALIZACJA ZAMÓWIENIA</h2>
                        <ol className="list-decimal pl-6 space-y-3">
                            <li>Dostawa Produktów odbywa się na terenie Rzeczypospolitej Polskiej.</li>
                            <li>Dostępne metody dostawy są wskazywane w procesie składania zamówienia.</li>
                            <li>Termin realizacji Zamówienia wynosi 1–2 dni robocze od dnia potwierdzenia przyjęcia Zamówienia i zaksięgowania płatności (lub od złożenia Zamówienia w przypadku płatności przy odbiorze).</li>
                            <li>Koszty dostawy są wskazane w Koszyku przed złożeniem Zamówienia. Sprzedawca może ustalić próg wartości Zamówienia, powyżej którego dostawa jest bezpłatna.</li>
                            <li>Klient zobowiązany jest do odbioru przesyłki. W przypadku nieodebrania przesyłki koszty ponownej wysyłki ponosi Klient.</li>
                            <li>Przy odbiorze przesyłki Klient powinien sprawdzić jej stan. W przypadku stwierdzenia uszkodzeń lub niekompletności Klient powinien sporządzić protokół szkody w obecności kuriera i niezwłocznie poinformować Sprzedawcę.</li>
                        </ol>
                    </section>

                    <section>
                        <h2 className="text-xl font-bold mb-4 border-l-4 border-lwro-500 pl-4 py-1">§ 7. PRAWO ODSTĄPIENIA OD UMOWY (ZWROTY)</h2>
                        <ol className="list-decimal pl-6 space-y-3">
                            <li>Konsument oraz Przedsiębiorca na prawach konsumenta mają prawo odstąpić od umowy zawartej na odległość w terminie 14 dni bez podawania przyczyny i bez ponoszenia kosztów (z zastrzeżeniem ust. 7).</li>
                            <li>Termin do odstąpienia od umowy wygasa po upływie 14 dni od dnia, w którym Konsument wszedł w posiadanie towaru lub w którym osoba trzecia wskazana przez Konsumenta (inna niż przewoźnik) weszła w posiadanie towaru.</li>
                            <li>Aby skorzystać z prawa odstąpienia od umowy, Konsument musi poinformować Sprzedawcę o swojej decyzji w drodze jednoznacznego oświadczenia, np. poprzez:
                                <ul className="list-disc pl-6 mt-1">
                                    <li>wysłanie e-maila na adres: <a href="mailto:kontakt@lwro.pl" className="text-lwro-600 hover:underline">kontakt@lwro.pl</a>;</li>
                                    <li>wysłanie pisma pocztą na adres: Szczepińska 6 lok. 43, 53-655 Wrocław, woj. dolnośląskie;</li>
                                    <li>wypełnienie i odesłanie formularza odstąpienia od umowy (wzór poniżej lub dostępny w panelu konta).</li>
                                </ul>
                            </li>
                            <li>Aby zachować termin do odstąpienia od umowy, wystarczy, że Konsument wyśle informację dotyczącą wykonania przysługującego mu prawa odstąpienia od umowy przed upływem terminu do odstąpienia od umowy.</li>
                            <li>W przypadku odstąpienia od umowy Sprzedawca zwraca Konsumentowi wszystkie otrzymane od niego płatności, w tym koszty dostarczenia towaru (z wyjątkiem dodatkowych kosztów wynikających z wybranego przez Konsumenta sposobu dostarczenia innego niż najtańszy zwykły sposób dostarczenia oferowany przez Sprzedawcę), niezwłocznie, a w każdym przypadku nie później niż 14 dni od dnia, w którym Sprzedawca został poinformowany o decyzji Konsumenta o wykonaniu prawa odstąpienia od umowy.</li>
                            <li>Zwrot płatności zostanie dokonany przy użyciu takich samych sposobów płatności, jakie zostały użyte przez Konsumenta, chyba że Konsument wyraźnie zgodził się na inne rozwiązanie. Sprzedawca może wstrzymać się ze zwrotem płatności do czasu otrzymania Produktu lub do czasu dostarczenia dowodu jego odesłania.</li>
                            <li>Konsument ponosi bezpośrednie koszty zwrotu towaru. Konsument odpowiada za zmniejszenie wartości towaru wynikające z korzystania z niego w sposób wykraczający poza konieczny do stwierdzenia charakteru, cech i funkcjonowania towaru.</li>
                            <li>Prawo odstąpienia od umowy NIE przysługuje w odniesieniu do umów:
                                <ul className="list-disc pl-6 mt-1">
                                    <li>o świadczenie usług, jeżeli Sprzedawca wykonał w pełni usługę za wyraźną zgodą Konsumenta, który został poinformowany przed rozpoczęciem świadczenia, że po spełnieniu świadczenia utraci prawo odstąpienia od umowy;</li>
                                    <li>w których przedmiotem świadczenia jest rzecz nieprefabrykowana, wyprodukowana według specyfikacji Konsumenta;</li>
                                    <li>w których przedmiotem świadczenia jest rzecz ulegająca szybkiemu zepsuciu lub mająca krótki termin przydatności do użycia;</li>
                                    <li>w których przedmiotem świadczenia jest rzecz dostarczana w zapieczętowanym opakowaniu, której po otwarciu opakowania nie można zwrócić ze względu na ochronę zdrowia lub ze względów higienicznych;</li>
                                    <li>o dostarczanie treści cyfrowych, które nie są zapisane na nośniku materialnym, jeżeli spełnianie świadczenia rozpoczęło się za wyraźną zgodą Konsumenta przed upływem terminu do odstąpienia od umowy i po poinformowaniu przez Sprzedawcę o utracie prawa odstąpienia od umowy.</li>
                                </ul>
                            </li>
                        </ol>

                        <div className="mt-8 p-6 bg-gray-50 rounded-lg border">
                            <h3 className="font-bold mb-4 uppercase text-sm tracking-wide">WZÓR FORMULARZA ODSTĄPIENIA OD UMOWY</h3>
                            <p className="text-sm italic mb-4">(formularz ten należy wypełnić i odesłać tylko w przypadku chęci odstąpienia od umowy)</p>
                            <div className="text-sm space-y-2">
                                <p><strong>Adresat:</strong> Lwro Łukasz Wiśniewski, Szczepińska 6 lok. 43, 53-655 Wrocław, woj. dolnośląskie, e-mail: <a href="mailto:kontakt@lwro.pl" className="text-lwro-600 hover:underline">kontakt@lwro.pl</a></p>
                                <p>Ja/My(*) niniejszym informuję/informujemy(*) o moim/naszym(*) odstąpieniu od umowy sprzedaży następujących towarów(*)/o świadczenie następującej usługi(*)</p>
                                <p>Data zawarcia umowy(*)/odbioru(*)</p>
                                <p>Imię i nazwisko Konsumenta(-ów)</p>
                                <p>Adres Konsumenta(-ów)</p>
                                <p className="pt-4">Podpis Konsumenta(-ów) (tylko jeżeli formularz jest przesyłany w wersji papierowej)</p>
                                <p>Data</p>
                                <p className="text-xs pt-2">(*) Niepotrzebne skreślić</p>
                            </div>
                        </div>
                    </section>

                    <section>
                        <h2 className="text-xl font-bold mb-4 border-l-4 border-lwro-500 pl-4 py-1">§ 8. REKLAMACJE I RĘKOJMIA</h2>
                        <ol className="list-decimal pl-6 space-y-3">
                            <li>Sprzedawca odpowiada wobec Konsumenta z tytułu rękojmi za wady fizyczne i prawne towaru na zasadach określonych w art. 556–576 Kodeksu cywilnego oraz przepisach ustawy o prawach konsumenta.</li>
                            <li>Sprzedawca jest odpowiedzialny z tytułu rękojmi, jeżeli wada fizyczna zostanie stwierdzona przed upływem dwóch lat od dnia wydania towaru Konsumentowi. Roszczenie o usunięcie wady lub wymianę towaru przedawnia się z upływem roku.</li>
                            <li>Konsument może żądać:
                                <ul className="list-disc pl-6 mt-1">
                                    <li>usunięcia wady (naprawy);</li>
                                    <li>wymiany towaru na nowy;</li>
                                    <li>obniżenia ceny;</li>
                                    <li>odstąpienia od umowy — jeżeli wada jest istotna lub Sprzedawca nie może usunąć wady albo wymienić towaru w odpowiednim czasie.</li>
                                </ul>
                            </li>
                            <li>Reklamację należy zgłosić:
                                <ul className="list-disc pl-6 mt-1">
                                    <li>drogą e-mail na adres: <a href="mailto:kontakt@lwro.pl" className="text-lwro-600 hover:underline">kontakt@lwro.pl</a>;</li>
                                    <li>pisemnie na adres: Szczepińska 6 lok. 43, 53-655 Wrocław, woj. dolnośląskie.</li>
                                </ul>
                            </li>
                            <li>Zgłoszenie reklamacyjne powinno zawierać: dane kontaktowe Klienta, numer Zamówienia, opis wady i datę jej stwierdzenia oraz żądanie Klienta (naprawa, wymiana, zwrot, obniżenie ceny).</li>
                            <li>Sprzedawca rozpatruje reklamację w terminie 14 dni kalendarzowych od jej otrzymania. Brak odpowiedzi w tym terminie oznacza uznanie reklamacji.</li>
                            <li>Jeżeli Sprzedawca nie uwzględni reklamacji, Konsument może skorzystać z pozasądowych sposobów rozpatrywania reklamacji, w szczególności:
                                <ul className="list-disc pl-6 mt-1">
                                    <li>zwrócić się do stałego polubownego sądu konsumenckiego przy właściwym Wojewódzkim Inspektoracie Inspekcji Handlowej;</li>
                                    <li>skorzystać z platformy ODR (Online Dispute Resolution) dostępnej pod adresem: <a href="https://ec.europa.eu/consumers/odr/" className="text-lwro-600 hover:underline">https://ec.europa.eu/consumers/odr/</a></li>
                                    <li>skontaktować się z Rzecznikiem Konsumentów.</li>
                                </ul>
                            </li>
                        </ol>
                    </section>

                    <section>
                        <h2 className="text-xl font-bold mb-4 border-l-4 border-lwro-500 pl-4 py-1">§ 9. DANE OSOBOWE I OCHRONA PRYWATNOŚCI</h2>
                        <ol className="list-decimal pl-6 space-y-3">
                            <li>Administratorem danych osobowych Klientów jest Lwro Łukasz Wiśniewski z siedzibą pod adresem Szczepińska 6 lok. 43, 53-655 Wrocław, woj. dolnośląskie, e-mail: <a href="mailto:kontakt@lwro.pl" className="text-lwro-600 hover:underline">kontakt@lwro.pl</a>.</li>
                            <li>Dane osobowe Klientów przetwarzane są w celu realizacji Zamówień (podstawa prawna: art. 6 ust. 1 lit. b RODO — wykonanie umowy), wypełnienia obowiązków prawnych (lit. c), jak również w celach marketingowych — wyłącznie za zgodą Klienta (lit. a).</li>
                            <li>Dane osobowe mogą być przekazywane podmiotom przetwarzającym w imieniu Sprzedawcy (firmy kurierskie, operatorzy płatności, dostawcy oprogramowania), wyłącznie w zakresie niezbędnym do realizacji Zamówień.</li>
                            <li>Klientowi przysługują prawa: dostępu do danych, ich sprostowania, usunięcia, ograniczenia przetwarzania, przenoszenia oraz wniesienia sprzeciwu. Klient ma prawo wniesienia skargi do Prezesa Urzędu Ochrony Danych Osobowych (uodo.gov.pl).</li>
                            <li>Szczegółowe informacje na temat przetwarzania danych osobowych zawiera Polityka Prywatności dostępna pod adresem <a href="https://lwro.pl/privacy-policy" className="text-lwro-600 hover:underline">https://lwro.pl/privacy-policy</a>.</li>
                            <li>Sklep wykorzystuje pliki cookies w celu prawidłowego funkcjonowania, statystyk i personalizacji. Klient może zarządzać ustawieniami cookies w swojej przeglądarce internetowej.</li>
                        </ol>
                    </section>

                    <section>
                        <h2 className="text-xl font-bold mb-4 border-l-4 border-lwro-500 pl-4 py-1">§ 10. POSTANOWIENIA KOŃCOWE</h2>
                        <ol className="list-decimal pl-6 space-y-3">
                            <li>W sprawach nieuregulowanych niniejszym Regulaminem stosuje się przepisy prawa polskiego, w szczególności: Kodeksu cywilnego, ustawy z dnia 30 maja 2014 r. o prawach konsumenta (Dz.U. 2014 poz. 827 z późn. zm.) oraz ustawy z dnia 18 lipca 2002 r. o świadczeniu usług drogą elektroniczną (Dz.U. 2002 nr 144 poz. 1204 z późn. zm.).</li>
                            <li>Ewentualne spory między Sprzedawcą a Klientem niebędącym Konsumentem rozstrzyga sąd właściwy miejscowo dla siedziby Sprzedawcy. W przypadku sporów z Konsumentami właściwy jest sąd zgodny z przepisami Kodeksu postępowania cywilnego.</li>
                            <li>Jeżeli którekolwiek postanowienie Regulaminu zostanie uznane przez właściwy sąd za nieważne lub nieskuteczne, pozostałe postanowienia pozostają w mocy.</li>
                            <li>Regulamin wchodzi w życie z dniem jego opublikowania na stronie Sklepu, tj. 20.03.2026.</li>
                            <li>Aktualna wersja Regulaminu jest zawsze dostępna pod adresem <a href="https://lwro.pl/regulamin" className="text-lwro-600 hover:underline">https://lwro.pl/regulamin</a>.</li>
                        </ol>
                    </section>
                </div>

                <div className="mt-16 pt-8 border-t text-sm text-gray-500 text-center">
                    <p>Dokument wygenerowany 20.03.2026 | Lwro Łukasz Wiśniewski</p>
                    <p>Wygenerowano za pomocą narzędzia Studio Kalmus — studiokalmus.com</p>
                </div>
            </section>
            <Footer />
        </main>
    );
}
