// ANALIZY: tu dodajesz nowe wpisy (najnowsze mogą być w dowolnym miejscu, strona sama sortuje po dacie).
//
// Pola:
//   id          unikalny, tylko litery, cyfry i myślniki (np. "2026-10-20-zloto")
//   instrument  id z instrumenty.js (eurusd, gbpusd, usdjpy, usdpln, xauusd, xagusd, wti, nasdaq, sp500, dax, btcusd)
//   data        "RRRR-MM-DD"
//   interwal    np. "H4", "D1", "W1"
//   kierunek    "wzrostowy" | "spadkowy" | "neutralny"
//   tytul, lead krótki tytuł i jedno-dwuzdaniowe podsumowanie
//   poziomy     { cena: aktualna cena, opory: [...], wsparcia: [...] }
//   scenariusze [{ typ: "wzrostowy"|"spadkowy"|"neutralny", tekst: "..." }]
//   tresc       lista akapitów
//   zrodla      [{ nazwa, url }] źródła cen i poziomów
//   autor       podpis (domyślnie „Redakcja AnalizyRynku”, a dla ai: true „AI (Claude)”)
//   ai          true = analizę przygotowała AI
//   szkic       true = szkic AI czekający na akceptację (usuń pole po sprawdzeniu)
//   przyklad    true = wpis demonstracyjny
//   korektaWykresu { o: przesunięcie, od: "RRRR-MM-DD" (pierwsza świeca nowego kontraktu), opis, opis_en } gdy wykres pokazuje inny kontrakt niż analiza (ropa po zmianie kontraktu)
//   wynik       rozliczenie (uzupełnia AI albo autor): { status: "trafiona" | "nietrafiona" | "bez rozstrzygnięcia",
//               data: "RRRR-MM-DD", komentarz: "...", komentarz_en: "..." }. Brak pola = analiza w toku.
//   *_en        wersja angielska pól: tytul_en, lead_en, tresc_en, scenariusze[].tekst_en
//
// Analizy z 18 paź 2026 przygotowała AI na podstawie cen zamknięcia z 16 paź (bitcoin: 18 paź) i poziomów
// wskazywanych przez analityków w źródłach podanych przy każdym wpisie.
window.ANALIZY = [
  {
    id: "2027-01-01-sp500", instrument: "sp500", data: "2027-01-01", interwal: "D1",
    kierunek: "spadkowy", ai: true, szkic: true,
    tytul: "S&P 500 po czterech spadkach, celem 7 181", tytul_en: "S&P 500 after four declines, eyeing 7,181",
    lead: "S&P 500 zamknął rok na 7 265,61 (CNBC), po czterech sesjach spadków. Dopóki indeks nie zamknie się nad 7 366,67, bazą jest spadek do 7 181,06.",
    lead_en: "The S&P 500 closed the year at 7,265.61 (CNBC), after four sessions of losses. Unless the index closes above 7,366.67, a fall to 7,181.06 is the base case.",
    poziomy: { cena: 7265.61, opory: [7366.67, 7372.14], wsparcia: [7181.06, 7157.31] },
    scenariusze: [
      { typ: "spadkowy", tekst: "Bazowo spadek do 7 181,06 (minimum z 18 grudnia), a niżej do 7 157,31 (minimum z 9 grudnia).", tekst_en: "Base case: a fall to 7,181.06 (the 18 December low), and lower to 7,157.31 (the 9 December low)." },
      { typ: "wzrostowy", tekst: "Zamknięcie dnia powyżej 7 366,67 (maksimum z 21 grudnia) unieważnia scenariusz; wyżej oporem jest 7 372,14.", tekst_en: "A daily close above 7,366.67 (the 21 December high) invalidates the setup; higher resistance is 7,372.14." }
    ],
    tresc: [
      "Poprzednia analiza wzrostowa S&P 500 jest nietrafiona: 31 grudnia indeks zamknął się na 7 265,61, poniżej poziomu unieważnienia 7 301,82.",
      "Protokół Fed pokazał, że niemal wszyscy członkowie widzą potrzebę dalszych podwyżek stóp, a zwyżka ropy podsyca obawy o inflację; tracą spółki technologiczne (Trading Economics). Indeks leży pod średnimi 50- i 100-sesyjną (7 378 i 7 541), tuż nad 20-sesyjną (7 239).",
      "Cele 7 181,06 i 7 157,31 to minima z 18 i 9 grudnia (CNBC). Unieważnienie to maksimum 7 366,67 z 21 grudnia, a wyżej maksimum 7 372,14 z 4 grudnia."
    ],
    tresc_en: [
      "The previous bullish S&P 500 analysis missed: on 31 December the index closed at 7,265.61, below the 7,301.82 invalidation level.",
      "The Fed minutes showed almost all members see a need for further rate hikes, and the oil jump fuels inflation worries; tech stocks are falling (Trading Economics). The index is below the 50- and 100-session averages (7,378 and 7,541), just above the 20-session one (7,239).",
      "The 7,181.06 and 7,157.31 targets are the 18 and 9 December lows (CNBC). The invalidation is the 21 December high of 7,366.67, with the 4 December high of 7,372.14 above."
    ],
    zrodla: [
      { nazwa: "Trading Economics: giełda w USA (31 gru 2026)", url: "https://tradingeconomics.com/united-states/stock-market" },
      { nazwa: "CNBC: świece dzienne S&P 500 (maksima, minima i średnie z danych wykresów na stronie)", url: "https://www.cnbc.com/quotes/.SPX" }
    ]
  },
  {
    id: "2026-12-31-bitcoin", instrument: "btcusd", data: "2026-12-31", interwal: "D1",
    kierunek: "wzrostowy", ai: true, szkic: true,
    tytul: "Bitcoin powyżej 50 000, celem 53 528", tytul_en: "Bitcoin above 50,000, eyeing 53,528",
    lead: "Bitcoin zamknął 30 grudnia na 49 949 USD (Coinbase), a 31 grudnia przebił 51 000. Dopóki cena nie zamknie się pod 49 054, bazą jest wzrost do 53 527,6.",
    lead_en: "Bitcoin closed 30 December at $49,949 (Coinbase) and broke above 51,000 on 31 December. Unless the price closes below 49,054, a rise to 53,527.6 is the base case.",
    poziomy: { cena: 49949, opory: [53527.6, 59565.3], wsparcia: [49053.9, 48619.7] },
    scenariusze: [
      { typ: "wzrostowy", tekst: "Bazowo wzrost do 53 527,6 (maksimum z 4 grudnia), a wyżej do 59 565,3 (maksimum z 3 grudnia).", tekst_en: "Base case: a rise to 53,527.6 (the 4 December high), and higher to 59,565.3 (the 3 December high)." },
      { typ: "spadkowy", tekst: "Zamknięcie dnia poniżej 49 053,9 (minimum z 25 grudnia) unieważnia scenariusz; niżej wsparciem jest 48 619,7.", tekst_en: "A daily close below 49,053.9 (the 25 December low) invalidates the setup; lower support is 48,619.7." }
    ],
    tresc: [
      "Poprzednia analiza wzrostowa bitcoina trafiła: 31 grudnia cena doszła do 51 656,6, powyżej celu 50 681,3. Kolejny opór, maksimum 51 134,4 z 9 grudnia, został już przebity w tej samej sesji.",
      "Cena wyszła nad średnią 20-sesyjną (47 224), ale leży pod 50- i 100-sesyjną (54 013 i 67 689), więc szerszy trend wciąż jest spadkowy (Coinbase).",
      "Cele 53 527,6 i 59 565,3 to maksima z 4 i 3 grudnia (Coinbase). Unieważnienie to minimum 49 053,9 z 25 grudnia, a niżej minimum 48 619,7 z 26 grudnia."
    ],
    tresc_en: [
      "The previous bullish bitcoin analysis was a hit: on 31 December the price reached 51,656.6, above the 50,681.3 target. The next resistance, the 9 December high of 51,134.4, was already broken in the same session.",
      "The price moved above the 20-session average (47,224) but is below the 50- and 100-session averages (54,013 and 67,689), so the broader trend is still down (Coinbase).",
      "The 53,527.6 and 59,565.3 targets are the 4 and 3 December highs (Coinbase). The invalidation is the 25 December low of 49,053.9, with the 26 December low of 48,619.7 below."
    ],
    zrodla: [
      { nazwa: "Coinbase: bitcoin (świece dzienne)", url: "https://www.coinbase.com/price/bitcoin" },
      { nazwa: "Gemini: bitcoin", url: "https://www.gemini.com/prices/bitcoin" }
    ]
  },
  {
    id: "2026-12-31-ropa", instrument: "wti", data: "2026-12-31", interwal: "D1",
    kierunek: "spadkowy", ai: true, szkic: true,
    tytul: "Ropa WTI po pięciu spadkach, celem 75,57", tytul_en: "WTI crude after five declines, eyeing 75.57",
    lead: "Ropa WTI zamknęła 30 grudnia na 76,36 USD (CNBC), po pięciu sesjach spadków, a 31 grudnia odbija w stronę 79. Dopóki cena nie zamknie się nad 81,18, bazą jest spadek do 75,57.",
    lead_en: "WTI crude closed 30 December at $76.36 (CNBC) after five sessions of losses, and is rebounding towards 79 on 31 December. Unless the price closes above 81.18, a fall to 75.57 is the base case.",
    poziomy: { cena: 76.36, opory: [81.18, 81.43], wsparcia: [75.57] },
    scenariusze: [
      { typ: "spadkowy", tekst: "Bazowo spadek do 75,57 (minimum z 15 grudnia). Niższych poziomów w danych z ostatnich miesięcy nie ma.", tekst_en: "Base case: a fall to 75.57 (the 15 December low). The data from recent months has no lower level." },
      { typ: "wzrostowy", tekst: "Zamknięcie dnia powyżej 81,18 (maksimum z 29 grudnia) unieważnia scenariusz; wyżej oporem jest 81,43.", tekst_en: "A daily close above 81.18 (the 29 December high) invalidates the setup; higher resistance is 81.43." }
    ],
    tresc: [
      "Poprzednia analiza spadkowa ropy trafiła: 30 grudnia WTI zamknęła się na 76,36, poniżej celu 76,78.",
      "EIA podała wzrost zapasów ropy w USA o 5 mln baryłek, a prognozy zakładają nadwyżkę podaży w 2027. 31 grudnia cena odbija o blisko 4% na doniesieniach o możliwych nowych atakach USA na Iran i atakach Huti na saudyjskie instalacje (Trading Economics).",
      "Cel 75,57 to minimum z 15 grudnia (CNBC). Unieważnienie to maksimum 81,18 z 29 grudnia, a wyżej 81,43 z 24 grudnia; średnia 20-sesyjna (80,89) leży tuż pod nimi."
    ],
    tresc_en: [
      "The previous bearish oil analysis was a hit: on 30 December WTI closed at 76.36, below the 76.78 target.",
      "The EIA reported a 5 million-barrel rise in US crude stocks, and forecasts point to a supply surplus in 2027. On 31 December the price is rebounding nearly 4% on reports of possible new US strikes on Iran and Houthi attacks on Saudi facilities (Trading Economics).",
      "The 75.57 target is the 15 December low (CNBC). The invalidation is the 29 December high of 81.18, with 81.43 from 24 December above; the 20-session average (80.89) sits just below them."
    ],
    zrodla: [
      { nazwa: "Trading Economics: ropa naftowa (31 gru 2026)", url: "https://tradingeconomics.com/commodity/crude-oil" },
      { nazwa: "CNBC: świece dzienne ropy WTI (maksima, minima i średnie z danych wykresów na stronie)", url: "https://www.cnbc.com/quotes/@CL.1" }
    ]
  },
  {
    id: "2026-12-31-srebro", instrument: "xagusd", data: "2026-12-31", interwal: "D1",
    kierunek: "spadkowy", ai: true, szkic: true,
    tytul: "Srebro po odbiciu, celem 38,18", tytul_en: "Silver after a rebound, eyeing 38.18",
    lead: "Srebro zamknęło 30 grudnia na 40,44 USD (CNBC), a 31 grudnia odbija w okolice 42. Dopóki cena nie zamknie się nad 42,315, bazą jest spadek do 38,179.",
    lead_en: "Silver closed 30 December at $40.44 (CNBC) and is rebounding to around 42 on 31 December. Unless the price closes above 42.315, a fall to 38.179 is the base case.",
    poziomy: { cena: 40.442, opory: [42.315, 42.871], wsparcia: [38.179] },
    scenariusze: [
      { typ: "spadkowy", tekst: "Bazowo spadek do 38,179 (minimum z 25 listopada).", tekst_en: "Base case: a fall to 38.179 (the 25 November low)." },
      { typ: "wzrostowy", tekst: "Zamknięcie dnia powyżej 42,315 (maksimum z 22 grudnia) unieważnia scenariusz; wyżej oporem jest 42,871.", tekst_en: "A daily close above 42.315 (the 22 December high) invalidates the setup; higher resistance is 42.871." }
    ],
    tresc: [
      "Poprzednia analiza spadkowa srebra trafiła: 30 grudnia cena zeszła do 40,24, poniżej celu 40,69.",
      "Jastrzębi protokół Fed i dolar najmocniejszy od 22 miesięcy ciążą metalom; 31 grudnia srebro odbija o około 4%, ale w całym roku traci około 41% (Trading Economics). Cena leży pod średnimi 20-, 50- i 100-sesyjną (43,27, 46,58 i 55,12).",
      "Cel 38,179 to minimum z 25 listopada (CNBC). Unieważnienie to maksimum 42,315 z 22 grudnia, a wyżej 42,871 z 24 grudnia. Odbicie z 31 grudnia jest już blisko pierwszego oporu."
    ],
    tresc_en: [
      "The previous bearish silver analysis was a hit: on 30 December the price fell to 40.24, below the 40.69 target.",
      "Hawkish Fed minutes and a dollar at a 22-month high weigh on metals; on 31 December silver is rebounding about 4%, but is down about 41% for the year (Trading Economics). The price is below the 20-, 50- and 100-session averages (43.27, 46.58 and 55.12).",
      "The 38.179 target is the 25 November low (CNBC). The invalidation is the 22 December high of 42.315, with 42.871 from 24 December above. The 31 December rebound is already close to the first resistance."
    ],
    zrodla: [
      { nazwa: "Trading Economics: złoto i srebro (31 gru 2026)", url: "https://tradingeconomics.com/commodity/gold" },
      { nazwa: "CNBC: świece dzienne srebra (maksima, minima i średnie z danych wykresów na stronie)", url: "https://www.cnbc.com/quotes/XAG=" }
    ]
  },
  {
    id: "2026-12-30-zloto", instrument: "xauusd", data: "2026-12-30", interwal: "D1",
    kierunek: "spadkowy", ai: true, szkic: true,
    tytul: "Złoto najniżej od listopada, celem 3 503", tytul_en: "Gold at its lowest since November, eyeing 3,503",
    lead: "Złoto zamknęło wtorek na 3 541,49 USD (CNBC), najniżej od listopada, przy mocnym dolarze. Dopóki cena nie zamknie się nad 3 623, bazą jest spadek do 3 503.",
    lead_en: "Gold closed Tuesday at $3,541.49 (CNBC), its lowest since November, as the dollar strengthened. Unless the price closes above 3,623, a fall to 3,503 is the base case.",
    poziomy: { cena: 3541.49, opory: [3623.08, 3641.84], wsparcia: [3502.99, 3430.1] },
    scenariusze: [
      { typ: "spadkowy", tekst: "Bazowo spadek do 3 502,99 (minimum z 20 listopada), a niżej do 3 430,1 (minimum z 25 listopada).", tekst_en: "Base case: a fall to 3,502.99 (the 20 November low), and lower to 3,430.1 (the 25 November low)." },
      { typ: "wzrostowy", tekst: "Zamknięcie dnia powyżej 3 623,08 (maksimum z 29 grudnia) unieważnia scenariusz; wyżej oporem jest 3 641,84.", tekst_en: "A daily close above 3,623.08 (the 29 December high) invalidates the setup; higher resistance is 3,641.84." }
    ],
    tresc: [
      "Poprzednia analiza spadkowa złota trafiła: 29 grudnia cena zeszła do 3 537,84, poniżej celu 3 562,99.",
      "Dolar jest najmocniejszy od 22 miesięcy, a rentowności obligacji rosną przed protokołem z posiedzenia Fed (Trading Economics). Cena leży pod średnimi 20-, 50- i 100-sesyjną (3 678, 3 802 i 4 064).",
      "Cele 3 502,99 i 3 430,1 to minima z 20 i 25 listopada (CNBC). Unieważnienie to maksimum 3 623,08 z 29 grudnia, a wyżej maksimum 3 641,84 z 28 grudnia."
    ],
    tresc_en: [
      "The previous bearish gold analysis was a hit: on 29 December the price fell to 3,537.84, below the 3,562.99 target.",
      "The dollar is at a 22-month high and bond yields are rising ahead of the Fed minutes (Trading Economics). The price is below the 20-, 50- and 100-session averages (3,678, 3,802 and 4,064).",
      "The 3,502.99 and 3,430.1 targets are the 20 and 25 November lows (CNBC). The invalidation is the 29 December high of 3,623.08, with the 28 December high of 3,641.84 above."
    ],
    zrodla: [
      { nazwa: "Trading Economics: złoto (30 gru 2026)", url: "https://tradingeconomics.com/commodity/gold" },
      { nazwa: "CNBC: świece dzienne złota (maksima, minima i średnie z danych wykresów na stronie)", url: "https://www.cnbc.com/quotes/XAU=" }
    ]
  },
  {
    id: "2026-12-30-ropa", instrument: "wti", data: "2026-12-30", interwal: "D1",
    kierunek: "spadkowy", ai: true, szkic: true,
    tytul: "Ropa WTI pod 79 USD, celem 76,78", tytul_en: "WTI crude below $79, eyeing 76.78",
    lead: "Ropa WTI zamknęła wtorek na 78,93 USD (CNBC), czwarty spadek w pięciu sesjach. Dopóki cena nie zamknie się nad 81,43, bazą jest spadek do 76,78.",
    lead_en: "WTI crude closed Tuesday at $78.93 (CNBC), its fourth fall in five sessions. Unless the price closes above 81.43, a fall to 76.78 is the base case.",
    poziomy: { cena: 78.93, opory: [81.43, 82.18], wsparcia: [76.78, 75.57] },
    wynik: { status: "trafiona", data: "2026-12-30", komentarz: "30 gru ropa WTI zamknęła się na 76,36, poniżej celu S1 76,78; żadne zamknięcie nie przekroczyło R1 81,43. Źródło ceny: świece dzienne CNBC.", komentarz_en: "On 30 Dec WTI crude closed at 76.36, below the S1 target of 76.78; no close rose above R1 81.43. Price source: CNBC daily candles." },
    scenariusze: [
      { typ: "spadkowy", tekst: "Bazowo spadek do 76,78 (minimum z 14 grudnia), a niżej do 75,57 (minimum z 15 grudnia).", tekst_en: "Base case: a fall to 76.78 (the 14 December low), and lower to 75.57 (the 15 December low)." },
      { typ: "wzrostowy", tekst: "Zamknięcie dnia powyżej 81,43 (maksimum z 24 grudnia) unieważnia scenariusz; wyżej oporem jest 82,18.", tekst_en: "A daily close above 81.43 (the 24 December high) invalidates the setup; higher resistance is 82.18." }
    ],
    tresc: [
      "Poprzednia analiza spadkowa ropy trafiła: 29 grudnia WTI zeszła do 78,16, poniżej celu 78,59.",
      "API podał wzrost zapasów ropy w USA o 8,5 mln baryłek, największy od sierpnia, a rynek oczekuje nadwyżki podaży w przyszłym roku (Trading Economics). Cena leży pod średnimi 20-, 50- i 100-sesyjną (81,40, 87,52 i 89,01).",
      "Cele 76,78 i 75,57 to minima z 14 i 15 grudnia (CNBC). Unieważnienie to maksimum 81,43 z 24 grudnia, a wyżej maksimum 82,18 z 28 grudnia."
    ],
    tresc_en: [
      "The previous bearish oil analysis was a hit: on 29 December WTI fell to 78.16, below the 78.59 target.",
      "The API reported an 8.5 million-barrel rise in US crude stocks, the largest since August, and the market expects a supply surplus next year (Trading Economics). The price is below the 20-, 50- and 100-session averages (81.40, 87.52 and 89.01).",
      "The 76.78 and 75.57 targets are the 14 and 15 December lows (CNBC). The invalidation is the 24 December high of 81.43, with the 28 December high of 82.18 above."
    ],
    zrodla: [
      { nazwa: "Trading Economics: ropa naftowa (30 gru 2026)", url: "https://tradingeconomics.com/commodity/crude-oil" },
      { nazwa: "CNBC: świece dzienne ropy WTI (maksima, minima i średnie z danych wykresów na stronie)", url: "https://www.cnbc.com/quotes/@CL.1" }
    ]
  },
  {
    id: "2026-12-29-dax", instrument: "dax", data: "2026-12-29", interwal: "D1",
    kierunek: "wzrostowy", ai: true, szkic: true,
    tytul: "DAX po sześciu sesjach wzrostów, celem 26 797", tytul_en: "DAX after six sessions of gains, eyeing 26,797",
    lead: "DAX zamknął poniedziałek na 26 454,6 (CNBC), szóstą sesję z rzędu wyżej. Dopóki indeks nie zamknie się pod 26 116, bazą jest wzrost do 26 797,2.",
    lead_en: "The DAX closed Monday at 26,454.6 (CNBC), higher for a sixth straight session. Unless the index closes below 26,116, a rise to 26,797.2 is the base case.",
    poziomy: { cena: 26454.6, opory: [26797.2, 26832.8], wsparcia: [26116, 25842.7] },
    scenariusze: [
      { typ: "wzrostowy", tekst: "Bazowo wzrost do 26 797,2 (maksimum z 16 listopada), a wyżej do 26 832,8 (maksimum z 13 listopada).", tekst_en: "Base case: a rise to 26,797.2 (the 16 November high), and higher to 26,832.8 (the 13 November high)." },
      { typ: "spadkowy", tekst: "Zamknięcie dnia poniżej 26 116 (minimum z 23 grudnia) unieważnia scenariusz; niżej wsparciem jest 25 842,7.", tekst_en: "A daily close below 26,116 (the 23 December low) invalidates the setup; lower support is 25,842.7." }
    ],
    tresc: [
      "Poprzednia analiza wzrostowa DAX trafiła: 28 grudnia indeks doszedł do 26 473,6, powyżej celu 26 440,6.",
      "Indeks jest najwyżej od sześciu tygodni i około 1% poniżej listopadowego rekordu; prowadzą Rheinmetall i banki, a obroty w okresie noworocznym są niskie (Trading Economics). Średnie 20-, 50- i 100-sesyjna (25 640, 25 719 i 25 727) leżą wyraźnie pod ceną.",
      "Cele 26 797,2 i 26 832,8 to maksima z 16 i 13 listopada (CNBC). Unieważnienie to minimum 26 116 z 23 grudnia, a niżej minimum 25 842,7 z 22 grudnia."
    ],
    tresc_en: [
      "The previous bullish DAX analysis was a hit: on 28 December the index reached 26,473.6, above the 26,440.6 target.",
      "The index is at a six-week high and about 1% below November's record; Rheinmetall and banks lead, and New Year volumes are thin (Trading Economics). The 20-, 50- and 100-session averages (25,640, 25,719 and 25,727) lie well below the price.",
      "The 26,797.2 and 26,832.8 targets are the 16 and 13 November highs (CNBC). The invalidation is the 23 December low of 26,116, with the 22 December low of 25,842.7 below."
    ],
    zrodla: [
      { nazwa: "Trading Economics: giełda w Niemczech (28 gru 2026)", url: "https://tradingeconomics.com/germany/stock-market" },
      { nazwa: "CNBC: świece dzienne DAX (maksima, minima i średnie z danych wykresów na stronie)", url: "https://www.cnbc.com/quotes/.GDAXI" }
    ]
  },
  {
    id: "2026-12-28-bitcoin", instrument: "btcusd", data: "2026-12-28", interwal: "D1",
    kierunek: "wzrostowy", ai: true, szkic: true,
    tytul: "Bitcoin konsoliduje się pod 50 700 USD, celem 50 681", tytul_en: "Bitcoin consolidates below $50,700, eyeing 50,681",
    lead: "Bitcoin zamknął niedzielę na 49 249,1 USD (Coinbase), nad średnią 20-dniową. Dopóki nie zamknie się pod 47 106,9, bazą jest powrót do 50 681,3.",
    lead_en: "Bitcoin closed Sunday at $49,249.1 (Coinbase), above its 20-day average. Unless it closes below 47,106.9, a return to 50,681.3 is the base case.",
    poziomy: { cena: 49249.1, opory: [50681.3, 51134.4], wsparcia: [47106.9, 46850] },
    wynik: { status: "trafiona", data: "2026-12-31", komentarz: "31 gru bitcoin wzrósł do 51 656,6, powyżej celu R1 50 681,3; od publikacji żadne zamknięcie nie spadło poniżej S1 47 106,9 (najniżej 48 029,2 29 gru). Źródło ceny: świece dzienne Coinbase.", komentarz_en: "On 31 Dec bitcoin rose to 51,656.6, above the R1 target of 50,681.3; since publication no close fell below S1 47,106.9 (the lowest was 48,029.2 on 29 Dec). Price source: Coinbase daily candles." },
    scenariusze: [
      { typ: "wzrostowy", tekst: "Bazowo wzrost do 50 681,3 (maksimum z 25 grudnia), a wyżej do 51 134,4 (maksimum z 9 grudnia).", tekst_en: "Base case: a rise to 50,681.3 (the 25 December high), and higher to 51,134.4 (the 9 December high)." },
      { typ: "spadkowy", tekst: "Zamknięcie dnia poniżej 47 106,9 (średnia 20-dniowa) unieważnia scenariusz; niżej wsparciem jest 46 850.", tekst_en: "A daily close below 47,106.9 (the 20-day average) invalidates the setup; lower support is 46,850." }
    ],
    tresc: [
      "Poprzednia analiza wzrostowa bitcoina trafiła: 25 grudnia kurs doszedł do 50 681,3 USD, powyżej celu 49 926,3.",
      "Przez święta kurs utrzymywał się w przedziale około 48 600–50 700 USD, nad średnią 20-dniową 47 107, ale pod opadającą 50-dniową 55 548. Minimum 48 619,7 z 26 grudnia pominęliśmy, bo leży mniej niż 1% pod ceną. Ryzykiem jest silny dolar i oczekiwana styczniowa podwyżka stóp Fed.",
      "Cele 50 681,3 i 51 134,4 to maksima z 25 i 9 grudnia (Coinbase). Unieważnienie to średnia 20-dniowa 47 106,9, a niżej minimum 46 850 z 24 grudnia."
    ],
    tresc_en: [
      "The previous bullish bitcoin analysis was a hit: on 25 December the price reached $50,681.3, above the 49,926.3 target.",
      "Over the holidays the price held in a range of about $48,600–50,700, above its 20-day average of 47,107 but below the falling 50-day average of 55,548. We skipped the 26 December low of 48,619.7 because it lies less than 1% below the price. The risks are a strong dollar and the expected January Fed hike.",
      "The 50,681.3 and 51,134.4 targets are the 25 and 9 December highs (Coinbase). The invalidation is the 20-day average of 47,106.9, with the 24 December low of 46,850 below."
    ],
    zrodla: [
      { nazwa: "Coinbase: świece dzienne BTC-USD (maksima, minima i średnie)", url: "https://www.coinbase.com/price/bitcoin" },
      { nazwa: "Gemini: notowania BTC/USD", url: "https://www.gemini.com/prices/bitcoin" }
    ]
  },
  {
    id: "2026-12-25-sp500", instrument: "sp500", data: "2026-12-25", interwal: "D1",
    kierunek: "wzrostowy", ai: true, szkic: true,
    tytul: "S&P 500 nad średnią 50-sesyjną, celem 7 516", tytul_en: "S&P 500 above its 50-session average, eyeing 7,516",
    lead: "S&P 500 zamknął wigilijną sesję na 7 430,93 (CNBC), nad średnią 50-sesyjną. Dopóki indeks nie zamknie się pod 7 301,82, bazą jest wzrost do 7 515,6.",
    lead_en: "The S&P 500 closed the Christmas Eve session at 7,430.93 (CNBC), above its 50-session average. Unless the index closes below 7,301.82, a rise to 7,515.6 is the base case.",
    poziomy: { cena: 7430.93, opory: [7515.6, 7543.92], wsparcia: [7301.82, 7277.36] },
    wynik: { status: "nietrafiona", data: "2026-12-31", komentarz: "31 gru S&P 500 zamknął się na 7 265,61, poniżej S1 7 301,82, zanim indeks doszedł do celu R1 7 515,6 (najwyżej 7 422,55 28 gru). Źródło ceny: świece dzienne CNBC.", komentarz_en: "On 31 Dec the S&P 500 closed at 7,265.61, below S1 7,301.82, before reaching the R1 target of 7,515.6 (the highest was 7,422.55 on 28 Dec). Price source: CNBC daily candles." },
    scenariusze: [
      { typ: "wzrostowy", tekst: "Bazowo wzrost do 7 515,6 (maksimum z 16 listopada), a wyżej do 7 543,92 (maksimum z 10 listopada).", tekst_en: "Base case: a rise to 7,515.6 (the 16 November high), and higher to 7,543.92 (the 10 November high)." },
      { typ: "spadkowy", tekst: "Zamknięcie dnia poniżej 7 301,82 (minimum z 23 grudnia) unieważnia scenariusz; niżej wsparciem jest 7 277,36.", tekst_en: "A daily close below 7,301.82 (the 23 December low) invalidates the setup; lower support is 7,277.36." }
    ],
    tresc: [
      "Poprzednia analiza wzrostowa S&P 500 trafiła: 24 grudnia indeks doszedł do 7 436,59, powyżej celu 7 421,78.",
      "Wzrosty wspiera odbicie spółek związanych z AI i przedłużenie rozejmu handlowego USA i Chin (Trading Economics). Średnią 50-sesyjną 7 406 pominęliśmy, bo leży mniej niż 1% pod ceną. Ryzykiem jest bazowa inflacja PCE na 3,4% i oczekiwana styczniowa podwyżka stóp Fed; w okresie świątecznym obroty są niskie.",
      "Cele 7 515,6 i 7 543,92 to maksima z 16 i 10 listopada (CNBC). Unieważnienie to minimum 7 301,82 z 23 grudnia, a niżej minimum 7 277,36 z 22 grudnia."
    ],
    tresc_en: [
      "The previous bullish S&P 500 analysis was a hit: on 24 December the index reached 7,436.59, above the 7,421.78 target.",
      "A rebound in AI-linked stocks and the extended US-China trade truce support the gains (Trading Economics). We skipped the 50-session average of 7,406 because it lies less than 1% below the price. The risks are core PCE inflation at 3.4% and the expected January Fed hike; holiday trading volumes are thin.",
      "The 7,515.6 and 7,543.92 targets are the 16 and 10 November highs (CNBC). The invalidation is the 23 December low of 7,301.82, with the 22 December low of 7,277.36 below."
    ],
    zrodla: [
      { nazwa: "Trading Economics: giełda w USA (24 gru 2026)", url: "https://tradingeconomics.com/united-states/stock-market" },
      { nazwa: "CNBC: świece dzienne S&P 500 (maksima, minima i średnie z danych wykresów na stronie)", url: "https://www.cnbc.com/quotes/.SPX" }
    ]
  },
  {
    id: "2026-12-25-bitcoin", instrument: "btcusd", data: "2026-12-25", interwal: "D1",
    kierunek: "wzrostowy", ai: true, szkic: true,
    tytul: "Bitcoin blisko 50 000 USD, celem 49 926", tytul_en: "Bitcoin near $50,000, eyeing 49,926",
    lead: "Bitcoin zamknął 24 grudnia na 49 181,3 USD (Coinbase). Dopóki nie zamknie się pod 46 850, bazą jest wzrost do 49 926,3.",
    lead_en: "Bitcoin closed 24 December at $49,181.3 (Coinbase). Unless it closes below 46,850, a rise to 49,926.3 is the base case.",
    poziomy: { cena: 49181.3, opory: [49926.3, 50437.2], wsparcia: [46850, 46526.1] },
    wynik: { status: "trafiona", data: "2026-12-25", komentarz: "25 gru bitcoin wzrósł do 50 681,3 USD, powyżej celu R1 49 926,3; od publikacji żadne zamknięcie nie spadło poniżej S1 46 850 (najniżej 49 249,1 27 gru). Źródło ceny: świece dzienne Coinbase.", komentarz_en: "On 25 Dec bitcoin rose to $50,681.3, above the R1 target of 49,926.3; since publication no close fell below S1 46,850 (the lowest was 49,249.1 on 27 Dec). Price source: Coinbase daily candles." },
    scenariusze: [
      { typ: "wzrostowy", tekst: "Bazowo wzrost do 49 926,3 (maksimum z 24 grudnia), a wyżej do 50 437,2 (maksimum z 10 grudnia).", tekst_en: "Base case: a rise to 49,926.3 (the 24 December high), and higher to 50,437.2 (the 10 December high)." },
      { typ: "spadkowy", tekst: "Zamknięcie dnia poniżej 46 850 (minimum z 24 grudnia) unieważnia scenariusz; niżej wsparciem jest średnia 20-dniowa 46 526,1.", tekst_en: "A daily close below 46,850 (the 24 December low) invalidates the setup; lower support is the 20-day average of 46,526.1." }
    ],
    tresc: [
      "Poprzednia analiza wzrostowa bitcoina trafiła: 24 grudnia kurs doszedł do 49 926,3 USD, powyżej celu 48 720,7.",
      "Kurs rośnie od trzech dni i jest nad średnią 20-dniową, choć średnie 50- i 100-dniowa (57 129 i 69 559) wciąż opadają. Słabszy dolar w Wigilię sprzyjał aktywom ryzykownym (Trading Economics).",
      "Cele 49 926,3 i 50 437,2 to maksima z 24 i 10 grudnia (Coinbase). Unieważnienie to minimum 46 850 z 24 grudnia, a niżej średnia 20-dniowa 46 526,1."
    ],
    tresc_en: [
      "The previous bullish bitcoin analysis was a hit: on 24 December the price reached $49,926.3, above the 48,720.7 target.",
      "The price has risen for three days and is above its 20-day average, although the 50- and 100-day averages (57,129 and 69,559) keep falling. A weaker dollar on Christmas Eve favoured risk assets (Trading Economics).",
      "The 49,926.3 and 50,437.2 targets are the 24 and 10 December highs (Coinbase). The invalidation is the 24 December low of 46,850, with the 20-day average of 46,526.1 below."
    ],
    zrodla: [
      { nazwa: "Coinbase: świece dzienne BTC-USD (maksima, minima i średnie)", url: "https://www.coinbase.com/price/bitcoin" },
      { nazwa: "Gemini: notowania BTC/USD", url: "https://www.gemini.com/prices/bitcoin" }
    ]
  },
  {
    id: "2026-12-25-ropa", instrument: "wti", data: "2026-12-25", interwal: "D1",
    kierunek: "spadkowy", ai: true, szkic: true,
    tytul: "Ropa WTI po dwóch dniach spadków, celem 78,59", tytul_en: "WTI crude after two days of losses, eyeing 78.59",
    lead: "Ropa WTI zamknęła 24 grudnia na 80,93 USD (CNBC), pod średnią 20-sesyjną. Dopóki nie zamknie się nad 82,73, bazą jest spadek do 78,59.",
    lead_en: "WTI crude closed 24 December at $80.93 (CNBC), below its 20-session average. Unless it closes above 82.73, a fall to 78.59 is the base case.",
    poziomy: { cena: 80.93, opory: [82.73, 84.49], wsparcia: [78.59, 75.81] },
    wynik: { status: "trafiona", data: "2026-12-29", komentarz: "29 gru ropa WTI spadła do 78,16, poniżej celu S1 78,59; od publikacji żadne zamknięcie nie przekroczyło R1 82,73 (najwyżej 79,89 28 gru). Źródło ceny: świece dzienne CNBC.", komentarz_en: "On 29 Dec WTI crude fell to 78.16, below the S1 target of 78.59; since publication no close rose above R1 82.73 (the highest was 79.89 on 28 Dec). Price source: CNBC daily candles." },
    scenariusze: [
      { typ: "spadkowy", tekst: "Bazowo spadek do 78,59 (minimum z 17 grudnia), a niżej do 75,81 (minimum z 16 grudnia).", tekst_en: "Base case: a fall to 78.59 (the 17 December low), and lower to 75.81 (the 16 December low)." },
      { typ: "wzrostowy", tekst: "Zamknięcie dnia powyżej 82,73 (maksimum z 21 grudnia) unieważnia scenariusz; wyżej oporem jest 84,49.", tekst_en: "A daily close above 82.73 (the 21 December high) invalidates the setup; higher resistance is 84.49." }
    ],
    tresc: [
      "Poprzednia analiza wzrostowa ropy WTI nie trafiła: 24 grudnia cena zamknęła się pod poziomem unieważnienia 81,01 USD.",
      "Ropa tanieje po tym, jak USA wstrzymały dalsze działania wobec Iranu, a zapasy w USA wzrosły (Trading Economics). Średnią 20-sesyjną 81,73 pominęliśmy, bo leży mniej niż 1% nad ceną. Ryzykiem są kolejne ataki na statki na Bliskim Wschodzie.",
      "Cele 78,59 i 75,81 to minima z 17 i 16 grudnia (CNBC). Unieważnienie to maksimum 82,73 z 21 grudnia, a wyżej maksimum 84,49 z 23 grudnia."
    ],
    tresc_en: [
      "The previous bullish WTI crude analysis was a miss: on 24 December the price closed below the $81.01 invalidation level.",
      "Oil is falling after the US held off further action against Iran and US stocks rose (Trading Economics). We skipped the 20-session average of 81.73 because it lies less than 1% above the price. The risk is further attacks on ships in the Middle East.",
      "The 78.59 and 75.81 targets are the 17 and 16 December lows (CNBC). The invalidation is the 21 December high of 82.73, with the 23 December high of 84.49 above."
    ],
    zrodla: [
      { nazwa: "Trading Economics: ropa naftowa (24 gru 2026)", url: "https://tradingeconomics.com/commodity/crude-oil" },
      { nazwa: "CNBC: świece dzienne ropy WTI (maksima, minima i średnie z danych wykresów na stronie)", url: "https://www.cnbc.com/quotes/@CL.1" }
    ]
  },
  {
    id: "2026-12-24-srebro", instrument: "xagusd", data: "2026-12-24", interwal: "D1",
    kierunek: "spadkowy", ai: true, szkic: true,
    tytul: "Srebro pod średnią 20-sesyjną, celem 40,69", tytul_en: "Silver below its 20-session average, eyeing 40.69",
    lead: "Srebro zamknęło środę na 42,103 USD (CNBC) po odbiciu z 40,69. Dopóki nie zamknie się nad 43,235, bazą jest powrót do 40,69.",
    lead_en: "Silver closed Wednesday at $42.103 (CNBC) after rebounding from 40.69. Unless it closes above 43.235, a return to 40.69 is the base case.",
    poziomy: { cena: 42.103, opory: [43.235, 43.613], wsparcia: [40.69, 38.179] },
    wynik: { status: "trafiona", data: "2026-12-30", komentarz: "30 gru srebro spadło do 40,24, poniżej celu S1 40,69; od publikacji żadne zamknięcie nie przekroczyło R1 43,235 (najwyżej 42,451 24 gru). Źródło ceny: świece dzienne CNBC.", komentarz_en: "On 30 Dec silver fell to 40.24, below the S1 target of 40.69; since publication no close rose above R1 43.235 (the highest was 42.451 on 24 Dec). Price source: CNBC daily candles." },
    scenariusze: [
      { typ: "spadkowy", tekst: "Bazowo spadek do 40,69 (minimum z 23 grudnia), a niżej do 38,179 (minimum z 25 listopada).", tekst_en: "Base case: a fall to 40.69 (the 23 December low), and lower to 38.179 (the 25 November low)." },
      { typ: "wzrostowy", tekst: "Zamknięcie dnia powyżej 43,235 (maksimum z 16 grudnia) unieważnia scenariusz; wyżej oporem jest 43,613.", tekst_en: "A daily close above 43.235 (the 16 December high) invalidates the setup; higher resistance is 43.613." }
    ],
    tresc: [
      "Poprzednia analiza spadkowa srebra trafiła: 23 grudnia cena spadła do 40,69 USD, poniżej celu 40,70.",
      "Srebro odbiło w środę razem ze złotem po spadku ropy, ale pozostaje pod średnimi 20- i 50-sesyjną (43,64 i 47,85). Bazowa inflacja PCE w USA wzrosła do 3,4%, najwyżej od trzech lat, co wzmacnia oczekiwania na styczniową podwyżkę stóp Fed (Trading Economics). Maksimum 42,315 z 22 grudnia pominęliśmy, bo leży mniej niż 1% nad ceną.",
      "Cele 40,69 i 38,179 to minima z 23 grudnia i 25 listopada (CNBC). Unieważnienie to maksimum 43,235 z 16 grudnia, a wyżej maksimum 43,613 z 21 grudnia."
    ],
    tresc_en: [
      "The previous bearish silver analysis was a hit: on 23 December the price fell to $40.69, below the 40.70 target.",
      "Silver rebounded on Wednesday with gold after oil fell, but it stays below its 20- and 50-session averages (43.64 and 47.85). US core PCE inflation rose to 3.4%, a three-year high, reinforcing expectations of a January Fed hike (Trading Economics). We skipped the 22 December high of 42.315 because it lies less than 1% above the price.",
      "The 40.69 and 38.179 targets are the 23 December and 25 November lows (CNBC). The invalidation is the 16 December high of 43.235, with the 21 December high of 43.613 above."
    ],
    zrodla: [
      { nazwa: "Trading Economics: złoto i srebro (23 gru 2026)", url: "https://tradingeconomics.com/commodity/gold" },
      { nazwa: "CNBC: świece dzienne srebra (maksima, minima i średnie z danych wykresów na stronie)", url: "https://www.cnbc.com/quotes/XAG=" }
    ]
  },
  {
    id: "2026-12-23-zloto", instrument: "xauusd", data: "2026-12-23", interwal: "D1",
    kierunek: "spadkowy", ai: true, szkic: true,
    tytul: "Złoto czwartą sesję w dół, celem 3 563", tytul_en: "Gold down for a fourth session, eyeing 3,563",
    lead: "Złoto zamknęło wtorek na 3 599,29 USD (CNBC), pod średnimi 20-, 50- i 100-sesyjną. Dopóki nie zamknie się nad 3 687,65, bazą jest spadek do 3 562,99.",
    lead_en: "Gold closed Tuesday at $3,599.29 (CNBC), below its 20-, 50- and 100-session averages. Unless it closes above 3,687.65, a fall to 3,562.99 is the base case.",
    poziomy: { cena: 3599.29, opory: [3687.65, 3711.57], wsparcia: [3562.99, 3546.78] },
    wynik: { status: "trafiona", data: "2026-12-29", komentarz: "29 gru złoto spadło do 3 537,84, poniżej celu S1 3 562,99; od publikacji żadne zamknięcie nie przekroczyło R1 3 687,65 (najwyżej 3 636,49 24 gru). Źródło ceny: świece dzienne CNBC.", komentarz_en: "On 29 Dec gold fell to 3,537.84, below the S1 target of 3,562.99; since publication no close rose above R1 3,687.65 (the highest was 3,636.49 on 24 Dec). Price source: CNBC daily candles." },
    scenariusze: [
      { typ: "spadkowy", tekst: "Bazowo spadek do 3 562,99 (minimum z 27 listopada), a niżej do 3 546,78 (minimum z 24 listopada).", tekst_en: "Base case: a fall to 3,562.99 (the 27 November low), and lower to 3,546.78 (the 24 November low)." },
      { typ: "wzrostowy", tekst: "Zamknięcie dnia powyżej 3 687,65 (maksimum z 21 grudnia) unieważnia scenariusz; wyżej oporem jest 3 711,57.", tekst_en: "A daily close above 3,687.65 (the 21 December high) invalidates the setup; higher resistance is 3,711.57." }
    ],
    tresc: [
      "Poprzednia analiza spadkowa złota trafiła: 22 grudnia cena spadła do 3 569,99 USD, poniżej celu 3 571,3.",
      "Złoto traci przy rosnących rentownościach obligacji USA i około 85% szans na styczniową podwyżkę stóp Fed (Trading Economics). Dziś o 14:30 finalny PKB i inflacja PCE w USA mogą zwiększyć zmienność. Średnia 20-sesyjna 3 680 leży tuż nad poziomem unieważnienia.",
      "Cele 3 562,99 i 3 546,78 to minima z 27 i 24 listopada (CNBC). Unieważnienie to maksimum 3 687,65 z 21 grudnia, a wyżej maksimum 3 711,57 z 18 grudnia."
    ],
    tresc_en: [
      "The previous bearish gold analysis was a hit: on 22 December the price fell to $3,569.99, below the 3,571.3 target.",
      "Gold is losing ground amid rising US Treasury yields and about an 85% chance of a January Fed hike (Trading Economics). Today's final US GDP and PCE inflation at 14:30 Warsaw time may add volatility. The 20-session average of 3,680 lies just above the invalidation level.",
      "The 3,562.99 and 3,546.78 targets are the 27 and 24 November lows (CNBC). The invalidation is the 21 December high of 3,687.65, with the 18 December high of 3,711.57 above."
    ],
    zrodla: [
      { nazwa: "Trading Economics: złoto (22 gru 2026)", url: "https://tradingeconomics.com/commodity/gold" },
      { nazwa: "CNBC: świece dzienne złota (maksima, minima i średnie z danych wykresów na stronie)", url: "https://www.cnbc.com/quotes/XAU=" }
    ]
  },
  {
    id: "2026-12-23-dax", instrument: "dax", data: "2026-12-23", interwal: "D1",
    kierunek: "wzrostowy", ai: true, szkic: true,
    tytul: "DAX po czterech sesjach wzrostów, celem 26 441", tytul_en: "DAX after four sessions of gains, eyeing 26,441",
    lead: "DAX zamknął wtorek na 25 939,9 (CNBC), czwartą sesję z rzędu wyżej. Dopóki indeks nie zamknie się pod 25 619,6, bazą jest wzrost do 26 440,6.",
    lead_en: "The DAX closed Tuesday at 25,939.9 (CNBC), higher for a fourth straight session. Unless the index closes below 25,619.6, a rise to 26,440.6 is the base case.",
    poziomy: { cena: 25939.9, opory: [26440.6, 26797.2], wsparcia: [25619.6, 25156.3] },
    wynik: { status: "trafiona", data: "2026-12-28", komentarz: "28 gru DAX wzrósł do 26 473,6, powyżej celu R1 26 440,6; od publikacji żadne zamknięcie nie spadło poniżej S1 25 619,6 (najniżej 26 305,6 23 gru). Źródło ceny: świece dzienne CNBC.", komentarz_en: "On 28 Dec the DAX rose to 26,473.6, above the R1 target of 26,440.6; since publication no close fell below S1 25,619.6 (the lowest was 26,305.6 on 23 Dec). Price source: CNBC daily candles." },
    scenariusze: [
      { typ: "wzrostowy", tekst: "Bazowo wzrost do 26 440,6 (maksimum z 17 listopada), a wyżej do 26 797,2 (maksimum z 16 listopada).", tekst_en: "Base case: a rise to 26,440.6 (the 17 November high), and higher to 26,797.2 (the 16 November high)." },
      { typ: "spadkowy", tekst: "Zamknięcie dnia poniżej 25 619,6 (minimum z 21 grudnia) unieważnia scenariusz; niżej wsparciem jest 25 156,3.", tekst_en: "A daily close below 25,619.6 (the 21 December low) invalidates the setup; lower support is 25,156.3." }
    ],
    tresc: [
      "Poprzednia analiza wzrostowa DAX trafiła: 22 grudnia indeks doszedł do 26 069, powyżej celu 25 952,2.",
      "Wzrosty prowadziły auta, zbrojeniówka i banki, a spółki technologiczne traciły po zaostrzeniu w USA eksportu chipów do Chin (Trading Economics). Indeks jest nad średnimi 20-, 50- i 100-sesyjną (25 498, 25 678 i 25 722); średnia 50-sesyjna leży tuż nad poziomem unieważnienia.",
      "Cele 26 440,6 i 26 797,2 to maksima z 17 i 16 listopada (CNBC). Unieważnienie to minimum 25 619,6 z 21 grudnia, a niżej minimum 25 156,3 z 18 grudnia."
    ],
    tresc_en: [
      "The previous bullish DAX analysis was a hit: on 22 December the index reached 26,069, above the 25,952.2 target.",
      "Autos, defence and banks led the gains, while tech stocks fell after the US tightened chip exports to China (Trading Economics). The index is above its 20-, 50- and 100-session averages (25,498, 25,678 and 25,722); the 50-session average lies just above the invalidation level.",
      "The 26,440.6 and 26,797.2 targets are the 17 and 16 November highs (CNBC). The invalidation is the 21 December low of 25,619.6, with the 18 December low of 25,156.3 below."
    ],
    zrodla: [
      { nazwa: "Trading Economics: giełda w Niemczech (22 gru 2026)", url: "https://tradingeconomics.com/germany/stock-market" },
      { nazwa: "CNBC: świece dzienne DAX (maksima, minima i średnie z danych wykresów na stronie)", url: "https://www.cnbc.com/quotes/.GDAXI" }
    ]
  },
  {
    id: "2026-12-23-bitcoin", instrument: "btcusd", data: "2026-12-23", interwal: "D1",
    kierunek: "wzrostowy", ai: true, szkic: true,
    tytul: "Bitcoin nad średnią 20-dniową, celem 48 721", tytul_en: "Bitcoin above its 20-day average, eyeing 48,721",
    lead: "Bitcoin zamknął wtorek na 47 976,4 USD (Coinbase), nad średnią 20-dniową. Dopóki nie zamknie się pod 46 626, bazą jest wzrost do 48 720,7.",
    lead_en: "Bitcoin closed Tuesday at $47,976.4 (Coinbase), above its 20-day average. Unless it closes below 46,626, a rise to 48,720.7 is the base case.",
    poziomy: { cena: 47976.4, opory: [48720.7, 49500], wsparcia: [46625.98, 44586.9] },
    wynik: { status: "trafiona", data: "2026-12-24", komentarz: "24 gru bitcoin wzrósł do 49 926,3 USD, powyżej celu R1 48 720,7; od publikacji żadne zamknięcie nie spadło poniżej S1 46 625,98 (najniżej 47 002,8 23 gru). Źródło ceny: świece dzienne Coinbase.", komentarz_en: "On 24 Dec bitcoin rose to $49,926.3, above the R1 target of 48,720.7; since publication no close fell below S1 46,625.98 (the lowest was 47,002.8 on 23 Dec). Price source: Coinbase daily candles." },
    scenariusze: [
      { typ: "wzrostowy", tekst: "Bazowo wzrost do 48 720,7 (maksimum z 13 grudnia), a wyżej do 49 500 (maksimum z 22 grudnia).", tekst_en: "Base case: a rise to 48,720.7 (the 13 December high), and higher to 49,500 (the 22 December high)." },
      { typ: "spadkowy", tekst: "Zamknięcie dnia poniżej 46 625,98 (średnia 20-dniowa) unieważnia scenariusz; niżej wsparciem jest 44 586,9.", tekst_en: "A daily close below 46,625.98 (the 20-day average) invalidates the setup; lower support is 44,586.9." }
    ],
    tresc: [
      "Poprzednia analiza spadkowa bitcoina nie trafiła: 22 grudnia kurs zamknął się nad poziomem unieważnienia 47 437,5 USD.",
      "Kurs odbił we wtorek o około 6% i wrócił nad średnią 20-dniową, choć średnie 50- i 100-dniowa (58 360 i 70 135) wciąż opadają. Ryzykiem jest silny dolar i oczekiwana styczniowa podwyżka stóp Fed.",
      "Cele 48 720,7 i 49 500 to maksima z 13 i 22 grudnia (Coinbase). Unieważnienie to średnia 20-dniowa 46 625,98, a niżej minimum 44 586,9 z 22 grudnia."
    ],
    tresc_en: [
      "The previous bearish bitcoin analysis was a miss: on 22 December the price closed above the $47,437.5 invalidation level.",
      "The price rebounded about 6% on Tuesday and moved back above its 20-day average, although the 50- and 100-day averages (58,360 and 70,135) keep falling. The risks are a strong dollar and the expected January Fed hike.",
      "The 48,720.7 and 49,500 targets are the 13 and 22 December highs (Coinbase). The invalidation is the 20-day average of 46,625.98, with the 22 December low of 44,586.9 below."
    ],
    zrodla: [
      { nazwa: "Coinbase: świece dzienne BTC-USD (maksima, minima i średnie)", url: "https://www.coinbase.com/price/bitcoin" },
      { nazwa: "Gemini: notowania BTC/USD", url: "https://www.gemini.com/prices/bitcoin" }
    ]
  },
  {
    id: "2026-12-23-ropa", instrument: "wti", data: "2026-12-23", interwal: "D1",
    kierunek: "wzrostowy", ai: true, szkic: true,
    tytul: "Ropa WTI na fali napięć wokół Iranu, celem 85,95", tytul_en: "WTI crude rides Iran tensions, eyeing 85.95",
    lead: "Ropa WTI zamknęła wtorek na 84,34 USD (CNBC) po wzroście o około 3%. Dopóki nie zamknie się pod 81,01, bazą jest wzrost do 85,95.",
    lead_en: "WTI crude closed Tuesday at $84.34 (CNBC) after a gain of about 3%. Unless it closes below 81.01, a rise to 85.95 is the base case.",
    poziomy: { cena: 84.34, opory: [85.95, 86.6], wsparcia: [81.01, 80.36] },
    wynik: { status: "nietrafiona", data: "2026-12-24", komentarz: "24 gru ropa WTI zamknęła się na 80,93 USD, poniżej poziomu unieważnienia S1 81,01; najwyższe maksimum od publikacji, 84,49 z 23 gru, nie dotknęło celu R1 85,95. Źródło ceny: świece dzienne CNBC.", komentarz_en: "On 24 Dec WTI crude closed at $80.93, below the S1 invalidation level of 81.01; the highest high since publication, 84.49 on 23 Dec, did not touch the R1 target of 85.95. Price source: CNBC daily candles." },
    scenariusze: [
      { typ: "wzrostowy", tekst: "Bazowo wzrost do 85,95 (maksimum z 18 listopada), a wyżej do 86,60 (maksimum z 27 listopada).", tekst_en: "Base case: a rise to 85.95 (the 18 November high), and higher to 86.60 (the 27 November high)." },
      { typ: "spadkowy", tekst: "Zamknięcie dnia poniżej 81,01 (minimum z 21 grudnia) unieważnia scenariusz; niżej wsparciem jest 80,36.", tekst_en: "A daily close below 81.01 (the 21 December low) invalidates the setup; lower support is 80.36." }
    ],
    tresc: [
      "Poprzednia analiza wzrostowa ropy WTI trafiła: 22 grudnia cena doszła do 84,49 USD, powyżej celu 83,34.",
      "Ceny wspierają ataki na statki w pobliżu Iraku, Omanu, ZEA i na Morzu Czerwonym oraz groźby Iranu wobec amerykańskiej blokady jego eksportu (Trading Economics). Cena jest nad średnią 20-sesyjną 81,91, ale pod 50-sesyjną 88,71.",
      "Cele 85,95 i 86,60 to maksima z 18 i 27 listopada (CNBC). Unieważnienie to minimum 81,01 z 21 grudnia, a niżej minimum 80,36 z 18 grudnia."
    ],
    tresc_en: [
      "The previous bullish WTI crude analysis was a hit: on 22 December the price reached $84.49, above the 83.34 target.",
      "Attacks on ships near Iraq, Oman, the UAE and in the Red Sea, and Iran's threats against the US blockade of its exports, support prices (Trading Economics). The price is above its 20-session average of 81.91 but below the 50-session one at 88.71.",
      "The 85.95 and 86.60 targets are the 18 and 27 November highs (CNBC). The invalidation is the 21 December low of 81.01, with the 18 December low of 80.36 below."
    ],
    zrodla: [
      { nazwa: "Trading Economics: ropa naftowa (22 gru 2026)", url: "https://tradingeconomics.com/commodity/crude-oil" },
      { nazwa: "CNBC: świece dzienne ropy WTI (maksima, minima i średnie z danych wykresów na stronie)", url: "https://www.cnbc.com/quotes/@CL.1" }
    ]
  },
  {
    id: "2026-12-23-srebro", instrument: "xagusd", data: "2026-12-23", interwal: "D1",
    kierunek: "spadkowy", ai: true, szkic: true,
    tytul: "Srebro blisko 15-miesięcznego minimum, celem 40,70", tytul_en: "Silver near a 15-month low, eyeing 40.70",
    lead: "Srebro zamknęło wtorek na 41,58 USD (CNBC), pod opadającymi średnimi. Dopóki nie zamknie się nad 42,315, bazą jest spadek do 40,70.",
    lead_en: "Silver closed Tuesday at $41.58 (CNBC), below its falling averages. Unless it closes above 42.315, a fall to 40.70 is the base case.",
    poziomy: { cena: 41.58, opory: [42.315, 43.235], wsparcia: [40.7, 38.179] },
    wynik: { status: "trafiona", data: "2026-12-23", komentarz: "23 gru srebro spadło do 40,69 USD, poniżej celu S1 40,70; od publikacji żadne zamknięcie nie przekroczyło R1 42,315 (zamknięcie 23 gru: 42,103). Źródło ceny: świece dzienne CNBC.", komentarz_en: "On 23 Dec silver fell to $40.69, below the S1 target of 40.70; since publication no close exceeded R1 42.315 (the 23 Dec close was 42.103). Price source: CNBC daily candles." },
    scenariusze: [
      { typ: "spadkowy", tekst: "Bazowo spadek do 40,70 (minimum z 22 grudnia), a niżej do 38,179 (minimum z 25 listopada).", tekst_en: "Base case: a fall to 40.70 (the 22 December low), and lower to 38.179 (the 25 November low)." },
      { typ: "wzrostowy", tekst: "Zamknięcie dnia powyżej 42,315 (maksimum z 22 grudnia) unieważnia scenariusz; wyżej oporem jest 43,235.", tekst_en: "A daily close above 42.315 (the 22 December high) invalidates the setup; higher resistance is 43.235." }
    ],
    tresc: [
      "Poprzednia analiza spadkowa srebra trafiła: 22 grudnia cena spadła do 40,70 USD, poniżej celu 41,079.",
      "Srebro traci razem ze złotem przy silnym dolarze i rosnących rentownościach; w tym roku spadło o ponad 40% (Trading Economics). Cena jest pod średnimi 20-, 50- i 100-sesyjną (43,61, 48,12 i 56,16).",
      "Cele 40,70 i 38,179 to minima z 22 grudnia i 25 listopada (CNBC). Unieważnienie to maksimum 42,315 z 22 grudnia, a wyżej maksimum 43,235 z 16 grudnia."
    ],
    tresc_en: [
      "The previous bearish silver analysis was a hit: on 22 December the price fell to $40.70, below the 41.079 target.",
      "Silver is falling with gold amid a strong dollar and rising yields; it is down more than 40% this year (Trading Economics). The price is below its 20-, 50- and 100-session averages (43.61, 48.12 and 56.16).",
      "The 40.70 and 38.179 targets are the 22 December and 25 November lows (CNBC). The invalidation is the 22 December high of 42.315, with the 16 December high of 43.235 above."
    ],
    zrodla: [
      { nazwa: "Trading Economics: złoto i srebro (22 gru 2026)", url: "https://tradingeconomics.com/commodity/gold" },
      { nazwa: "CNBC: świece dzienne srebra (maksima, minima i średnie z danych wykresów na stronie)", url: "https://www.cnbc.com/quotes/XAG=" }
    ]
  },
  {
    id: "2026-12-22-zloto", instrument: "xauusd", data: "2026-12-22", interwal: "D1",
    kierunek: "spadkowy", ai: true, szkic: true,
    tytul: "Złoto blisko 15-miesięcznego minimum, celem 3 571", tytul_en: "Gold near a 15-month low, eyeing 3,571",
    lead: "Złoto zamknęło poniedziałek na 3 618,43 USD (CNBC), najniżej od 2 grudnia. Dopóki nie zamknie się nad 3 687,65, bazą jest spadek do 3 571,3.",
    lead_en: "Gold closed Monday at $3,618.43 (CNBC), its lowest since 2 December. Unless it closes above 3,687.65, a fall to 3,571.3 is the base case.",
    poziomy: { cena: 3618.43, opory: [3687.65, 3711.57], wsparcia: [3571.3, 3546.78] },
    wynik: { status: "trafiona", data: "2026-12-22", komentarz: "22 gru złoto spadło do 3 569,99 USD, poniżej celu S1 3 571,3; od publikacji żadne zamknięcie nie przekroczyło R1 3 687,65 (zamknięcie 22 gru: 3 599,29). Źródło ceny: świece dzienne CNBC.", komentarz_en: "On 22 Dec gold fell to $3,569.99, below the S1 target of 3,571.3; since publication no close exceeded R1 3,687.65 (the 22 Dec close was 3,599.29). Price source: CNBC daily candles." },
    scenariusze: [
      { typ: "spadkowy", tekst: "Bazowo spadek do 3 571,3 (minimum z 2 grudnia), a niżej do 3 546,78 (minimum z 24 listopada).", tekst_en: "Base case: a fall to 3,571.3 (the 2 December low), and lower to 3,546.78 (the 24 November low)." },
      { typ: "wzrostowy", tekst: "Zamknięcie dnia powyżej 3 687,65 (maksimum z 21 grudnia) unieważnia scenariusz; wyżej oporem jest 3 711,57.", tekst_en: "A daily close above 3,687.65 (the 21 December high) invalidates the setup; higher resistance is 3,711.57." }
    ],
    tresc: [
      "Poprzednia analiza spadkowa złota trafiła: 21 grudnia cena spadła do 3 612,44 USD, poniżej celu 3 613,99.",
      "Złoto traci przy poprawie nastrojów na giełdach i jastrzębim Fed; rynek wycenia około 84% szans na styczniową podwyżkę stóp (Trading Economics). Cena jest pod średnimi 20-, 50- i 100-sesyjną (3 678, 3 857 i 4 097).",
      "Cele 3 571,3 i 3 546,78 to minima z 2 grudnia i 24 listopada (CNBC). Unieważnienie to maksimum 3 687,65 z 21 grudnia, a wyżej maksimum 3 711,57 z 18 grudnia."
    ],
    tresc_en: [
      "The previous bearish gold analysis was a hit: on 21 December the price fell to $3,612.44, below the 3,613.99 target.",
      "Gold is losing ground as equity sentiment improves and the Fed stays hawkish; markets price about an 84% chance of a January rate hike (Trading Economics). The price is below its 20-, 50- and 100-session averages (3,678, 3,857 and 4,097).",
      "The 3,571.3 and 3,546.78 targets are the 2 December and 24 November lows (CNBC). The invalidation is the 21 December high of 3,687.65, with the 18 December high of 3,711.57 above."
    ],
    zrodla: [
      { nazwa: "Trading Economics: złoto (21 gru 2026)", url: "https://tradingeconomics.com/commodity/gold" },
      { nazwa: "CNBC: świece dzienne złota (maksima, minima i średnie z danych wykresów na stronie)", url: "https://www.cnbc.com/quotes/XAU=" }
    ]
  },
  {
    id: "2026-12-22-usdpln", instrument: "usdpln", data: "2026-12-22", interwal: "D1",
    kierunek: "wzrostowy", ai: true, szkic: true,
    tytul: "USD/PLN nad średnią 20-sesyjną, celem 4,1923", tytul_en: "USD/PLN above its 20-session average, eyeing 4.1923",
    lead: "USD/PLN zamknął poniedziałek na 4,1342 (CNBC), nad rosnącymi średnimi. Dopóki kurs nie zamknie się pod 4,0702, bazą jest wzrost do 4,1923.",
    lead_en: "USD/PLN closed Monday at 4.1342 (CNBC), above its rising averages. Unless the rate closes below 4.0702, a rise to 4.1923 is the base case.",
    poziomy: { cena: 4.1342, opory: [4.1923], wsparcia: [4.0702, 4.0666] },
    wynik: { status: "trafiona", data: "2026-12-30", komentarz: "30 gru USD/PLN wzrósł do 4,1953, powyżej celu R1 4,1923; od publikacji żadne zamknięcie nie spadło poniżej S1 4,0702 (najniżej 4,123 25 gru). Źródło ceny: świece dzienne CNBC.", komentarz_en: "On 30 Dec USD/PLN rose to 4.1953, above the R1 target of 4.1923; since publication no close fell below S1 4.0702 (the lowest was 4.123 on 25 Dec). Price source: CNBC daily candles." },
    scenariusze: [
      { typ: "wzrostowy", tekst: "Bazowo wzrost do 4,1923 (maksimum z 16 grudnia).", tekst_en: "Base case: a rise to 4.1923 (the 16 December high)." },
      { typ: "spadkowy", tekst: "Zamknięcie dnia poniżej 4,0702 (minimum z 10 grudnia) unieważnia scenariusz; niżej wsparciem jest 4,0666.", tekst_en: "A daily close below 4.0702 (the 10 December low) invalidates the setup; lower support is 4.0666." }
    ],
    tresc: [
      "Poprzednia analiza spadkowa USD/PLN trafiła: 21 grudnia kurs spadł do 4,1297, poniżej celu 4,1352.",
      "Dolar pozostaje blisko najwyższych poziomów od ponad roku przy oczekiwaniach na styczniową podwyżkę stóp Fed (Trading Economics). Średnią 20-sesyjną 4,1104 pominęliśmy, bo leży mniej niż 1% pod ceną; średnie 50- i 100-sesyjna (4,0123 i 3,8916) rosną.",
      "Cel 4,1923 to maksimum z 16 grudnia (CNBC); wyżej w danych z ostatnich 60 sesji nie ma innego oporu. Unieważnienie to minimum 4,0702 z 10 grudnia, a niżej minimum 4,0666 z 8 grudnia."
    ],
    tresc_en: [
      "The previous bearish USD/PLN analysis was a hit: on 21 December the rate fell to 4.1297, below the 4.1352 target.",
      "The dollar stays near its highest in more than a year as markets expect a January Fed hike (Trading Economics). We skipped the 20-session average of 4.1104 because it lies less than 1% below the price; the 50- and 100-session averages (4.0123 and 3.8916) are rising.",
      "The 4.1923 target is the 16 December high (CNBC); the last 60 sessions show no other resistance above it. The invalidation is the 10 December low of 4.0702, with the 8 December low of 4.0666 below."
    ],
    zrodla: [
      { nazwa: "Trading Economics: dolar amerykański (21 gru 2026)", url: "https://tradingeconomics.com/united-states/currency" },
      { nazwa: "CNBC: świece dzienne USD/PLN (maksima, minima i średnie z danych wykresów na stronie)", url: "https://www.cnbc.com/quotes/PLN=" }
    ]
  },
  {
    id: "2026-12-21-sp500", instrument: "sp500", data: "2026-12-21", interwal: "D1",
    kierunek: "wzrostowy", ai: true, szkic: true,
    tytul: "S&P 500 po mocnym tygodniu, celem 7 422", tytul_en: "S&P 500 after a strong week, eyeing 7,422",
    lead: "S&P 500 zamknął piątek na 7 301,33 (CNBC), w tygodniu +2,9%. Dopóki indeks nie zamknie się pod 7 181,06, bazą jest wzrost do 7 421,78.",
    lead_en: "The S&P 500 closed Friday at 7,301.33 (CNBC), up 2.9% on the week. Unless the index closes below 7,181.06, a rise to 7,421.78 is the base case.",
    poziomy: { cena: 7301.33, opory: [7421.78, 7439.02], wsparcia: [7181.06, 7055.47] },
    wynik: { status: "trafiona", data: "2026-12-24", komentarz: "24 gru S&P 500 wzrósł do 7 436,59, powyżej celu R1 7 421,78; od publikacji żadne zamknięcie nie spadło poniżej S1 7 181,06 (najniżej 7 318,07 22 gru). Źródło ceny: świece dzienne CNBC.", komentarz_en: "On 24 Dec the S&P 500 rose to 7,436.59, above the R1 target of 7,421.78; since publication no close fell below S1 7,181.06 (the lowest was 7,318.07 on 22 Dec). Price source: CNBC daily candles." },
    scenariusze: [
      { typ: "wzrostowy", tekst: "Bazowo wzrost do 7 421,78 (maksimum z 3 grudnia), a wyżej do 7 439,02 (średnia 50-sesyjna).", tekst_en: "Base case: a rise to 7,421.78 (the 3 December high), and higher to 7,439.02 (the 50-session average)." },
      { typ: "spadkowy", tekst: "Zamknięcie dnia poniżej 7 181,06 (minimum z 18 grudnia) unieważnia scenariusz; niżej wsparciem jest 7 055,47.", tekst_en: "A daily close below 7,181.06 (the 18 December low) invalidates the setup; lower support is 7,055.47." }
    ],
    tresc: [
      "Poprzednia analiza wzrostowa S&P 500 trafiła: 18 grudnia indeks doszedł do 7 317,13, powyżej celu 7 287,51.",
      "Wzrosty wspierał optymizm wokół AI i porozumienie USA i Chin o współpracy w sprawie chipów (Trading Economics). Indeks jest nad średnią 20-sesyjną 7 194, ale wciąż pod 50-sesyjną. Ryzykiem jest silny dolar i oczekiwana styczniowa podwyżka stóp Fed.",
      "Cel 7 421,78 to maksimum z 3 grudnia (CNBC), a 7 439,02 to średnia 50-sesyjna. Unieważnienie to minimum 7 181,06 z 18 grudnia, a niżej minimum 7 055,47 z 17 grudnia."
    ],
    tresc_en: [
      "The previous bullish S&P 500 analysis was a hit: on 18 December the index reached 7,317.13, above the 7,287.51 target.",
      "AI optimism and a US-China agreement to cooperate on chips supported the gains (Trading Economics). The index is above its 20-session average of 7,194 but still below the 50-session one. The risks are a strong dollar and the expected January Fed hike.",
      "The 7,421.78 target is the 3 December high (CNBC), and 7,439.02 is the 50-session average. The invalidation is the 18 December low of 7,181.06, with the 17 December low of 7,055.47 below."
    ],
    zrodla: [
      { nazwa: "Trading Economics: giełda w USA (18 gru 2026)", url: "https://tradingeconomics.com/united-states/stock-market" },
      { nazwa: "CNBC: świece dzienne S&P 500 (maksima, minima i średnie z danych wykresów na stronie)", url: "https://www.cnbc.com/quotes/.SPX" }
    ]
  },
  {
    id: "2026-12-21-nasdaq", instrument: "nasdaq", data: "2026-12-21", interwal: "D1",
    kierunek: "wzrostowy", ai: true, szkic: true,
    tytul: "Nasdaq 100 po tygodniu +5%, celem 28 296", tytul_en: "Nasdaq 100 after a 5% week, eyeing 28,296",
    lead: "Nasdaq 100 zamknął piątek na 27 826,8 (CNBC), w tygodniu +5%. Dopóki indeks nie zamknie się pod 27 245,5, bazą jest wzrost do 28 295,8.",
    lead_en: "The Nasdaq 100 closed Friday at 27,826.8 (CNBC), up 5% on the week. Unless the index closes below 27,245.5, a rise to 28,295.8 is the base case.",
    poziomy: { cena: 27826.8, opory: [28295.8, 28548.5], wsparcia: [27245.5, 26715.7] },
    scenariusze: [
      { typ: "wzrostowy", tekst: "Bazowo wzrost do 28 295,8 (maksimum z 13 listopada), a wyżej do 28 548,5 (maksimum z 12 listopada).", tekst_en: "Base case: a rise to 28,295.8 (the 13 November high), and higher to 28,548.5 (the 12 November high)." },
      { typ: "spadkowy", tekst: "Zamknięcie dnia poniżej 27 245,5 (minimum z 18 grudnia) unieważnia scenariusz; niżej wsparciem jest 26 715,7.", tekst_en: "A daily close below 27,245.5 (the 18 December low) invalidates the setup; lower support is 26,715.7." }
    ],
    tresc: [
      "Poprzednia analiza wzrostowa Nasdaq 100 trafiła: 18 grudnia indeks doszedł do 27 838,8, powyżej celu 27 747,1.",
      "Indeks odbił po dwóch sesjach rajdu spółek AI; Micron stracił jednak 6,2% po słabej prognozie (Trading Economics). Średnią 50-sesyjną 27 869 pominęliśmy, bo leży mniej niż 1% nad ceną; to pierwszy opór.",
      "Cele 28 295,8 i 28 548,5 to maksima z 13 i 12 listopada (CNBC). Unieważnienie to minimum 27 245,5 z 18 grudnia, a niżej minimum 26 715,7 z 17 grudnia."
    ],
    tresc_en: [
      "The previous bullish Nasdaq 100 analysis was a hit: on 18 December the index reached 27,838.8, above the 27,747.1 target.",
      "The index rebounded after two sessions of an AI rally; Micron, however, fell 6.2% after a weak outlook (Trading Economics). We skipped the 50-session average of 27,869 because it lies less than 1% above the price; it is the first resistance.",
      "The 28,295.8 and 28,548.5 targets are the 13 and 12 November highs (CNBC). The invalidation is the 18 December low of 27,245.5, with the 17 December low of 26,715.7 below."
    ],
    zrodla: [
      { nazwa: "Trading Economics: giełda w USA (18 gru 2026)", url: "https://tradingeconomics.com/united-states/stock-market" },
      { nazwa: "CNBC: świece dzienne Nasdaq 100 (maksima, minima i średnie z danych wykresów na stronie)", url: "https://www.cnbc.com/quotes/.NDX" }
    ]
  },
  {
    id: "2026-12-21-dax", instrument: "dax", data: "2026-12-21", interwal: "D1",
    kierunek: "wzrostowy", ai: true, szkic: true,
    tytul: "DAX nad średnią 20-sesyjną, celem 25 952", tytul_en: "DAX above its 20-session average, eyeing 25,952",
    lead: "DAX zamknął piątek na 25 464,9 (CNBC), wzrostem o 1,2%. Dopóki indeks nie zamknie się pod 25 156,3, bazą jest wzrost do 25 952,2.",
    lead_en: "The DAX closed Friday at 25,464.9 (CNBC), up 1.2%. Unless the index closes below 25,156.3, a rise to 25,952.2 is the base case.",
    poziomy: { cena: 25464.9, opory: [25952.2, 26072.2], wsparcia: [25156.3, 25003.9] },
    wynik: { status: "trafiona", data: "2026-12-22", komentarz: "22 gru DAX wzrósł do 26 069, powyżej celu R1 25 952,2; od publikacji żadne zamknięcie nie spadło poniżej S1 25 156,3 (najniżej 25 787 21 gru). Źródło ceny: świece dzienne CNBC.", komentarz_en: "On 22 Dec the DAX rose to 26,069, above the R1 target of 25,952.2; since publication no close fell below S1 25,156.3 (the lowest was 25,787 on 21 Dec). Price source: CNBC daily candles." },
    scenariusze: [
      { typ: "wzrostowy", tekst: "Bazowo wzrost do 25 952,2 (maksimum z 10 grudnia), a wyżej do 26 072,2 (maksimum z 9 grudnia).", tekst_en: "Base case: a rise to 25,952.2 (the 10 December high), and higher to 26,072.2 (the 9 December high)." },
      { typ: "spadkowy", tekst: "Zamknięcie dnia poniżej 25 156,3 (minimum z 18 grudnia) unieważnia scenariusz; niżej wsparciem jest 25 003,9.", tekst_en: "A daily close below 25,156.3 (the 18 December low) invalidates the setup; lower support is 25,003.9." }
    ],
    tresc: [
      "Poprzednia analiza spadkowa DAX nie trafiła: 18 grudnia indeks zamknął się nad poziomem unieważnienia 25 345,4.",
      "Wzrosty prowadziły Infineon i Adidas po odbiciu spółek technologicznych (Trading Economics). Średnie 20- i 50-sesyjną (25 430 i 25 654) pominęliśmy, bo leżą mniej niż 1% od ceny; średnia 50-sesyjna to pierwszy opór.",
      "Cele 25 952,2 i 26 072,2 to maksima z 10 i 9 grudnia (CNBC). Unieważnienie to minimum 25 156,3 z 18 grudnia, a niżej minimum 25 003,9 z 17 grudnia."
    ],
    tresc_en: [
      "The previous bearish DAX analysis was a miss: on 18 December the index closed above the 25,345.4 invalidation level.",
      "Infineon and Adidas led the gains as tech stocks rebounded (Trading Economics). We skipped the 20- and 50-session averages (25,430 and 25,654) because they lie less than 1% from the price; the 50-session average is the first resistance.",
      "The 25,952.2 and 26,072.2 targets are the 10 and 9 December highs (CNBC). The invalidation is the 18 December low of 25,156.3, with the 17 December low of 25,003.9 below."
    ],
    zrodla: [
      { nazwa: "Trading Economics: giełda w Niemczech (18 gru 2026)", url: "https://tradingeconomics.com/germany/stock-market" },
      { nazwa: "CNBC: świece dzienne DAX (maksima, minima i średnie z danych wykresów na stronie)", url: "https://www.cnbc.com/quotes/.GDAXI" }
    ]
  },
  {
    id: "2026-12-21-bitcoin", instrument: "btcusd", data: "2026-12-21", interwal: "D1",
    kierunek: "spadkowy", ai: true, szkic: true,
    tytul: "Bitcoin pod średnią 20-dniową, celem 43 774", tytul_en: "Bitcoin below its 20-day average, eyeing 43,774",
    lead: "Bitcoin zamknął niedzielę na 46 402,8 USD (Coinbase), pod średnią 20-dniową. Dopóki nie zamknie się nad 47 437,5, bazą jest spadek do 43 773,7.",
    lead_en: "Bitcoin closed Sunday at $46,402.8 (Coinbase), below its 20-day average. Unless it closes above 47,437.5, a fall to 43,773.7 is the base case.",
    poziomy: { cena: 46402.8, opory: [47437.5, 48001.9], wsparcia: [43773.7, 42450] },
    wynik: { status: "nietrafiona", data: "2026-12-22", komentarz: "22 gru bitcoin zamknął się na 47 976,4 USD, powyżej poziomu unieważnienia R1 47 437,5; najniższe minimum od publikacji, 44 424,5 z 21 gru, nie dotknęło celu S1 43 773,7. Źródło ceny: świece dzienne Coinbase.", komentarz_en: "On 22 Dec bitcoin closed at $47,976.4, above the R1 invalidation level of 47,437.5; the lowest low since publication, 44,424.5 on 21 Dec, did not touch the S1 target of 43,773.7. Price source: Coinbase daily candles." },
    scenariusze: [
      { typ: "spadkowy", tekst: "Bazowo spadek do 43 773,7 (minimum z 18 grudnia), a niżej do 42 450 (minimum z 16 grudnia).", tekst_en: "Base case: a fall to 43,773.7 (the 18 December low), and lower to 42,450 (the 16 December low)." },
      { typ: "wzrostowy", tekst: "Zamknięcie dnia powyżej 47 437,5 (maksimum z 19 grudnia) unieważnia scenariusz; wyżej oporem jest 48 001,9.", tekst_en: "A daily close above 47,437.5 (the 19 December high) invalidates the setup; higher resistance is 48,001.9." }
    ],
    tresc: [
      "Poprzednia analiza spadkowa bitcoina nie trafiła: 19 grudnia kurs zamknął się nad poziomem unieważnienia 46 130,5 USD.",
      "Odbicie z weekendu zatrzymało się pod średnią 20-dniową 47 213 USD, a średnie 50- i 100-dniowa (58 952 i 70 432) wciąż opadają. Silny dolar i perspektywa styczniowej podwyżki Fed ciążą aktywom ryzykownym.",
      "Cele 43 773,7 i 42 450 to minima z 18 i 16 grudnia (Coinbase). Unieważnienie to maksimum 47 437,5 z 19 grudnia, a wyżej maksimum 48 001,9 z 14 grudnia."
    ],
    tresc_en: [
      "The previous bearish bitcoin analysis was a miss: on 19 December the price closed above the $46,130.5 invalidation level.",
      "The weekend rebound stalled below the 20-day average of $47,213, and the 50- and 100-day averages (58,952 and 70,432) keep falling. A strong dollar and the prospect of a January Fed hike weigh on risk assets.",
      "The 43,773.7 and 42,450 targets are the 18 and 16 December lows (Coinbase). The invalidation is the 19 December high of 47,437.5, with the 14 December high of 48,001.9 above."
    ],
    zrodla: [
      { nazwa: "Coinbase: świece dzienne BTC-USD (maksima, minima i średnie)", url: "https://www.coinbase.com/price/bitcoin" },
      { nazwa: "Gemini: notowania BTC/USD", url: "https://www.gemini.com/prices/bitcoin" }
    ]
  },
  {
    id: "2026-12-21-zloto", instrument: "xauusd", data: "2026-12-21", interwal: "D1",
    kierunek: "spadkowy", ai: true, szkic: true,
    tytul: "Złoto na dwutygodniowym minimum, celem 3 614", tytul_en: "Gold at a two-week low, eyeing 3,614",
    lead: "Złoto zamknęło piątek na 3 657,2 USD (CNBC), najniżej od dwóch tygodni. Dopóki nie zamknie się nad 3 711,57, bazą jest spadek do 3 613,99.",
    lead_en: "Gold closed Friday at $3,657.2 (CNBC), its lowest in two weeks. Unless it closes above 3,711.57, a fall to 3,613.99 is the base case.",
    poziomy: { cena: 3657.2, opory: [3711.57, 3745.88], wsparcia: [3613.99, 3571.3] },
    wynik: { status: "trafiona", data: "2026-12-21", komentarz: "21 gru złoto spadło do 3 612,44 USD, poniżej celu S1 3 613,99; od publikacji żadne zamknięcie nie przekroczyło R1 3 711,57 (zamknięcie 21 gru: 3 618,43). Źródło ceny: świece dzienne CNBC.", komentarz_en: "On 21 Dec gold fell to $3,612.44, below the S1 target of 3,613.99; since publication no close exceeded R1 3,711.57 (the 21 Dec close was 3,618.43). Price source: CNBC daily candles." },
    scenariusze: [
      { typ: "spadkowy", tekst: "Bazowo spadek do 3 613,99 (minimum z 16 grudnia), a niżej do 3 571,3 (minimum z 2 grudnia).", tekst_en: "Base case: a fall to 3,613.99 (the 16 December low), and lower to 3,571.3 (the 2 December low)." },
      { typ: "wzrostowy", tekst: "Zamknięcie dnia powyżej 3 711,57 (maksimum z 18 grudnia) unieważnia scenariusz; wyżej oporem jest 3 745,88.", tekst_en: "A daily close above 3,711.57 (the 18 December high) invalidates the setup; higher resistance is 3,745.88." }
    ],
    tresc: [
      "Poprzednia analiza wzrostowa złota zakończyła się bez rozstrzygnięcia: przez 10 sesji cena nie dotknęła celu 3 855,09 ani nie zamknęła się pod 3 630,84.",
      "Złoto zmierza do drugiego z rzędu tygodniowego spadku przy silnym dolarze, rosnących rentownościach i około 85% szans na styczniową podwyżkę Fed (Trading Economics). Średnią 20-sesyjną 3 679 pominęliśmy, bo leży mniej niż 1% nad ceną.",
      "Cele 3 613,99 i 3 571,3 to minima z 16 i 2 grudnia (CNBC). Unieważnienie to maksimum 3 711,57 z 18 grudnia, a wyżej maksimum 3 745,88 z 14 grudnia."
    ],
    tresc_en: [
      "The previous bullish gold analysis ended without a resolution: over 10 sessions the price neither touched the 3,855.09 target nor closed below 3,630.84.",
      "Gold is heading for a second straight weekly loss amid a strong dollar, rising yields and about an 85% chance of a January Fed hike (Trading Economics). We skipped the 20-session average of 3,679 because it lies less than 1% above the price.",
      "The 3,613.99 and 3,571.3 targets are the 16 and 2 December lows (CNBC). The invalidation is the 18 December high of 3,711.57, with the 14 December high of 3,745.88 above."
    ],
    zrodla: [
      { nazwa: "Trading Economics: złoto (18 gru 2026)", url: "https://tradingeconomics.com/commodity/gold" },
      { nazwa: "CNBC: świece dzienne złota (maksima, minima i średnie z danych wykresów na stronie)", url: "https://www.cnbc.com/quotes/XAU=" }
    ]
  },
  {
    id: "2026-12-18-ropa", instrument: "wti", data: "2026-12-18", interwal: "D1",
    kierunek: "wzrostowy", ai: true, szkic: true,
    tytul: "Ropa WTI odbija od minimum, celem 83,34", tytul_en: "WTI crude rebounds from its low, eyeing 83.34",
    lead: "Ropa WTI wzrosła w czwartek o 4% do 81,51 USD (CNBC) po atakach na tankowce w Zatoce Perskiej; w piątek rano stoi w miejscu. Dopóki cena nie zamknie się pod 80,13, bazą jest wzrost do 83,34.",
    lead_en: "WTI crude rose 4% on Thursday to $81.51 (CNBC) after tanker attacks in the Persian Gulf; on Friday morning it is flat. Unless the price closes below 80.13, a rise to 83.34 is the base case.",
    poziomy: { cena: 81.51, opory: [83.34, 84.58], wsparcia: [80.13, 75.57] },
    wynik: { status: "trafiona", data: "2026-12-22", komentarz: "22 gru ropa WTI wzrosła do 84,49 USD, powyżej celu R1 83,34 (R2 84,58 nie została osiągnięta); od publikacji żadne zamknięcie nie spadło poniżej S1 80,13 (najniżej 81,25 18 gru). Źródło ceny: świece dzienne CNBC.", komentarz_en: "On 22 Dec WTI crude rose to $84.49, above the R1 target of 83.34 (R2 84.58 was not reached); since publication no close fell below S1 80.13 (the lowest was 81.25 on 18 Dec). Price source: CNBC daily candles." },
    scenariusze: [
      { typ: "wzrostowy", tekst: "Bazowo wzrost do 83,34 (maksimum z 9 grudnia), a wyżej do 84,58 (maksimum z 4 grudnia).", tekst_en: "Base case: a rise to 83.34 (the 9 December high), and higher to 84.58 (the 4 December high)." },
      { typ: "spadkowy", tekst: "Zamknięcie dnia poniżej 80,13 (minimum z 25 listopada) unieważnia scenariusz; niżej wsparciem jest 75,57.", tekst_en: "A daily close below 80.13 (the 25 November low) invalidates the setup; lower support is 75.57." }
    ],
    tresc: [
      "Poprzednia analiza spadkowa ropy nie trafiła: 17 grudnia cena zamknęła się na 81,51, powyżej poziomu unieważnienia 79,69.",
      "Ataki Iranu na statki handlowe podnoszą ryzyko zakłóceń dostaw (Trading Economics). Cena jest przy średniej 20-sesyjnej 81,90, którą pominęliśmy, bo leży mniej niż 1% nad ceną. Ryzykiem jest oczekiwana nadwyżka podaży w 2027 r.",
      "Cele 83,34 i 84,58 to maksima z 9 i 4 grudnia (CNBC). Unieważnienie to minimum 80,13 z 25 listopada, a niżej minimum 75,57 z 15 grudnia."
    ],
    tresc_en: [
      "The previous bearish crude analysis was a miss: on 17 December the price closed at 81.51, above the 79.69 invalidation level.",
      "Iranian strikes on commercial vessels raise the risk of supply disruption (Trading Economics). The price is at its 20-session average of 81.90, which we skipped because it lies less than 1% above the price. The risk is the expected supply surplus in 2027.",
      "The 83.34 and 84.58 targets are the 9 and 4 December highs (CNBC). The invalidation is the 25 November low of 80.13, with the 15 December low of 75.57 below."
    ],
    zrodla: [
      { nazwa: "Trading Economics: ropa naftowa (18 gru 2026)", url: "https://tradingeconomics.com/commodity/crude-oil" },
      { nazwa: "CNBC: świece dzienne ropy WTI (maksima, minima i średnie z danych wykresów na stronie)", url: "https://www.cnbc.com/quotes/@CL.1" }
    ]
  },
  {
    id: "2026-12-18-sp500", instrument: "sp500", data: "2026-12-18", interwal: "D1",
    kierunek: "wzrostowy", ai: true, szkic: true,
    tytul: "S&P 500 po rajdzie chipów, celem 7 288", tytul_en: "S&P 500 after the chip rally, eyeing 7,288",
    lead: "S&P 500 wzrósł w czwartek o 3,2% do 7 196,6 (CNBC) na rajdzie spółek półprzewodnikowych. Dopóki indeks nie zamknie się pod 7 055,47, bazą jest wzrost do 7 287,51.",
    lead_en: "The S&P 500 rose 3.2% on Thursday to 7,196.6 (CNBC) on a chipmaker rally. Unless the index closes below 7,055.47, a rise to 7,287.51 is the base case.",
    poziomy: { cena: 7196.6, opory: [7287.51, 7372.14], wsparcia: [7055.47, 6983.69] },
    wynik: { status: "trafiona", data: "2026-12-18", komentarz: "18 gru S&P 500 wzrósł do 7 317,13, powyżej celu R1 7 287,51; od publikacji żadne zamknięcie nie spadło poniżej S1 7 055,47 (zamknięcie 18 gru: 7 301,33). Źródło ceny: świece dzienne CNBC.", komentarz_en: "On 18 Dec the S&P 500 rose to 7,317.13, above the R1 target of 7,287.51; since publication no close fell below S1 7,055.47 (the 18 Dec close was 7,301.33). Price source: CNBC daily candles." },
    scenariusze: [
      { typ: "wzrostowy", tekst: "Bazowo wzrost do 7 287,51 (maksimum z 9 grudnia), a wyżej do 7 372,14 (maksimum z 4 grudnia).", tekst_en: "Base case: a rise to 7,287.51 (the 9 December high), and higher to 7,372.14 (the 4 December high)." },
      { typ: "spadkowy", tekst: "Zamknięcie dnia poniżej 7 055,47 (minimum z 17 grudnia) unieważnia scenariusz; niżej wsparciem jest 6 983,69.", tekst_en: "A daily close below 7,055.47 (the 17 December low) invalidates the setup; lower support is 6,983.69." }
    ],
    tresc: [
      "Poprzednia analiza wzrostowa S&P 500 trafiła: 17 grudnia indeks doszedł do 7 198,5, powyżej obu celów.",
      "Rajd prowadziły spółki półprzewodnikowe po porozumieniu Trumpa i Xi w sprawie chipów; Nvidia zyskała około 12% (Trading Economics). Indeks wrócił nad średnią 20-sesyjną 7 188, którą pominęliśmy, bo leży mniej niż 1% pod ceną. Ryzykiem są słabsze prognozy Micronu i jastrzębi Fed.",
      "Cele 7 287,51 i 7 372,14 to maksima z 9 i 4 grudnia (CNBC). Unieważnienie to minimum 7 055,47 z 17 grudnia, a niżej minimum 6 983,69 z 14 grudnia."
    ],
    tresc_en: [
      "The previous bullish S&P 500 analysis was a hit: on 17 December the index reached 7,198.5, above both targets.",
      "Chipmakers led the rally after a Trump–Xi agreement on chips; Nvidia gained about 12% (Trading Economics). The index is back above its 20-session average of 7,188, which we skipped because it lies less than 1% below the price. The risks are Micron's weaker outlook and a hawkish Fed.",
      "The 7,287.51 and 7,372.14 targets are the 9 and 4 December highs (CNBC). The invalidation is the 17 December low of 7,055.47, with the 14 December low of 6,983.69 below."
    ],
    zrodla: [
      { nazwa: "Trading Economics: giełda w USA (17 gru 2026)", url: "https://tradingeconomics.com/united-states/stock-market" },
      { nazwa: "CNBC: świece dzienne S&P 500 (maksima, minima i średnie z danych wykresów na stronie)", url: "https://www.cnbc.com/quotes/.SPX" }
    ]
  },
  {
    id: "2026-12-18-nasdaq", instrument: "nasdaq", data: "2026-12-18", interwal: "D1",
    kierunek: "wzrostowy", ai: true, szkic: true,
    tytul: "Nasdaq 100 nad średnią 20 sesji, celem 27 747", tytul_en: "Nasdaq 100 above its 20-session average, eyeing 27,747",
    lead: "Nasdaq 100 wzrósł w czwartek o 4,4% do 27 406,3 (CNBC), a w piątek rano Nikkei zyskuje około 1%. Dopóki indeks nie zamknie się pod 26 715,7, bazą jest wzrost do 27 747,1.",
    lead_en: "The Nasdaq 100 rose 4.4% on Thursday to 27,406.3 (CNBC), and on Friday morning the Nikkei gains about 1%. Unless the index closes below 26,715.7, a rise to 27,747.1 is the base case.",
    poziomy: { cena: 27406.3, opory: [27747.1, 27927.43], wsparcia: [26715.7, 26568.65] },
    wynik: { status: "trafiona", data: "2026-12-18", komentarz: "18 gru Nasdaq 100 wzrósł do 27 838,8, powyżej celu R1 27 747,1; od publikacji żadne zamknięcie nie spadło poniżej S1 26 715,7 (zamknięcie 18 gru: 27 826,8). Źródło ceny: świece dzienne CNBC.", komentarz_en: "On 18 Dec the Nasdaq 100 rose to 27,838.8, above the R1 target of 27,747.1; since publication no close fell below S1 26,715.7 (the 18 Dec close was 27,826.8). Price source: CNBC daily candles." },
    scenariusze: [
      { typ: "wzrostowy", tekst: "Bazowo wzrost do 27 747,1 (maksimum z 3 grudnia), a wyżej do 27 927,43 (średnia 50-sesyjna).", tekst_en: "Base case: a rise to 27,747.1 (the 3 December high), and higher to 27,927.43 (the 50-session average)." },
      { typ: "spadkowy", tekst: "Zamknięcie dnia poniżej 26 715,7 (minimum z 17 grudnia) unieważnia scenariusz; niżej wsparciem jest 26 568,65 (średnia 20-sesyjna).", tekst_en: "A daily close below 26,715.7 (the 17 December low) invalidates the setup; lower support is 26,568.65 (the 20-session average)." }
    ],
    tresc: [
      "Poprzednia analiza spadkowa Nasdaq 100 nie trafiła: 17 grudnia indeks zamknął się na 27 406,3, powyżej poziomu unieważnienia 26 863,46.",
      "Nvidia zyskała około 12%, a AMD i Micron też mocno rosły po porozumieniu w sprawie chipów (Trading Economics). Indeks jest nad średnią 20-sesyjną 26 569. Ryzykiem są słabsze prognozy przychodów Micronu i oczekiwana podwyżka stóp Fed w styczniu.",
      "Cele 27 747,1 i 27 927,43 to maksimum z 3 grudnia i średnia 50-sesyjna (CNBC). Unieważnienie to minimum 26 715,7 z 17 grudnia, a niżej średnia 20-sesyjna 26 568,65."
    ],
    tresc_en: [
      "The previous bearish Nasdaq 100 analysis was a miss: on 17 December the index closed at 27,406.3, above the 26,863.46 invalidation level.",
      "Nvidia gained about 12%, and AMD and Micron also rose sharply after the chip agreement (Trading Economics). The index is above its 20-session average of 26,569. The risks are Micron's weaker revenue outlook and the expected Fed hike in January.",
      "The 27,747.1 and 27,927.43 targets are the 3 December high and the 50-session average (CNBC). The invalidation is the 17 December low of 26,715.7, with the 20-session average of 26,568.65 below."
    ],
    zrodla: [
      { nazwa: "Trading Economics: giełda w USA (17 gru 2026)", url: "https://tradingeconomics.com/united-states/stock-market" },
      { nazwa: "CNBC: świece dzienne Nasdaq 100 (maksima, minima i średnie z danych wykresów na stronie)", url: "https://www.cnbc.com/quotes/.NDX" }
    ]
  },
  {
    id: "2026-12-18-gbpusd", instrument: "gbpusd", data: "2026-12-18", interwal: "D1",
    kierunek: "wzrostowy", ai: true, szkic: true,
    tytul: "GBP/USD po decyzji BoE, celem 1,2927", tytul_en: "GBP/USD after the BoE decision, eyeing 1.2927",
    lead: "GBP/USD zamknął czwartek na 1,2786 (CNBC), a w piątek rano kurs jest przy 1,2802. Dolar oddaje część wzrostów; dopóki kurs nie zamknie się pod 1,2711, bazą jest odbicie do 1,2927.",
    lead_en: "GBP/USD closed Thursday at 1.2786 (CNBC), and on Friday morning the rate is at 1.2802. The dollar gives back some gains; unless the rate closes below 1.2711, a rebound to 1.2927 is the base case.",
    poziomy: { cena: 1.2786, opory: [1.2927, 1.2984], wsparcia: [1.2711] },
    wynik: { status: "nietrafiona", data: "2026-12-30", komentarz: "30 gru GBP/USD zamknął się na 1,2701, poniżej S1 1,2711, zanim kurs doszedł do celu R1 1,2927 (najwyżej 1,2823). Źródło ceny: świece dzienne CNBC.", komentarz_en: "On 30 Dec GBP/USD closed at 1.2701, below S1 1.2711, before reaching the R1 target of 1.2927 (the highest was 1.2823). Price source: CNBC daily candles." },
    scenariusze: [
      { typ: "wzrostowy", tekst: "Bazowo odbicie do 1,2927 (maksimum z 14 grudnia), a wyżej do 1,2984 (średnia 20-sesyjna).", tekst_en: "Base case: a rebound to 1.2927 (the 14 December high), and higher to 1.2984 (the 20-session average)." },
      { typ: "spadkowy", tekst: "Zamknięcie dnia poniżej 1,2711 (minimum z 17 grudnia) unieważnia scenariusz; niżej w danych CNBC od czerwca nie ma wsparcia.", tekst_en: "A daily close below 1.2711 (the 17 December low) invalidates the setup; there is no lower support in the CNBC data since June." }
    ],
    tresc: [
      "Poprzednia analiza wzrostowa GBP/USD nie trafiła: 16 grudnia kurs zamknął się na 1,2754, poniżej poziomu unieważnienia 1,2838.",
      "Bank Anglii utrzymał stopę na 4,00%, ale czterech z dziewięciu członków głosowało za podwyżką, więc kolejna podwyżka pozostaje możliwa. Dolar cofa się z 21-miesięcznego maksimum. Scenariusz jest kontrariański wobec trendu.",
      "Cele 1,2927 i 1,2984 to maksimum z 14 grudnia i średnia 20-sesyjna (CNBC). Unieważnienie to minimum 1,2711 z 17 grudnia; leży mniej niż 1% pod ceną, ale niższego poziomu w danych nie ma."
    ],
    tresc_en: [
      "The previous bullish GBP/USD analysis was a miss: on 16 December the rate closed at 1.2754, below the 1.2838 invalidation level.",
      "The Bank of England held at 4.00%, but four of nine members voted for a hike, so another hike remains possible. The dollar is easing from a 21-month high. The setup runs against the trend.",
      "The 1.2927 and 1.2984 targets are the 14 December high and the 20-session average (CNBC). The invalidation is the 17 December low of 1.2711; it lies less than 1% below the price, but there is no lower level in the data."
    ],
    zrodla: [
      { nazwa: "Trading Economics: stopy procentowe w Wielkiej Brytanii (17 gru 2026)", url: "https://tradingeconomics.com/united-kingdom/interest-rate" },
      { nazwa: "CNBC: świece dzienne GBP/USD (maksima, minima i średnie z danych wykresów na stronie)", url: "https://www.cnbc.com/quotes/GBP=" }
    ]
  },
  {
    id: "2026-12-17-bitcoin", instrument: "btcusd", data: "2026-12-17", interwal: "D1",
    kierunek: "spadkowy", ai: true, szkic: true,
    tytul: "Bitcoin pod średnimi, celem 42 450", tytul_en: "Bitcoin below its averages, eyeing 42,450",
    lead: "Bitcoin zamknął środę na 43 982,3 USD (Coinbase), a w czwartek rano odbija do około 45 100 (Gemini). Dopóki cena nie zamknie się nad 46 130,5, bazą jest powrót do środowego minimum 42 450.",
    lead_en: "Bitcoin closed Wednesday at $43,982.3 (Coinbase), and on Thursday morning bounces to around 45,100 (Gemini). Unless the price closes above 46,130.5, a return to Wednesday's low of 42,450 is the base case.",
    poziomy: { cena: 43982.3, opory: [46130.5, 48001.9], wsparcia: [42450.0, 41601.7] },
    wynik: { status: "nietrafiona", data: "2026-12-19", komentarz: "19 gru bitcoin zamknął się na 47 045,3 USD, powyżej poziomu unieważnienia R1 46 130,5; najniższe minimum od publikacji, 43 773,7 z 18 gru, nie dotknęło celu S1 42 450. Źródło ceny: świece dzienne Coinbase.", komentarz_en: "On 19 Dec bitcoin closed at $47,045.3, above the R1 invalidation level of 46,130.5; the lowest low since publication, 43,773.7 on 18 Dec, did not touch the S1 target of 42,450. Price source: Coinbase daily candles." },
    scenariusze: [
      { typ: "spadkowy", tekst: "Bazowo spadek do 42 450 (minimum z 16 grudnia), a niżej do 41 601,7 (minimum z 4 grudnia).", tekst_en: "Base case: a fall to 42,450 (the 16 December low), and lower to 41,601.7 (the 4 December low)." },
      { typ: "wzrostowy", tekst: "Zamknięcie dnia powyżej 46 130,5 (maksimum z 15 grudnia) unieważnia scenariusz; dalej oporem jest 48 001,9.", tekst_en: "A daily close above 46,130.5 (the 15 December high) invalidates the setup; further resistance is 48,001.9." }
    ],
    tresc: [
      "Poprzednia analiza spadkowa bitcoina trafiła: 16 grudnia cena zeszła do 42 450, poniżej celu 42 883,6.",
      "Bitcoin jest daleko pod średnimi 20 i 50 dni (50 638 i 62 193), a dolar blisko najwyższego poziomu od marca 2025 r. Ryzykiem jest odbicie spółek technologicznych, które w nocy pociągnęło Nikkei o 2,8% w górę.",
      "Cele 42 450 i 41 601,7 to minima z 16 i 4 grudnia (Coinbase). Unieważnienie to maksimum 46 130,5 z 15 grudnia, a wyżej opór 48 001,9 z 14 grudnia."
    ],
    tresc_en: [
      "The previous bearish bitcoin analysis was a hit: on 16 December the price fell to 42,450, below the 42,883.6 target.",
      "Bitcoin is far below its 20- and 50-day averages (50,638 and 62,193), and the dollar is near its highest since March 2025. The risk is a tech rebound, which lifted the Nikkei 2.8% overnight.",
      "The 42,450 and 41,601.7 targets are the 16 and 4 December lows (Coinbase). The invalidation is the 15 December high of 46,130.5, with resistance at 48,001.9 from 14 December above."
    ],
    zrodla: [
      { nazwa: "Gemini: notowanie BTC/USD (17 gru 2026)", url: "https://www.gemini.com/prices/bitcoin" },
      { nazwa: "Coinbase: świece dzienne BTC/USD (maksima, minima i średnie)", url: "https://www.coinbase.com/price/bitcoin" }
    ]
  },
  {
    id: "2026-12-17-ropa", instrument: "wti", data: "2026-12-17", interwal: "D1",
    kierunek: "spadkowy", ai: true, szkic: true,
    tytul: "Ropa WTI odbija pod oporem, celem 75,57", tytul_en: "WTI crude bounces below resistance, eyeing 75.57",
    lead: "Ropa WTI wzrosła w środę do 78,34 USD (CNBC), a w czwartek rano zyskuje około 1,6% do 79,6 na atakach na tankowce w Zatoce Perskiej. Dopóki cena nie zamknie się nad 79,69, bazą jest powrót do minimum 75,57.",
    lead_en: "WTI crude rose on Wednesday to $78.34 (CNBC), and on Thursday morning gains about 1.6% to 79.6 on tanker attacks in the Persian Gulf. Unless the price closes above 79.69, a return to the 75.57 low is the base case.",
    poziomy: { cena: 78.34, opory: [79.69, 81.39], wsparcia: [75.57, 74.57] },
    wynik: { status: "nietrafiona", data: "2026-12-17", komentarz: "17 gru ropa WTI zamknęła się na 81,51 USD, powyżej poziomu unieważnienia R1 79,69; najniższe minimum od publikacji, 80,92, nie dotknęło celu S1 75,57. Źródło ceny: świece dzienne CNBC.", komentarz_en: "On 17 Dec WTI crude closed at $81.51, above the R1 invalidation level of 79.69; the lowest low since publication, 80.92, did not touch the S1 target of 75.57. Price source: CNBC daily candles." },
    scenariusze: [
      { typ: "spadkowy", tekst: "Bazowo spadek do 75,57 (minimum z 15 grudnia), a niżej do 74,57 (minimum z 6 sierpnia).", tekst_en: "Base case: a fall to 75.57 (the 15 December low), and lower to 74.57 (the 6 August low)." },
      { typ: "wzrostowy", tekst: "Zamknięcie dnia powyżej 79,69 (maksimum z 16 grudnia) unieważnia scenariusz; dalej oporem jest 81,39.", tekst_en: "A daily close above 79.69 (the 16 December high) invalidates the setup; further resistance is 81.39." }
    ],
    tresc: [
      "Poprzednia analiza spadkowa ropy trafiła: 15 grudnia cena zeszła do 75,57, poniżej celu 75,68.",
      "Rynek oczekuje nadwyżki podaży w 2027 r., a cena jest pod średnimi 20 i 50 sesji (81,98 i 89,35). Ryzykiem są ataki na tankowce w rejonie Ormuzu; w czwartek rano cena jest już blisko poziomu unieważnienia.",
      "Cele 75,57 i 74,57 to minima z 15 grudnia i 6 sierpnia (CNBC). Unieważnienie to maksimum 79,69 z 16 grudnia, a wyżej opór 81,39 z 11 grudnia."
    ],
    tresc_en: [
      "The previous bearish crude analysis was a hit: on 15 December the price fell to 75.57, below the 75.68 target.",
      "Markets expect a supply surplus in 2027, and the price is below its 20- and 50-session averages (81.98 and 89.35). The risk is tanker attacks around Hormuz; on Thursday morning the price is already near the invalidation level.",
      "The 75.57 and 74.57 targets are the 15 December and 6 August lows (CNBC). The invalidation is the 16 December high of 79.69, with resistance at 81.39 from 11 December above."
    ],
    zrodla: [
      { nazwa: "Trading Economics: ropa naftowa (17 gru 2026)", url: "https://tradingeconomics.com/commodity/crude-oil" },
      { nazwa: "CNBC: świece dzienne ropy WTI (maksima, minima i średnie z danych wykresów na stronie)", url: "https://www.cnbc.com/quotes/@CL.1" }
    ]
  },
  {
    id: "2026-12-17-dax", instrument: "dax", data: "2026-12-17", interwal: "D1",
    kierunek: "spadkowy", ai: true, szkic: true,
    tytul: "DAX na minimum od czerwca, celem 24 557", tytul_en: "DAX at its lowest since June, eyeing 24,557",
    lead: "DAX spadł w środę o 1,3% do 24 823,4 (CNBC) po słabszym PMI w Niemczech; dziś decyzja EBC. Dopóki indeks nie zamknie się nad 25 345,4, bazą jest spadek do czerwcowego minimum 24 556,8.",
    lead_en: "The DAX fell 1.3% on Wednesday to 24,823.4 (CNBC) after a weaker German PMI; the ECB decides today. Unless the index closes above 25,345.4, a fall to the June low of 24,556.8 is the base case.",
    poziomy: { cena: 24823.4, opory: [25345.4, 25411.09], wsparcia: [24556.8, 24421.8] },
    wynik: { status: "nietrafiona", data: "2026-12-18", komentarz: "18 gru DAX zamknął się na 25 464,9, powyżej poziomu unieważnienia R1 25 345,4; najniższe minimum od publikacji, 25 003,9 z 17 gru, nie dotknęło celu S1 24 556,8. Źródło ceny: świece dzienne CNBC.", komentarz_en: "On 18 Dec the DAX closed at 25,464.9, above the R1 invalidation level of 25,345.4; the lowest low since publication, 25,003.9 on 17 Dec, did not touch the S1 target of 24,556.8. Price source: CNBC daily candles." },
    scenariusze: [
      { typ: "spadkowy", tekst: "Bazowo spadek do 24 556,8 (minimum z 29 czerwca), a niżej do 24 421,8 (minimum z 12 czerwca).", tekst_en: "Base case: a fall to 24,556.8 (the 29 June low), and lower to 24,421.8 (the 12 June low)." },
      { typ: "wzrostowy", tekst: "Zamknięcie dnia powyżej 25 345,4 (maksimum z 15 grudnia) unieważnia scenariusz; dalej oporem jest 25 411,09 (średnia 20-sesyjna).", tekst_en: "A daily close above 25,345.4 (the 15 December high) invalidates the setup; further resistance is 25,411.09 (the 20-session average)." }
    ],
    tresc: [
      "Poprzednia analiza spadkowa DAX trafiła: 16 grudnia indeks zszedł do 24 778,4, poniżej celu 24 890,8.",
      "Indeks jest pod średnimi 20, 50 i 100 sesji, a rynek oczekuje dziś podwyżki stóp EBC o 25 pb. Maksimum 25 054,2 z 16 grudnia pominęliśmy, bo leży mniej niż 1% nad ceną. Ryzykiem jest odbicie spółek technologicznych w Azji i w USA.",
      "Cele 24 556,8 i 24 421,8 to minima z 29 i 12 czerwca (CNBC). Unieważnienie to maksimum 25 345,4 z 15 grudnia, a wyżej średnia 20-sesyjna 25 411,09."
    ],
    tresc_en: [
      "The previous bearish DAX analysis was a hit: on 16 December the index fell to 24,778.4, below the 24,890.8 target.",
      "The index is below its 20-, 50- and 100-session averages, and markets expect a 25bp ECB hike today. We skipped the 25,054.2 high from 16 December because it lies less than 1% above the price. The risk is the tech rebound in Asia and the US.",
      "The 24,556.8 and 24,421.8 targets are the 29 and 12 June lows (CNBC). The invalidation is the 15 December high of 25,345.4, with the 20-session average of 25,411.09 above."
    ],
    zrodla: [
      { nazwa: "Trading Economics: DAX (16 gru 2026)", url: "https://tradingeconomics.com/germany/stock-market" },
      { nazwa: "CNBC: świece dzienne DAX (maksima, minima i średnie z danych wykresów na stronie)", url: "https://www.cnbc.com/quotes/.GDAXI" }
    ]
  },
  {
    id: "2026-12-17-eurusd", instrument: "eurusd", data: "2026-12-17", interwal: "D1",
    kierunek: "wzrostowy", ai: true, szkic: true,
    tytul: "EUR/USD przed EBC, celem odbicia 1,0778", tytul_en: "EUR/USD ahead of the ECB, rebound target 1.0778",
    lead: "EUR/USD spadł w środę o 0,9% do 1,0666 (CNBC), najniżej w danych od czerwca, a w czwartek rano odbija do 1,0679. Podwyżka stóp EBC może wesprzeć euro; scenariusz unieważnia zamknięcie poniżej 1,0662.",
    lead_en: "EUR/USD fell 0.9% on Wednesday to 1.0666 (CNBC), the lowest in the data since June, and on Thursday morning rebounds to 1.0679. An ECB hike could support the euro; a close below 1.0662 invalidates the setup.",
    poziomy: { cena: 1.0666, opory: [1.0778, 1.0794], wsparcia: [1.0662] },
    wynik: { status: "nietrafiona", data: "2026-12-29", komentarz: "29 gru EUR/USD zamknął się na 1,0624, poniżej S1 1,0662, zanim kurs doszedł do celu R1 1,0778 (najwyżej 1,0745 18 gru). Źródło ceny: świece dzienne CNBC.", komentarz_en: "On 29 Dec EUR/USD closed at 1.0624, below S1 1.0662, before reaching the R1 target of 1.0778 (the highest was 1.0745 on 18 Dec). Price source: CNBC daily candles." },
    scenariusze: [
      { typ: "wzrostowy", tekst: "Bazowo odbicie do 1,0778 (maksimum z 15 grudnia), a wyżej do 1,0794 (maksimum z 14 grudnia).", tekst_en: "Base case: a rebound to 1.0778 (the 15 December high), and higher to 1.0794 (the 14 December high)." },
      { typ: "spadkowy", tekst: "Zamknięcie dnia poniżej 1,0662 (minimum z 16 grudnia) unieważnia scenariusz; niżej w danych CNBC od czerwca nie ma wsparcia.", tekst_en: "A daily close below 1.0662 (the 16 December low) invalidates the setup; there is no lower support in the CNBC data since June." }
    ],
    tresc: [
      "Poprzednia analiza wzrostowa EUR/USD nie trafiła: 16 grudnia kurs zamknął się na 1,0666, poniżej poziomu unieważnienia 1,0736.",
      "Konsensus zakłada dziś podwyżkę stóp EBC do 2,90% (Trading Economics), co może wesprzeć euro. Dolar jest jednak blisko najwyższego poziomu od marca 2025 r., więc scenariusz jest kontrariański.",
      "Cele 1,0778 i 1,0794 to maksima z 15 i 14 grudnia (CNBC). Unieważnienie to minimum 1,0662 z 16 grudnia; leży mniej niż 1% pod ceną, ale niższego poziomu w danych nie ma."
    ],
    tresc_en: [
      "The previous bullish EUR/USD analysis was a miss: on 16 December the rate closed at 1.0666, below the 1.0736 invalidation level.",
      "Consensus expects an ECB hike to 2.90% today (Trading Economics), which could support the euro. The dollar, however, is near its highest since March 2025, so the setup is contrarian.",
      "The 1.0778 and 1.0794 targets are the 15 and 14 December highs (CNBC). The invalidation is the 16 December low of 1.0662; it lies less than 1% below the price, but there is no lower level in the data."
    ],
    zrodla: [
      { nazwa: "Trading Economics: stopy procentowe w strefie euro (kalendarz)", url: "https://tradingeconomics.com/euro-area/interest-rate" },
      { nazwa: "CNBC: świece dzienne EUR/USD (maksima, minima i średnie z danych wykresów na stronie)", url: "https://www.cnbc.com/quotes/EUR=" }
    ]
  },
  {
    id: "2026-12-17-usdpln", instrument: "usdpln", data: "2026-12-17", interwal: "D1",
    kierunek: "spadkowy", ai: true, szkic: true,
    tytul: "USD/PLN na maksimum, celem 4,1352", tytul_en: "USD/PLN at a high, eyeing 4.1352",
    lead: "USD/PLN wzrósł w środę o 1% do 4,1845 (CNBC), najwyżej w danych od czerwca. W czwartek rano dolar lekko słabnie (indeks -0,1%). Dopóki kurs nie zamknie się nad 4,1923, bazą jest cofnięcie do 4,1352.",
    lead_en: "USD/PLN rose 1% on Wednesday to 4.1845 (CNBC), the highest in the data since June. On Thursday morning the dollar weakens slightly (index -0.1%). Unless the rate closes above 4.1923, a pullback to 4.1352 is the base case.",
    poziomy: { cena: 4.1845, opory: [4.1923], wsparcia: [4.1352, 4.0981] },
    wynik: { status: "trafiona", data: "2026-12-21", komentarz: "21 gru USD/PLN spadł do 4,1297, poniżej celu S1 4,1352; od publikacji żadne zamknięcie nie przekroczyło R1 4,1923 (najwyżej 4,1464 18 gru). Źródło ceny: świece dzienne CNBC.", komentarz_en: "On 21 Dec USD/PLN fell to 4.1297, below the S1 target of 4.1352; since publication no close exceeded R1 4.1923 (the highest was 4.1464 on 18 Dec). Price source: CNBC daily candles." },
    scenariusze: [
      { typ: "spadkowy", tekst: "Bazowo cofnięcie do 4,1352 (minimum z 16 grudnia), a niżej do 4,0981 (średnia 20-sesyjna).", tekst_en: "Base case: a pullback to 4.1352 (the 16 December low), and lower to 4.0981 (the 20-session average)." },
      { typ: "wzrostowy", tekst: "Zamknięcie dnia powyżej 4,1923 (maksimum z 16 grudnia) unieważnia scenariusz; wyżej w danych CNBC od czerwca nie ma oporu.", tekst_en: "A daily close above 4.1923 (the 16 December high) invalidates the setup; there is no higher resistance in the CNBC data since June." }
    ],
    tresc: [
      "Poprzednia analiza spadkowa USD/PLN nie trafiła: 16 grudnia kurs zamknął się na 4,1845, powyżej poziomu unieważnienia 4,1659.",
      "Środowy wzrost wynikał z umocnienia dolara po mocnej sprzedaży detalicznej w USA. Podwyżka stóp EBC może wesprzeć waluty europejskie, w tym złotego. Scenariusz jest kontrariański wobec trendu.",
      "Cel 4,1352 to minimum z 16 grudnia, a 4,0981 to średnia 20-sesyjna (CNBC). Unieważnienie to maksimum 4,1923 z 16 grudnia; leży mniej niż 1% nad ceną, ale wyższego poziomu w danych nie ma."
    ],
    tresc_en: [
      "The previous bearish USD/PLN analysis was a miss: on 16 December the rate closed at 4.1845, above the 4.1659 invalidation level.",
      "Wednesday's rise came from dollar strength after strong US retail sales. An ECB hike could support European currencies, including the zloty. The setup runs against the trend.",
      "The 4.1352 target is the 16 December low and 4.0981 is the 20-session average (CNBC). The invalidation is the 16 December high of 4.1923; it lies less than 1% above the price, but there is no higher level in the data."
    ],
    zrodla: [
      { nazwa: "Trading Economics: dolar amerykański (17 gru 2026)", url: "https://tradingeconomics.com/united-states/currency" },
      { nazwa: "CNBC: świece dzienne USD/PLN (maksima, minima i średnie z danych wykresów na stronie)", url: "https://www.cnbc.com/quotes/PLN=" }
    ]
  },
  {
    id: "2026-12-16-sp500", instrument: "sp500", data: "2026-12-16", interwal: "D1",
    kierunek: "wzrostowy", ai: true, szkic: true,
    tytul: "S&P 500 przy listopadowym minimum, celem odbicia 7 025", tytul_en: "S&P 500 at the November low, rebound target 7,025",
    lead: "S&P 500 spadł we wtorek o 1,3% do 6 893,46 (CNBC), tuż nad listopadowym minimum 6 882,66. Scenariusz odbicia do 7 025 jest kontrariański; unieważnia go zamknięcie poniżej 6 882,66.",
    lead_en: "The S&P 500 fell 1.3% on Tuesday to 6,893.46 (CNBC), just above the November low of 6,882.66. The rebound case to 7,025 is contrarian; a close below 6,882.66 invalidates it.",
    poziomy: { cena: 6893.46, opory: [7025.14, 7124.74], wsparcia: [6882.66] },
    wynik: { status: "trafiona", data: "2026-12-17", komentarz: "17 gru S&P 500 wzrósł do 7 198,5, powyżej celów R1 7 025,14 i R2 7 124,74; od publikacji żadne zamknięcie nie spadło poniżej S1 6 882,66 (najniżej 6 974,08 16 gru). Źródło ceny: świece dzienne CNBC.", komentarz_en: "On 17 Dec the S&P 500 rose to 7,198.5, above the R1 target of 7,025.14 and R2 of 7,124.74; since publication no close fell below S1 6,882.66 (the lowest was 6,974.08 on 16 Dec). Price source: CNBC daily candles." },
    scenariusze: [
      { typ: "wzrostowy", tekst: "Bazowo odbicie do 7 025,14 (maksimum z 15 grudnia), a wyżej do 7 124,74 (maksimum z 11 grudnia).", tekst_en: "Base case: a rebound to 7,025.14 (the 15 December high), and higher to 7,124.74 (the 11 December high)." },
      { typ: "spadkowy", tekst: "Zamknięcie dnia poniżej 6 882,66 (minimum z 20 listopada) unieważnia scenariusz; niżej w danych CNBC od czerwca nie ma wsparcia.", tekst_en: "A daily close below 6,882.66 (the 20 November low) invalidates the setup; there is no lower support in the CNBC data since June." }
    ],
    tresc: [
      "Poprzednia analiza spadkowa S&P 500 trafiła: 15 grudnia indeks zszedł do 6 893,32, poniżej celu 6 970,11.",
      "Indeks jest daleko pod średnimi 20, 50 i 100 sesji (7 213, 7 477 i 7 571), a bazowa inflacja PPI i jastrzębi Fed ciążą rynkowi. Scenariusz zakłada odbicie od listopadowego minimum i jest kontrariański wobec trendu.",
      "Cele 7 025,14 i 7 124,74 to maksima z 15 i 11 grudnia (CNBC). Unieważnienie to minimum 6 882,66 z 20 listopada; leży mniej niż 1% pod ceną, ale niższego poziomu w danych nie ma."
    ],
    tresc_en: [
      "The previous bearish S&P 500 analysis was a hit: on 15 December the index fell to 6,893.32, below the 6,970.11 target.",
      "The index is far below its 20-, 50- and 100-session averages (7,213, 7,477 and 7,571), and core PPI inflation and a hawkish Fed weigh on the market. The setup assumes a rebound from the November low and runs against the trend.",
      "The 7,025.14 and 7,124.74 targets are the 15 and 11 December highs (CNBC). The invalidation is the 20 November low of 6,882.66; it lies less than 1% below the price, but there is no lower level in the data."
    ],
    zrodla: [
      { nazwa: "Trading Economics: giełda w USA (15 gru 2026)", url: "https://tradingeconomics.com/united-states/stock-market" },
      { nazwa: "CNBC: świece dzienne S&P 500 (maksima, minima i średnie z danych wykresów na stronie)", url: "https://www.cnbc.com/quotes/.SPX" }
    ]
  },
  {
    id: "2026-12-16-usdjpy", instrument: "usdjpy", data: "2026-12-16", interwal: "D1",
    kierunek: "wzrostowy", ai: true, szkic: true,
    tytul: "USD/JPY nad średnimi, celem 163,73", tytul_en: "USD/JPY above its averages, eyeing 163.73",
    lead: "USD/JPY zamknął wtorek na 161,80 (CNBC), a w środę rano kurs jest przy 162,00. Dopóki kurs nie zamknie się pod 160,13, bazą jest wzrost do lipcowego maksimum 163,73.",
    lead_en: "USD/JPY closed Tuesday at 161.80 (CNBC), and on Wednesday morning the rate is at 162.00. Unless the rate closes below 160.13, a rise to the July high of 163.73 is the base case.",
    poziomy: { cena: 161.8, opory: [163.73, 163.98], wsparcia: [160.13, 159.067] },
    wynik: { status: "bez rozstrzygnięcia", data: "2026-12-29", komentarz: "Po 10 sesjach USD/JPY nie doszedł do celu R1 163,73 (najwyżej 162,90 28 gru) ani nie zamknął się poniżej S1 160,13 (najniżej 160,76). Źródło ceny: świece dzienne CNBC.", komentarz_en: "After 10 sessions USD/JPY neither reached the R1 target of 163.73 (the highest was 162.90 on 28 Dec) nor closed below S1 160.13 (the lowest was 160.76). Price source: CNBC daily candles." },
    scenariusze: [
      { typ: "wzrostowy", tekst: "Bazowo wzrost do 163,73 (maksimum z 30 lipca), a wyżej do 163,98 (maksimum z 23 lipca).", tekst_en: "Base case: a rise to 163.73 (the 30 July high), and higher to 163.98 (the 23 July high)." },
      { typ: "spadkowy", tekst: "Zamknięcie dnia poniżej 160,13 (minimum z 8 grudnia) unieważnia scenariusz; niżej wsparciem jest 159,067 (średnia 50-sesyjna).", tekst_en: "A daily close below 160.13 (the 8 December low) invalidates the setup; lower support is 159.067 (the 50-session average)." }
    ],
    tresc: [
      "Poprzednia analiza wzrostowa USD/JPY minęła bez rozstrzygnięcia: przez 10 sesji kurs nie dotknął celu 162,83.",
      "Kurs jest nad średnimi 20, 50 i 100 sesji (160,26, 159,07 i 158,44), a rynek oczekuje dalszych podwyżek stóp Fed. Słaby eksport Japonii w listopadzie (Trading Economics) nie wspiera jena. Średnią 20-sesyjną 160,26 pominęliśmy, bo leży mniej niż 1% pod ceną. Ryzykiem jest interwencja władz Japonii.",
      "Cele 163,73 i 163,98 to maksima z 30 i 23 lipca (CNBC). Unieważnienie to minimum 160,13 z 8 grudnia, a niżej średnia 50-sesyjna 159,067."
    ],
    tresc_en: [
      "The previous bullish USD/JPY analysis expired without a resolution: over 10 sessions the rate did not touch the 162.83 target.",
      "The rate is above its 20-, 50- and 100-session averages (160.26, 159.07 and 158.44), and markets expect more Fed hikes. Weak Japanese exports in November (Trading Economics) do not support the yen. We skipped the 20-session average of 160.26 because it lies less than 1% below the price. The risk is intervention by Japanese authorities.",
      "The 163.73 and 163.98 targets are the 30 and 23 July highs (CNBC). The invalidation is the 8 December low of 160.13, with the 50-session average of 159.067 below."
    ],
    zrodla: [
      { nazwa: "Trading Economics: giełda w Japonii (16 gru 2026)", url: "https://tradingeconomics.com/japan/stock-market" },
      { nazwa: "CNBC: świece dzienne USD/JPY (maksima, minima i średnie z danych wykresów na stronie)", url: "https://www.cnbc.com/quotes/JPY=" }
    ]
  },
  {
    id: "2026-12-15-srebro", instrument: "xagusd", data: "2026-12-15", interwal: "D1",
    kierunek: "spadkowy", ai: true, szkic: true,
    tytul: "Srebro pod średnią 20 sesji, celem 41,08", tytul_en: "Silver below its 20-session average, eyeing 41.08",
    lead: "Srebro spadło w poniedziałek o 4,2% do 41,93 USD (CNBC), a we wtorek rano odbija o około 1,5% do 42,5. Dopóki cena nie zamknie się nad średnią 20-sesyjną 43,88, bazą jest spadek do 41,08.",
    lead_en: "Silver fell 4.2% on Monday to $41.93 (CNBC), and on Tuesday morning bounces about 1.5% to 42.5. Unless the price closes above the 20-session average of 43.88, a fall to 41.08 is the base case.",
    poziomy: { cena: 41.932, opory: [43.879, 44.241], wsparcia: [41.079, 40.66] },
    wynik: { status: "trafiona", data: "2026-12-22", komentarz: "22 gru srebro spadło do 40,70 USD, poniżej celu S1 41,079; od publikacji żadne zamknięcie nie przekroczyło R1 43,879 (najwyżej 43,358 17 gru). Źródło ceny: świece dzienne CNBC.", komentarz_en: "On 22 Dec silver fell to $40.70, below the S1 target of 41.079; since publication no close exceeded R1 43.879 (the highest was 43.358 on 17 Dec). Price source: CNBC daily candles." },
    scenariusze: [
      { typ: "spadkowy", tekst: "Bazowo spadek do 41,079 (minimum z 27 listopada), a niżej do 40,66 (minimum z 24 listopada).", tekst_en: "Base case: a fall to 41.079 (the 27 November low), and lower to 40.66 (the 24 November low)." },
      { typ: "wzrostowy", tekst: "Zamknięcie dnia powyżej 43,879 (średnia 20-sesyjna) unieważnia scenariusz; dalej oporem jest 44,241.", tekst_en: "A daily close above 43.879 (the 20-session average) invalidates the setup; further resistance is 44.241." }
    ],
    tresc: [
      "Poprzednia analiza spadkowa srebra trafiła: 14 grudnia cena zeszła do 41,70, poniżej celu 42,22.",
      "Dolar jest najwyżej od marca 2025 r., a rynek oczekuje kolejnych podwyżek stóp Fed (Trading Economics). Srebro jest pod średnimi 20 i 50 sesji (43,88 i 50,41). Ryzykiem jest dzisiejsza inflacja PPI w USA i dalsze odbicie po dużych spadkach.",
      "Cele 41,079 i 40,66 to minima z 27 i 24 listopada (CNBC). Unieważnienie to średnia 20-sesyjna 43,879, a wyżej opór 44,241 (maksimum z 14 grudnia)."
    ],
    tresc_en: [
      "The previous bearish silver analysis was a hit: on 14 December the price fell to 41.70, below the 42.22 target.",
      "The dollar is at its highest since March 2025, and markets expect more Fed hikes (Trading Economics). Silver is below its 20- and 50-session averages (43.88 and 50.41). The risks are today's US PPI inflation and a further rebound after heavy losses.",
      "The 41.079 and 40.66 targets are the 27 and 24 November lows (CNBC). The invalidation is the 20-session average at 43.879, with resistance at 44.241 (the 14 December high) above."
    ],
    zrodla: [
      { nazwa: "Trading Economics: srebro (15 gru 2026)", url: "https://tradingeconomics.com/commodity/silver" },
      { nazwa: "CNBC: świece dzienne srebra (maksima, minima i średnie z danych wykresów na stronie)", url: "https://www.cnbc.com/quotes/XAG=" }
    ]
  },
  {
    id: "2026-12-15-bitcoin", instrument: "btcusd", data: "2026-12-15", interwal: "D1",
    kierunek: "spadkowy", ai: true, szkic: true,
    tytul: "Bitcoin spada dalej, celem 42 884", tytul_en: "Bitcoin keeps falling, eyeing 42,884",
    lead: "Bitcoin zamknął poniedziałek na 45 702,6 USD (Coinbase), a we wtorek rano spadł do około 43 800 (Gemini). Dopóki cena nie zamknie się nad 48 001,9, bazą jest spadek do 42 883,6.",
    lead_en: "Bitcoin closed Monday at $45,702.6 (Coinbase), and on Tuesday morning fell to around 43,800 (Gemini). Unless the price closes above 48,001.9, a fall to 42,883.6 is the base case.",
    poziomy: { cena: 45702.6, opory: [48001.9, 51449.69], wsparcia: [42883.6, 41601.7] },
    wynik: { status: "trafiona", data: "2026-12-16", komentarz: "16 gru bitcoin spadł do 42 450 USD, poniżej celu S1 42 883,6; od publikacji żadne zamknięcie nie przekroczyło R1 48 001,9 (najwyżej 44 237,8 15 gru). Źródło ceny: świece dzienne Coinbase.", komentarz_en: "On 16 Dec bitcoin fell to $42,450, below the S1 target of 42,883.6; since publication no close exceeded R1 48,001.9 (the highest was 44,237.8 on 15 Dec). Price source: Coinbase daily candles." },
    scenariusze: [
      { typ: "spadkowy", tekst: "Bazowo spadek do 42 883,6 (minimum z 6 grudnia), a niżej do 41 601,7 (minimum z 4 grudnia).", tekst_en: "Base case: a fall to 42,883.6 (the 6 December low), and lower to 41,601.7 (the 4 December low)." },
      { typ: "wzrostowy", tekst: "Zamknięcie dnia powyżej 48 001,9 (maksimum z 14 grudnia) unieważnia scenariusz; dalej oporem jest 51 449,69 (średnia 20-dniowa).", tekst_en: "A daily close above 48,001.9 (the 14 December high) invalidates the setup; further resistance is 51,449.69 (the 20-day average)." }
    ],
    tresc: [
      "Poprzednia analiza spadkowa bitcoina trafiła: 14 grudnia wieczorem cena zeszła do 45 000, poniżej celu 45 617.",
      "Spadki spółek technologicznych i dolar najwyżej od marca 2025 r. ograniczają apetyt na ryzyko; bitcoin jest daleko pod średnimi 20 i 50 dni (51 450 i 62 924). Minimum 43 923,7 z 15 grudnia pominęliśmy, bo padło przed publikacją. Ryzykiem jest odbicie po szybkim spadku.",
      "Cele 42 883,6 i 41 601,7 to minima z 6 i 4 grudnia (Coinbase). Unieważnienie to maksimum 48 001,9 z 14 grudnia, a wyżej średnia 20-dniowa 51 449,69."
    ],
    tresc_en: [
      "The previous bearish bitcoin analysis was a hit: late on 14 December the price fell to 45,000, below the 45,617 target.",
      "Falling tech stocks and a dollar at its highest since March 2025 limit risk appetite; bitcoin is far below its 20- and 50-day averages (51,450 and 62,924). We skipped the 43,923.7 low from 15 December because it came before publication. The risk is a rebound after a fast fall.",
      "The 42,883.6 and 41,601.7 targets are the 6 and 4 December lows (Coinbase). The invalidation is the 14 December high of 48,001.9, with the 20-day average of 51,449.69 above."
    ],
    zrodla: [
      { nazwa: "Gemini: notowanie BTC/USD (15 gru 2026)", url: "https://www.gemini.com/prices/bitcoin" },
      { nazwa: "Coinbase: świece dzienne BTC/USD (maksima, minima i średnie)", url: "https://www.coinbase.com/price/bitcoin" }
    ]
  },
  {
    id: "2026-12-15-eurusd", instrument: "eurusd", data: "2026-12-15", interwal: "D1",
    kierunek: "wzrostowy", ai: true, szkic: true,
    tytul: "EUR/USD na nowym minimum, celem 1,0849", tytul_en: "EUR/USD at a new low, eyeing 1.0849",
    lead: "EUR/USD zamknął poniedziałek na 1,0741 (CNBC), najniżej w danych od czerwca, a we wtorek rano spada do 1,0724. Scenariusz odbicia do 1,0849 jest kontrariański; unieważnia go zamknięcie poniżej 1,0736.",
    lead_en: "EUR/USD closed Monday at 1.0741 (CNBC), the lowest in the data since June, and on Tuesday morning falls to 1.0724. The rebound case to 1.0849 is contrarian; a close below 1.0736 invalidates it.",
    poziomy: { cena: 1.0741, opory: [1.0849, 1.0888], wsparcia: [1.0736] },
    wynik: { status: "nietrafiona", data: "2026-12-16", komentarz: "16 gru EUR/USD zamknął się na 1,0666, poniżej poziomu unieważnienia S1 1,0736; najwyższe maksimum od publikacji, 1,0778 z 15 gru, nie dotknęło celu R1 1,0849. Źródło ceny: świece dzienne CNBC.", komentarz_en: "On 16 Dec EUR/USD closed at 1.0666, below the S1 invalidation level of 1.0736; the highest high since publication, 1.0778 on 15 Dec, did not touch the R1 target of 1.0849. Price source: CNBC daily candles." },
    scenariusze: [
      { typ: "wzrostowy", tekst: "Bazowo odbicie do 1,0849 (maksimum z 11 grudnia), a wyżej do 1,0888 (średnia 20-sesyjna).", tekst_en: "Base case: a rebound to 1.0849 (the 11 December high), and higher to 1.0888 (the 20-session average)." },
      { typ: "spadkowy", tekst: "Zamknięcie dnia poniżej 1,0736 (minimum z 14 grudnia) unieważnia scenariusz; niżej w danych CNBC od czerwca nie ma wsparcia.", tekst_en: "A daily close below 1.0736 (the 14 December low) invalidates the setup; there is no lower support in the CNBC data since June." }
    ],
    tresc: [
      "Poprzednia analiza wzrostowa EUR/USD nie trafiła: 14 grudnia kurs zamknął się na 1,0741, poniżej poziomu unieważnienia 1,0752.",
      "Dolar jest najwyżej od marca 2025 r. po jastrzębim Fed, a w tym tygodniu decyzję podejmuje EBC, po którym rynek oczekuje podwyżki o 25 pb. Kurs jest już poniżej unieważnienia we wtorek rano, więc ryzyko szybkiej porażki jest wysokie.",
      "Cel 1,0849 to maksimum z 11 grudnia, a 1,0888 to średnia 20-sesyjna (CNBC). Unieważnienie to minimum 1,0736 z 14 grudnia; leży mniej niż 1% pod ceną, ale niższego poziomu w danych nie ma."
    ],
    tresc_en: [
      "The previous bullish EUR/USD analysis was a miss: on 14 December the rate closed at 1.0741, below the 1.0752 invalidation level.",
      "The dollar is at its highest since March 2025 after a hawkish Fed, and the ECB decides this week, with a 25bp hike expected. The rate is already below the invalidation level on Tuesday morning, so the risk of a quick miss is high.",
      "The 1.0849 target is the 11 December high and 1.0888 is the 20-session average (CNBC). The invalidation is the 14 December low of 1.0736; it lies less than 1% below the price, but there is no lower level in the data."
    ],
    zrodla: [
      { nazwa: "Trading Economics: dolar amerykański (15 gru 2026)", url: "https://tradingeconomics.com/united-states/currency" },
      { nazwa: "CNBC: świece dzienne EUR/USD (maksima, minima i średnie z danych wykresów na stronie)", url: "https://www.cnbc.com/quotes/EUR=" }
    ]
  },
  {
    id: "2026-12-15-gbpusd", instrument: "gbpusd", data: "2026-12-15", interwal: "D1",
    kierunek: "wzrostowy", ai: true, szkic: true,
    tytul: "GBP/USD na minimum, celem 1,3018", tytul_en: "GBP/USD at a low, eyeing 1.3018",
    lead: "GBP/USD zamknął poniedziałek na 1,2846 (CNBC), najniżej w danych od czerwca; we wtorek rano kurs stoi w okolicy 1,2835. Scenariusz odbicia do 1,3018 jest kontrariański; unieważnia go zamknięcie poniżej 1,2838.",
    lead_en: "GBP/USD closed Monday at 1.2846 (CNBC), the lowest in the data since June; on Tuesday morning the rate is around 1.2835. The rebound case to 1.3018 is contrarian; a close below 1.2838 invalidates it.",
    poziomy: { cena: 1.2846, opory: [1.3018, 1.3037], wsparcia: [1.2838] },
    wynik: { status: "nietrafiona", data: "2026-12-16", komentarz: "16 gru GBP/USD zamknął się na 1,2754, poniżej poziomu unieważnienia S1 1,2838; najwyższe maksimum od publikacji, 1,2863 z 15 gru, nie dotknęło celu R1 1,3018. Źródło ceny: świece dzienne CNBC.", komentarz_en: "On 16 Dec GBP/USD closed at 1.2754, below the S1 invalidation level of 1.2838; the highest high since publication, 1.2863 on 15 Dec, did not touch the R1 target of 1.3018. Price source: CNBC daily candles." },
    scenariusze: [
      { typ: "wzrostowy", tekst: "Bazowo odbicie do 1,3018 (maksimum z 3 grudnia), a wyżej do 1,3037 (średnia 20-sesyjna).", tekst_en: "Base case: a rebound to 1.3018 (the 3 December high), and higher to 1.3037 (the 20-session average)." },
      { typ: "spadkowy", tekst: "Zamknięcie dnia poniżej 1,2838 (minimum z 14 grudnia) unieważnia scenariusz; niżej w danych CNBC od czerwca nie ma wsparcia.", tekst_en: "A daily close below 1.2838 (the 14 December low) invalidates the setup; there is no lower support in the CNBC data since June." }
    ],
    tresc: [
      "Poprzednia analiza wzrostowa GBP/USD nie trafiła: 14 grudnia kurs zamknął się na 1,2846, poniżej poziomu unieważnienia 1,2899.",
      "Funta osłabiają stagnacja PKB Wielkiej Brytanii w październiku (0,0% m/m) i silny dolar. Maksimum 1,2972 z 11 grudnia pominęliśmy, bo leży mniej niż 1% nad ceną. Kurs jest już przy unieważnieniu, więc ryzyko szybkiej porażki jest wysokie.",
      "Cel 1,3018 to maksimum z 3 grudnia, a 1,3037 to średnia 20-sesyjna (CNBC). Unieważnienie to minimum 1,2838 z 14 grudnia; leży mniej niż 1% pod ceną, ale niższego poziomu w danych nie ma."
    ],
    tresc_en: [
      "The previous bullish GBP/USD analysis was a miss: on 14 December the rate closed at 1.2846, below the 1.2899 invalidation level.",
      "The pound is weighed down by flat UK GDP in October (0.0% m/m) and a strong dollar. We skipped the 1.2972 high from 11 December because it lies less than 1% above the price. The rate is already at the invalidation level, so the risk of a quick miss is high.",
      "The 1.3018 target is the 3 December high and 1.3037 is the 20-session average (CNBC). The invalidation is the 14 December low of 1.2838; it lies less than 1% below the price, but there is no lower level in the data."
    ],
    zrodla: [
      { nazwa: "Trading Economics: dolar amerykański (15 gru 2026)", url: "https://tradingeconomics.com/united-states/currency" },
      { nazwa: "CNBC: świece dzienne GBP/USD (maksima, minima i średnie z danych wykresów na stronie)", url: "https://www.cnbc.com/quotes/GBP=" }
    ]
  },
  {
    id: "2026-12-14-ropa", instrument: "wti", data: "2026-12-14", interwal: "D1",
    kierunek: "spadkowy", ai: true, szkic: true,
    tytul: "Ropa WTI odbija po krachu, celem 75,68", tytul_en: "WTI crude bounces after the slump, eyeing 75.68",
    lead: "Ropa WTI spadła w piątek o 5,8% do 77,20 USD (CNBC), najniżej od sierpnia, a w poniedziałek rano odbija o około 1% do 78,1. Dopóki cena nie zamknie się nad 79,07, bazą jest powrót do piątkowego minimum 75,68.",
    lead_en: "WTI crude fell 5.8% on Friday to $77.20 (CNBC), the lowest since August, and on Monday morning bounces about 1% to 78.1. Unless the price closes above 79.07, a return to Friday's low of 75.68 is the base case.",
    poziomy: { cena: 77.2, opory: [79.07, 81.39], wsparcia: [75.68, 74.24] },
    wynik: { status: "trafiona", data: "2026-12-15", komentarz: "15 gru ropa WTI spadła do 75,57 USD, poniżej celu S1 75,68; od publikacji żadne zamknięcie nie przekroczyło R1 79,07 (najwyżej 78,34 16 gru). Źródło ceny: świece dzienne CNBC.", komentarz_en: "On 15 Dec WTI crude fell to $75.57, below the S1 target of 75.68; since publication no close exceeded R1 79.07 (the highest was 78.34 on 16 Dec). Price source: CNBC daily candles." },
    scenariusze: [
      { typ: "spadkowy", tekst: "Bazowo spadek do 75,68 (minimum z 11 grudnia), a niżej do 74,24 (minimum z 5 sierpnia).", tekst_en: "Base case: a fall to 75.68 (the 11 December low), and lower to 74.24 (the 5 August low)." },
      { typ: "wzrostowy", tekst: "Zamknięcie dnia powyżej 79,07 (minimum z 24 listopada) unieważnia scenariusz; dalej oporem jest 81,39.", tekst_en: "A daily close above 79.07 (the 24 November low) invalidates the setup; further resistance is 81.39." }
    ],
    tresc: [
      "Poprzednia analiza spadkowa ropy trafiła: 11 grudnia cena zeszła do 75,68, poniżej obu celów.",
      "Rynek liczy na deeskalację wokół Iranu, a prognozy wskazują na nadwyżkę podaży w 2027 r. (Trading Economics). Cena jest daleko pod średnimi 20 i 50 sesji (83,40 i 90,18). Ryzykiem jest nowe napięcie w regionie Ormuzu.",
      "Cele 75,68 i 74,24 to minima z 11 grudnia i 5 sierpnia (CNBC). Unieważnienie to minimum 79,07 z 24 listopada, a wyżej opór 81,39 (maksimum z 11 grudnia)."
    ],
    tresc_en: [
      "The previous bearish crude analysis was a hit: on 11 December the price fell to 75.68, below both targets.",
      "Markets hope for de-escalation around Iran, and forecasts point to a supply surplus in 2027 (Trading Economics). The price is far below its 20- and 50-session averages (83.40 and 90.18). The risk is renewed tension around Hormuz.",
      "The 75.68 and 74.24 targets are the 11 December and 5 August lows (CNBC). The invalidation is the 24 November low of 79.07, with resistance at 81.39 (the 11 December high) above."
    ],
    zrodla: [
      { nazwa: "Trading Economics: ropa naftowa (14 gru 2026)", url: "https://tradingeconomics.com/commodity/crude-oil" },
      { nazwa: "CNBC: świece dzienne ropy WTI (maksima, minima i średnie z danych wykresów na stronie)", url: "https://www.cnbc.com/quotes/@CL.1" }
    ]
  },
  {
    id: "2026-12-14-dax", instrument: "dax", data: "2026-12-14", interwal: "D1",
    kierunek: "spadkowy", ai: true, szkic: true,
    tytul: "DAX pod średnimi, celem 24 891", tytul_en: "DAX below its averages, eyeing 24,891",
    lead: "DAX spadł w piątek o 1,1% do 25 315,6 (CNBC) i jest pod średnimi 20, 50 i 100 sesji. Dopóki indeks nie zamknie się nad średnią 50-sesyjną 25 649, bazą jest test piątkowego minimum 24 891.",
    lead_en: "The DAX fell 1.1% on Friday to 25,315.6 (CNBC) and is below its 20-, 50- and 100-session averages. Unless the index closes above the 50-session average of 25,649, a test of Friday's low of 24,891 is the base case.",
    poziomy: { cena: 25315.6, opory: [25648.73, 25952.2], wsparcia: [24890.8, 24698.2] },
    wynik: { status: "trafiona", data: "2026-12-16", komentarz: "16 gru DAX spadł do 24 778,4, poniżej celu S1 24 890,8; od publikacji żadne zamknięcie nie przekroczyło R1 25 648,73 (najwyżej 25 358,3 14 gru). Źródło ceny: świece dzienne CNBC.", komentarz_en: "On 16 Dec the DAX fell to 24,778.4, below the S1 target of 24,890.8; since publication no close exceeded R1 25,648.73 (the highest was 25,358.3 on 14 Dec). Price source: CNBC daily candles." },
    scenariusze: [
      { typ: "spadkowy", tekst: "Bazowo spadek do 24 890,8 (minimum z 11 grudnia), a niżej do 24 698,2 (minimum z 25 listopada).", tekst_en: "Base case: a fall to 24,890.8 (the 11 December low), and lower to 24,698.2 (the 25 November low)." },
      { typ: "wzrostowy", tekst: "Zamknięcie dnia powyżej 25 648,73 (średnia 50-sesyjna) unieważnia scenariusz; dalej oporem jest 25 952,2.", tekst_en: "A daily close above 25,648.73 (the 50-session average) invalidates the setup; further resistance is 25,952.2." }
    ],
    tresc: [
      "Poprzednia analiza wzrostowa DAX nie trafiła: 11 grudnia indeks zamknął się na 25 315,6, poniżej poziomu unieważnienia 25 602,51.",
      "Rynek oczekuje podwyżki stóp EBC o 25 pb w tym tygodniu, a globalne obawy o finansowanie AI ciążą spółkom technologicznym i bankom (Trading Economics). Średnią 20-sesyjną 25 564 pominęliśmy, bo leży mniej niż 1% nad ceną. Ryzykiem jest odbicie za Nikkei, który w poniedziałek zyskał około 1,9%.",
      "Cele 24 890,8 i 24 698,2 to minima z 11 grudnia i 25 listopada (CNBC). Unieważnienie to średnia 50-sesyjna 25 648,73, a wyżej opór 25 952,2 (maksimum z 10 grudnia)."
    ],
    tresc_en: [
      "The previous bullish DAX analysis was a miss: on 11 December the index closed at 25,315.6, below the 25,602.51 invalidation level.",
      "Markets expect a 25bp ECB hike this week, and global worries about AI financing weigh on tech stocks and banks (Trading Economics). We skipped the 20-session average of 25,564 because it lies less than 1% above the price. The risk is a rebound following the Nikkei, which gained about 1.9% on Monday.",
      "The 24,890.8 and 24,698.2 targets are the 11 December and 25 November lows (CNBC). The invalidation is the 50-session average at 25,648.73, with resistance at 25,952.2 (the 10 December high) above."
    ],
    zrodla: [
      { nazwa: "Trading Economics: DAX (11 gru 2026)", url: "https://tradingeconomics.com/germany/stock-market" },
      { nazwa: "CNBC: świece dzienne DAX (maksima, minima i średnie z danych wykresów na stronie)", url: "https://www.cnbc.com/quotes/.GDAXI" }
    ]
  },
  {
    id: "2026-12-14-bitcoin", instrument: "btcusd", data: "2026-12-14", interwal: "D1",
    kierunek: "spadkowy", ai: true, szkic: true,
    tytul: "Bitcoin pod średnią 20 dni, celem 45 617", tytul_en: "Bitcoin below its 20-day average, eyeing 45,617",
    lead: "Bitcoin zamknął niedzielę na 47 968,6 USD (Coinbase), a w poniedziałek rano kosztuje około 47 500 (Gemini). Dopóki cena nie zamknie się nad 51 134,4, bazą jest powrót do minimum 45 617.",
    lead_en: "Bitcoin closed Sunday at $47,968.6 (Coinbase), and on Monday morning trades around 47,500 (Gemini). Unless the price closes above 51,134.4, a return to the 45,617 low is the base case.",
    poziomy: { cena: 47968.6, opory: [51134.4, 52993.2], wsparcia: [45617.0, 42883.6] },
    wynik: { status: "trafiona", data: "2026-12-14", komentarz: "14 gru wieczorem bitcoin spadł do 45 000 USD, poniżej celu S1 45 617 (w chwili publikacji kosztował około 47 500); zamknięcie dnia 45 702,6 było daleko pod R1 51 134,4. Źródło ceny: świece dzienne Coinbase.", komentarz_en: "Late on 14 Dec bitcoin fell to $45,000, below the S1 target of 45,617 (it traded around 47,500 at publication); the 45,702.6 daily close was well below R1 51,134.4. Price source: Coinbase daily candles." },
    scenariusze: [
      { typ: "spadkowy", tekst: "Bazowo spadek do 45 617 (minimum z 11 grudnia), a niżej do 42 883,6 (minimum z 6 grudnia).", tekst_en: "Base case: a fall to 45,617 (the 11 December low), and lower to 42,883.6 (the 6 December low)." },
      { typ: "wzrostowy", tekst: "Zamknięcie dnia powyżej 51 134,4 (maksimum z 9 grudnia) unieważnia scenariusz; dalej oporem jest 52 993,2 (średnia 20-dniowa).", tekst_en: "A daily close above 51,134.4 (the 9 December high) invalidates the setup; further resistance is 52,993.2 (the 20-day average)." }
    ],
    tresc: [
      "Poprzednia analiza spadkowa bitcoina trafiła: 11 grudnia cena zeszła do 45 617, poniżej celu 45 871,3.",
      "Bitcoin jest daleko pod średnimi 20 i 50 dni (52 993 i 64 340), a jastrzębi Fed i silny dolar ograniczają apetyt na ryzyko. Ryzykiem jest dalsze odbicie spółek technologicznych.",
      "Cele 45 617 i 42 883,6 to minima z 11 i 6 grudnia (Coinbase). Unieważnienie to maksimum 51 134,4 z 9 grudnia, a wyżej średnia 20-dniowa 52 993,2."
    ],
    tresc_en: [
      "The previous bearish bitcoin analysis was a hit: on 11 December the price fell to 45,617, below the 45,871.3 target.",
      "Bitcoin is far below its 20- and 50-day averages (52,993 and 64,340), and a hawkish Fed and strong dollar limit risk appetite. The risk is a further rebound in tech stocks.",
      "The 45,617 and 42,883.6 targets are the 11 and 6 December lows (Coinbase). The invalidation is the 9 December high of 51,134.4, with the 20-day average of 52,993.2 above."
    ],
    zrodla: [
      { nazwa: "Gemini: notowanie BTC/USD (14 gru 2026)", url: "https://www.gemini.com/prices/bitcoin" },
      { nazwa: "Coinbase: świece dzienne BTC/USD (maksima, minima i średnie)", url: "https://www.coinbase.com/price/bitcoin" }
    ]
  },
  {
    id: "2026-12-11-srebro", instrument: "xagusd", data: "2026-12-11", interwal: "D1",
    kierunek: "spadkowy", ai: true, szkic: true,
    tytul: "Srebro pod średnią 20 sesji, celem 42,22", tytul_en: "Silver below its 20-session average, eyeing 42.22",
    lead: "Srebro spadło w czwartek o 8,3% do 43,10 USD (CNBC), a w piątek rano traci jeszcze około 1% do 42,6. Dopóki cena nie zamknie się nad średnią 20-sesyjną 44,38, bazą jest test minimum 42,22.",
    lead_en: "Silver fell 8.3% on Thursday to $43.10 (CNBC) and on Friday morning loses about another 1% to 42.6. Unless the price closes above the 20-session average of 44.38, a test of the 42.22 low is the base case.",
    poziomy: { cena: 43.095, opory: [44.376, 47.264], wsparcia: [42.22, 41.079] },
    wynik: { status: "trafiona", data: "2026-12-14", komentarz: "14 gru srebro spadło do 41,70 USD, poniżej celu S1 42,22; od publikacji żadne zamknięcie nie przekroczyło R1 44,376 (najwyżej 43,783 11 gru). Źródło ceny: świece dzienne CNBC.", komentarz_en: "On 14 Dec silver fell to $41.70, below the S1 target of 42.22; since publication no close exceeded R1 44.376 (the highest was 43.783 on 11 Dec). Price source: CNBC daily candles." },
    scenariusze: [
      { typ: "spadkowy", tekst: "Bazowo spadek do 42,22 (minimum z 2 grudnia), a niżej do 41,079 (minimum z 27 listopada).", tekst_en: "Base case: a fall to 42.22 (the 2 December low), and lower to 41.079 (the 27 November low)." },
      { typ: "wzrostowy", tekst: "Zamknięcie dnia powyżej 44,376 (średnia 20-sesyjna) unieważnia scenariusz; dalej oporem jest 47,264.", tekst_en: "A daily close above 44.376 (the 20-session average) invalidates the setup; further resistance is 47.264." }
    ],
    tresc: [
      "Poprzednia analiza spadkowa srebra trafiła: 10 grudnia cena zeszła do 43,051, poniżej celu 44,722.",
      "Jastrzębi Fed i dolar blisko 21-miesięcznego maksimum ciążą metalom; srebro jest pod średnimi 20 i 50 sesji (44,38 i 51,11) i zmierza do tygodniowej straty. Ryzykiem jest odbicie po tak dużym jednodniowym spadku.",
      "Cele 42,22 i 41,079 to minima z 2 grudnia i 27 listopada (CNBC). Unieważnienie to średnia 20-sesyjna 44,376, a wyżej opór 47,264 (maksimum z 9 grudnia)."
    ],
    tresc_en: [
      "The previous bearish silver analysis was a hit: on 10 December the price fell to 43.051, below the 44.722 target.",
      "A hawkish Fed and a dollar near a 21-month high weigh on metals; silver is below its 20- and 50-session averages (44.38 and 51.11) and heading for a weekly loss. The risk is a rebound after such a large one-day fall.",
      "The 42.22 and 41.079 targets are the 2 December and 27 November lows (CNBC). The invalidation is the 20-session average at 44.376, with resistance at 47.264 (the 9 December high) above."
    ],
    zrodla: [
      { nazwa: "Trading Economics: srebro (11 gru 2026)", url: "https://tradingeconomics.com/commodity/silver" },
      { nazwa: "CNBC: świece dzienne srebra (maksima, minima i średnie z danych wykresów na stronie)", url: "https://www.cnbc.com/quotes/XAG=" }
    ]
  },
  {
    id: "2026-12-11-sp500", instrument: "sp500", data: "2026-12-11", interwal: "D1",
    kierunek: "spadkowy", ai: true, szkic: true,
    tytul: "S&P 500 po wyprzedaży, celem 6 970", tytul_en: "S&P 500 after the sell-off, eyeing 6,970",
    lead: "S&P 500 spadł w czwartek o 2,9% do 7 046,57 (CNBC) na obawach o finansowanie AI i jastrzębim Fed; kontrakty rano tracą około 0,1%. Dopóki indeks nie zamknie się nad 7 266, bazą jest test minimum 6 970.",
    lead_en: "The S&P 500 fell 2.9% on Thursday to 7,046.57 (CNBC) on AI-financing worries and a hawkish Fed; futures lose about 0.1% this morning. Unless the index closes above 7,266, a test of the 6,970 low is the base case.",
    poziomy: { cena: 7046.57, opory: [7266.13, 7372.14], wsparcia: [6970.11, 6882.66] },
    wynik: { status: "trafiona", data: "2026-12-15", komentarz: "15 gru S&P 500 spadł do 6 893,32, poniżej celu S1 6 970,11; od publikacji żadne zamknięcie nie przekroczyło R1 7 266,13 (najwyżej 7 066,17 11 gru). Źródło ceny: świece dzienne CNBC.", komentarz_en: "On 15 Dec the S&P 500 fell to 6,893.32, below the S1 target of 6,970.11; since publication no close exceeded R1 7,266.13 (the highest was 7,066.17 on 11 Dec). Price source: CNBC daily candles." },
    scenariusze: [
      { typ: "spadkowy", tekst: "Bazowo spadek do 6 970,11 (minimum z 25 listopada), a niżej do 6 882,66 (minimum z 20 listopada).", tekst_en: "Base case: a fall to 6,970.11 (the 25 November low), and lower to 6,882.66 (the 20 November low)." },
      { typ: "wzrostowy", tekst: "Zamknięcie dnia powyżej 7 266,13 (maksimum z 10 grudnia) unieważnia scenariusz; dalej oporem jest 7 372,14.", tekst_en: "A daily close above 7,266.13 (the 10 December high) invalidates the setup; further resistance is 7,372.14." }
    ],
    tresc: [
      "Poprzednia analiza spadkowa S&P 500 trafiła: 10 grudnia indeks zszedł do 7 038,67, poniżej celu 7 138,93.",
      "Indeks jest pod średnimi 20, 50 i 100 sesji (7 294, 7 522 i 7 585), a spadek objął spółki półprzewodnikowe (Nvidia -5,5%, AMD -6,9% według Trading Economics). Ryzykiem jest techniczne odbicie po trzyprocentowym spadku.",
      "Cele 6 970,11 i 6 882,66 to minima z 25 i 20 listopada (CNBC). Unieważnienie to maksimum 7 266,13 z 10 grudnia, a wyżej opór 7 372,14 z 4 grudnia."
    ],
    tresc_en: [
      "The previous bearish S&P 500 analysis was a hit: on 10 December the index fell to 7,038.67, below the 7,138.93 target.",
      "The index is below its 20-, 50- and 100-session averages (7,294, 7,522 and 7,585), and the drop hit chipmakers (Nvidia -5.5%, AMD -6.9% per Trading Economics). The risk is a technical rebound after a 3% fall.",
      "The 6,970.11 and 6,882.66 targets are the 25 and 20 November lows (CNBC). The invalidation is the 10 December high of 7,266.13, with resistance at 7,372.14 from 4 December above."
    ],
    zrodla: [
      { nazwa: "Trading Economics: giełda w USA (11 gru 2026)", url: "https://tradingeconomics.com/united-states/stock-market" },
      { nazwa: "CNBC: świece dzienne S&P 500 (maksima, minima i średnie z danych wykresów na stronie)", url: "https://www.cnbc.com/quotes/.SPX" }
    ]
  },
  {
    id: "2026-12-11-nasdaq", instrument: "nasdaq", data: "2026-12-11", interwal: "D1",
    kierunek: "spadkowy", ai: true, szkic: true,
    tytul: "Nasdaq 100 pod średnią 20 sesji, celem 24 971", tytul_en: "Nasdaq 100 below its 20-session average, eyeing 24,971",
    lead: "Nasdaq 100 spadł w czwartek o 3,2% do 25 980,1 (CNBC), a kontrakty rano tracą około 0,5%. Dopóki indeks nie zamknie się nad średnią 20-sesyjną 26 863, bazą jest test listopadowego minimum 24 971.",
    lead_en: "The Nasdaq 100 fell 3.2% on Thursday to 25,980.1 (CNBC), and futures lose about 0.5% this morning. Unless the index closes above the 20-session average of 26,863, a test of the November low of 24,971 is the base case.",
    poziomy: { cena: 25980.1, opory: [26863.46, 26995.0], wsparcia: [24970.7, 24910.5] },
    wynik: { status: "nietrafiona", data: "2026-12-17", komentarz: "17 gru Nasdaq 100 zamknął się na 27 406,3, powyżej poziomu unieważnienia R1 26 863,46; najniższe minimum od publikacji, 25 725,9 z 15 gru, nie dotknęło celu S1 24 970,7. Źródło ceny: świece dzienne CNBC.", komentarz_en: "On 17 Dec the Nasdaq 100 closed at 27,406.3, above the R1 invalidation level of 26,863.46; the lowest low since publication, 25,725.9 on 15 Dec, did not touch the S1 target of 24,970.7. Price source: CNBC daily candles." },
    scenariusze: [
      { typ: "spadkowy", tekst: "Bazowo spadek do 24 970,7 (minimum z 25 listopada), a niżej do 24 910,5 (minimum z 20 listopada).", tekst_en: "Base case: a fall to 24,970.7 (the 25 November low), and lower to 24,910.5 (the 20 November low)." },
      { typ: "wzrostowy", tekst: "Zamknięcie dnia powyżej 26 863,46 (średnia 20-sesyjna) unieważnia scenariusz; dalej oporem jest 26 995 (maksimum z 10 grudnia).", tekst_en: "A daily close above 26,863.46 (the 20-session average) invalidates the setup; further resistance is 26,995 (the 10 December high)." }
    ],
    tresc: [
      "Poprzednia analiza wzrostowa Nasdaq 100 nie trafiła: 10 grudnia indeks zamknął się na 25 980,1, poniżej poziomu unieważnienia 26 166,9.",
      "Spółki technologiczne prowadzą spadki na obawach o koszt finansowania inwestycji w AI; w piątek w Tokio Nikkei stracił około 3,5% (Trading Economics). Minimum 25 935,5 z 24 listopada pominęliśmy, bo leży mniej niż 1% pod ceną.",
      "Cele 24 970,7 i 24 910,5 to minima z 25 i 20 listopada (CNBC). Unieważnienie to średnia 20-sesyjna 26 863,46, a wyżej opór 26 995 z 10 grudnia."
    ],
    tresc_en: [
      "The previous bullish Nasdaq 100 analysis was a miss: on 10 December the index closed at 25,980.1, below the 26,166.9 invalidation level.",
      "Tech stocks lead the losses on worries about the cost of funding AI investment; on Friday in Tokyo the Nikkei lost about 3.5% (Trading Economics). We skipped the 25,935.5 low from 24 November because it lies less than 1% below the price.",
      "The 24,970.7 and 24,910.5 targets are the 25 and 20 November lows (CNBC). The invalidation is the 20-session average at 26,863.46, with resistance at 26,995 from 10 December above."
    ],
    zrodla: [
      { nazwa: "Trading Economics: giełda w USA (11 gru 2026)", url: "https://tradingeconomics.com/united-states/stock-market" },
      { nazwa: "CNBC: świece dzienne Nasdaq 100 (maksima, minima i średnie z danych wykresów na stronie)", url: "https://www.cnbc.com/quotes/.NDX" }
    ]
  },
  {
    id: "2026-12-11-eurusd", instrument: "eurusd", data: "2026-12-11", interwal: "D1",
    kierunek: "wzrostowy", ai: true, szkic: true,
    tytul: "EUR/USD na minimum, celem odbicia 1,0897", tytul_en: "EUR/USD at a low, rebound target 1.0897",
    lead: "EUR/USD spadł w czwartek do 1,0761 (CNBC), najniżej w danych od czerwca, a w piątek rano odbija o około 0,1% do 1,0777. Dopóki kurs nie zamknie się pod minimum 1,0752, bazą jest odbicie do 1,0897.",
    lead_en: "EUR/USD fell on Thursday to 1.0761 (CNBC), the lowest in the data since June, and on Friday morning rebounds about 0.1% to 1.0777. Unless the rate closes below the 1.0752 low, a rebound to 1.0897 is the base case.",
    poziomy: { cena: 1.0761, opory: [1.0897, 1.0952], wsparcia: [1.0752] },
    wynik: { status: "nietrafiona", data: "2026-12-14", komentarz: "14 gru EUR/USD zamknął się na 1,0741, poniżej poziomu unieważnienia S1 1,0752; najwyższe maksimum od publikacji, 1,0849 z 11 gru, nie dotknęło celu R1 1,0897. Źródło ceny: świece dzienne CNBC.", komentarz_en: "On 14 Dec EUR/USD closed at 1.0741, below the S1 invalidation level of 1.0752; the highest high since publication, 1.0849 on 11 Dec, did not touch the R1 target of 1.0897. Price source: CNBC daily candles." },
    scenariusze: [
      { typ: "wzrostowy", tekst: "Bazowo odbicie do 1,0897 (maksimum z 10 grudnia), a wyżej do 1,0952 (minimum z 18 listopada).", tekst_en: "Base case: a rebound to 1.0897 (the 10 December high), and higher to 1.0952 (the 18 November low)." },
      { typ: "spadkowy", tekst: "Zamknięcie dnia poniżej 1,0752 (minimum z 10 grudnia) unieważnia scenariusz; niżej w danych CNBC od czerwca nie ma wsparcia.", tekst_en: "A daily close below 1.0752 (the 10 December low) invalidates the setup; there is no lower support in the CNBC data since June." }
    ],
    tresc: [
      "Poprzednia analiza wzrostowa EUR/USD nie trafiła: 10 grudnia kurs zamknął się na 1,0761, poniżej poziomu unieważnienia 1,0789.",
      "Dolar jest blisko 21-miesięcznego maksimum po jastrzębim Fed, więc scenariusz odbicia jest kontrariański i ma ciasne unieważnienie. Ryzykiem są kolejne dane z USA wspierające podwyżki stóp.",
      "Cel 1,0897 to maksimum z 10 grudnia, a 1,0952 to minimum z 18 listopada (CNBC). Unieważnienie to minimum 1,0752 z 10 grudnia; leży mniej niż 1% pod ceną, ale niższego poziomu w danych nie ma."
    ],
    tresc_en: [
      "The previous bullish EUR/USD analysis was a miss: on 10 December the rate closed at 1.0761, below the 1.0789 invalidation level.",
      "The dollar is near a 21-month high after a hawkish Fed, so the rebound case is contrarian and has a tight invalidation. The risk is more US data supporting rate hikes.",
      "The 1.0897 target is the 10 December high and 1.0952 is the 18 November low (CNBC). The invalidation is the 10 December low of 1.0752; it lies less than 1% below the price, but there is no lower level in the data."
    ],
    zrodla: [
      { nazwa: "Trading Economics: dolar amerykański (11 gru 2026)", url: "https://tradingeconomics.com/united-states/currency" },
      { nazwa: "CNBC: świece dzienne EUR/USD (maksima, minima i średnie z danych wykresów na stronie)", url: "https://www.cnbc.com/quotes/EUR=" }
    ]
  },
  {
    id: "2026-12-11-gbpusd", instrument: "gbpusd", data: "2026-12-11", interwal: "D1",
    kierunek: "wzrostowy", ai: true, szkic: true,
    tytul: "GBP/USD przed PKB Wielkiej Brytanii, celem 1,3053", tytul_en: "GBP/USD ahead of UK GDP, eyeing 1.3053",
    lead: "GBP/USD spadł w czwartek do 1,2906 (CNBC), najniżej w danych od czerwca; rano kurs stoi w miejscu przed październikowym PKB Wielkiej Brytanii o 8:00. Dopóki kurs nie zamknie się pod 1,2899, bazą jest odbicie do 1,3053.",
    lead_en: "GBP/USD fell on Thursday to 1.2906 (CNBC), the lowest in the data since June; this morning the rate is flat ahead of UK October GDP at 8:00 Warsaw time. Unless the rate closes below 1.2899, a rebound to 1.3053 is the base case.",
    poziomy: { cena: 1.2906, opory: [1.3053, 1.3108], wsparcia: [1.2899] },
    wynik: { status: "nietrafiona", data: "2026-12-14", komentarz: "14 gru GBP/USD zamknął się na 1,2846, poniżej poziomu unieważnienia S1 1,2899; najwyższe maksimum od publikacji, 1,2972 z 11 gru, nie dotknęło celu R1 1,3053. Źródło ceny: świece dzienne CNBC.", komentarz_en: "On 14 Dec GBP/USD closed at 1.2846, below the S1 invalidation level of 1.2899; the highest high since publication, 1.2972 on 11 Dec, did not touch the R1 target of 1.3053. Price source: CNBC daily candles." },
    scenariusze: [
      { typ: "wzrostowy", tekst: "Bazowo odbicie do 1,3053 (maksimum z 10 grudnia), a wyżej do 1,3108 (maksimum z 30 listopada).", tekst_en: "Base case: a rebound to 1.3053 (the 10 December high), and higher to 1.3108 (the 30 November high)." },
      { typ: "spadkowy", tekst: "Zamknięcie dnia poniżej 1,2899 (minimum z 10 grudnia) unieważnia scenariusz; niżej w danych CNBC od czerwca nie ma wsparcia.", tekst_en: "A daily close below 1.2899 (the 10 December low) invalidates the setup; there is no lower support in the CNBC data since June." }
    ],
    tresc: [
      "Poprzednia analiza wzrostowa GBP/USD nie trafiła: 10 grudnia kurs zamknął się na 1,2906, poniżej poziomu unieważnienia 1,2949.",
      "Konsensus dla październikowego PKB Wielkiej Brytanii to +0,1% m/m po +0,2% we wrześniu (Trading Economics); lepszy odczyt wsparłby funta. Scenariusz jest kontrariański wobec silnego dolara i ma ciasne unieważnienie.",
      "Cel 1,3053 to maksimum z 10 grudnia, a 1,3108 to maksimum z 30 listopada (CNBC). Unieważnienie to minimum 1,2899 z 10 grudnia; leży mniej niż 1% pod ceną, ale niższego poziomu w danych nie ma."
    ],
    tresc_en: [
      "The previous bullish GBP/USD analysis was a miss: on 10 December the rate closed at 1.2906, below the 1.2949 invalidation level.",
      "The consensus for UK October GDP is +0.1% m/m after +0.2% in September (Trading Economics); a better reading would support the pound. The setup is contrarian to a strong dollar and has a tight invalidation.",
      "The 1.3053 target is the 10 December high and 1.3108 is the 30 November high (CNBC). The invalidation is the 10 December low of 1.2899; it lies less than 1% below the price, but there is no lower level in the data."
    ],
    zrodla: [
      { nazwa: "Trading Economics: PKB Wielkiej Brytanii m/m (11 gru 2026)", url: "https://tradingeconomics.com/united-kingdom/monthly-gdp-mom" },
      { nazwa: "CNBC: świece dzienne GBP/USD (maksima, minima i średnie z danych wykresów na stronie)", url: "https://www.cnbc.com/quotes/GBP=" }
    ]
  },
  {
    id: "2026-12-11-usdpln", instrument: "usdpln", data: "2026-12-11", interwal: "D1",
    kierunek: "spadkowy", ai: true, szkic: true,
    tytul: "USD/PLN po skoku do 4,16, celem 4,1127", tytul_en: "USD/PLN after a jump to 4.16, eyeing 4.1127",
    lead: "USD/PLN skoczył w czwartek o 2% do 4,1580 (CNBC), najwyżej w danych od czerwca, a w piątek rano dolar lekko słabnie (EUR/USD +0,1%). Dopóki kurs nie zamknie się nad 4,1659, bazą jest cofnięcie do 4,1127.",
    lead_en: "USD/PLN jumped 2% on Thursday to 4.1580 (CNBC), the highest in the data since June, and on Friday morning the dollar weakens slightly (EUR/USD +0.1%). Unless the rate closes above 4.1659, a pullback to 4.1127 is the base case.",
    poziomy: { cena: 4.158, opory: [4.1659], wsparcia: [4.1127, 4.0677] },
    wynik: { status: "nietrafiona", data: "2026-12-16", komentarz: "16 gru USD/PLN zamknął się na 4,1845, powyżej poziomu unieważnienia R1 4,1659; najniższe minimum od publikacji, 4,1242 z 11 gru, nie dotknęło celu S1 4,1127. Źródło ceny: świece dzienne CNBC.", komentarz_en: "On 16 Dec USD/PLN closed at 4.1845, above the R1 invalidation level of 4.1659; the lowest low since publication, 4.1242 on 11 Dec, did not touch the S1 target of 4.1127. Price source: CNBC daily candles." },
    scenariusze: [
      { typ: "spadkowy", tekst: "Bazowo cofnięcie do 4,1127 (maksimum z 30 listopada), a niżej do 4,0677 (średnia 20-sesyjna).", tekst_en: "Base case: a pullback to 4.1127 (the 30 November high), and lower to 4.0677 (the 20-session average)." },
      { typ: "wzrostowy", tekst: "Zamknięcie dnia powyżej 4,1659 (maksimum z 10 grudnia) unieważnia scenariusz; wyżej w danych CNBC od czerwca nie ma oporu.", tekst_en: "A daily close above 4.1659 (the 10 December high) invalidates the setup; there is no higher resistance in the CNBC data since June." }
    ],
    tresc: [
      "Poprzednia analiza spadkowa USD/PLN nie trafiła: 10 grudnia kurs zamknął się na 4,1580, powyżej poziomu unieważnienia 4,1127.",
      "Czwartkowy skok wynikał z umocnienia dolara po danych o inflacji w USA (DXY +1%); po tak dużym ruchu częste jest częściowe cofnięcie. Ryzykiem jest dalsza ucieczka od ryzyka, która osłabia złotego.",
      "Cel 4,1127 to maksimum z 30 listopada, a 4,0677 to średnia 20-sesyjna (CNBC). Unieważnienie to maksimum 4,1659 z 10 grudnia; leży mniej niż 1% nad ceną, ale wyższego poziomu w danych nie ma."
    ],
    tresc_en: [
      "The previous bearish USD/PLN analysis was a miss: on 10 December the rate closed at 4.1580, above the 4.1127 invalidation level.",
      "Thursday's jump came from dollar strength after US inflation data (DXY +1%); a partial pullback is common after such a large move. The risk is further risk aversion that weakens the zloty.",
      "The 4.1127 target is the 30 November high and 4.0677 is the 20-session average (CNBC). The invalidation is the 10 December high of 4.1659; it lies less than 1% above the price, but there is no higher level in the data."
    ],
    zrodla: [
      { nazwa: "Trading Economics: dolar amerykański (11 gru 2026)", url: "https://tradingeconomics.com/united-states/currency" },
      { nazwa: "CNBC: świece dzienne USD/PLN (maksima, minima i średnie z danych wykresów na stronie)", url: "https://www.cnbc.com/quotes/PLN=" }
    ]
  },
  {
    id: "2026-12-10-srebro", instrument: "xagusd", data: "2026-12-10", interwal: "D1",
    kierunek: "spadkowy", ai: true, szkic: true,
    tytul: "Srebro oddaje skok po Fed, celem 44,72", tytul_en: "Silver gives back its post-Fed jump, eyeing 44.72",
    lead: "Srebro wzrosło w środę o 4,3% do 46,99 USD (CNBC), ale w czwartek rano traci około 3% do 45,6 po jastrzębich projekcjach Fed. Dopóki cena nie zamknie się nad 47,69, bazą jest powrót do średniej 20-sesyjnej 44,72.",
    lead_en: "Silver rose 4.3% on Wednesday to $46.99 (CNBC), but on Thursday morning it loses about 3% to 45.6 after hawkish Fed projections. Unless the price closes above 47.69, a return to the 20-session average of 44.72 is the base case.",
    poziomy: { cena: 46.991, opory: [47.69, 49.049], wsparcia: [44.722, 42.22] },
    wynik: { status: "trafiona", data: "2026-12-10", komentarz: "10 gru srebro spadło do 43,051 USD, poniżej celu S1 44,722; zamknięcie 43,095 było daleko pod poziomem unieważnienia R1 47,69. Źródło ceny: świece dzienne CNBC.", komentarz_en: "On 10 Dec silver fell to $43.051, below the S1 target of 44.722; the 43.095 close was well below the R1 invalidation level of 47.69. Price source: CNBC daily candles." },
    scenariusze: [
      { typ: "spadkowy", tekst: "Bazowo spadek do 44,722 (średnia 20-sesyjna), a niżej do 42,22 (minimum z 2 grudnia).", tekst_en: "Base case: a fall to 44.722 (the 20-session average), and lower to 42.22 (the 2 December low)." },
      { typ: "wzrostowy", tekst: "Zamknięcie dnia powyżej 47,69 (maksimum z 18 listopada) unieważnia scenariusz; dalej oporem jest 49,049.", tekst_en: "A daily close above 47.69 (the 18 November high) invalidates the setup; further resistance is 49.049." }
    ],
    tresc: [
      "Srebro zamknęło się 9 grudnia na 46,991, powyżej poziomu unieważnienia 46,82, więc poprzednia analiza spadkowa została rozliczona jako nietrafiona.",
      "Fed podniósł stopy do 4,00–4,25% i zapowiada kolejne podwyżki w 2027 r., co ciąży metalom szlachetnym; cena wciąż jest wyraźnie pod średnią 50-sesyjną 51,46. Ryzykiem dla scenariusza jest dzisiejsza inflacja CPI w USA i słabszy dolar. Maksimum 47,264 z 9 grudnia pominęliśmy, bo leży mniej niż 1% nad ceną.",
      "Cele 44,722 i 42,22 to średnia 20-sesyjna i minimum z 2 grudnia (CNBC). Unieważnienie to maksimum 47,69 z 18 listopada, a wyżej opór 49,049 z 16 listopada."
    ],
    tresc_en: [
      "Silver closed at 46.991 on 9 December, above the 46.82 invalidation level, so the previous bearish analysis was settled as a miss.",
      "The Fed raised rates to 4.00–4.25% and signals more hikes in 2027, which weighs on precious metals; the price is still well below its 50-session average of 51.46. Risks to the setup are today's US CPI inflation and a weaker dollar. We skipped the 47.264 high from 9 December because it lies less than 1% above the price.",
      "The 44.722 and 42.22 targets are the 20-session average and the 2 December low (CNBC). The invalidation is the 18 November high of 47.69, with resistance at 49.049 from 16 November above."
    ],
    zrodla: [
      { nazwa: "Trading Economics: srebro (10 gru 2026)", url: "https://tradingeconomics.com/commodity/silver" },
      { nazwa: "CNBC: świece dzienne srebra (maksima, minima i średnie z danych wykresów na stronie)", url: "https://www.cnbc.com/quotes/XAG=" }
    ]
  },
  {
    id: "2026-12-08-sp500", instrument: "sp500", data: "2026-12-08", interwal: "D1",
    kierunek: "spadkowy", ai: true, szkic: true,
    tytul: "S&P 500 pod średnimi przed Fed, celem 7 139", tytul_en: "S&P 500 below its averages ahead of the Fed, eyeing 7,139",
    lead: "S&P 500 stracił w poniedziałek około 1% do 7 223 (CNBC) po opóźnieniu raportu kwartalnego Nvidii i spadku Tesli. We wtorek rano kontrakty odbijają o około 0,4%. Dopóki indeks nie zamknie się nad 7 350, bazą jest dalszy spadek do 7 139.",
    lead_en: "The S&P 500 lost about 1% on Monday to 7,223 (CNBC) after Nvidia delayed its quarterly filing and Tesla fell. On Tuesday morning futures rebound about 0.4%. Unless the index closes above 7,350, a further fall to 7,139 is the base case.",
    poziomy: { cena: 7222.54, opory: [7350.28, 7427.36], wsparcia: [7138.93, 6970.11] },
    wynik: { status: "trafiona", data: "2026-12-10", komentarz: "10 gru S&P 500 spadł do 7 038,67, poniżej celu S1 7 138,93; od publikacji żadne zamknięcie nie przekroczyło R1 7 350,28 (najwyżej 7 258,07 9 gru). Źródło ceny: świece dzienne CNBC.", komentarz_en: "On 10 Dec the S&P 500 fell to 7,038.67, below the S1 target of 7,138.93; since publication no close exceeded R1 7,350.28 (the highest was 7,258.07 on 9 Dec). Price source: CNBC daily candles." },
    scenariusze: [
      { typ: "spadkowy", tekst: "Bazowo spadek do 7 138,93 (minimum z 24 listopada), a niżej do 6 970,11 (minimum z 25 listopada).", tekst_en: "Base case: a fall to 7,138.93 (the 24 November low), and lower to 6,970.11 (the 25 November low)." },
      { typ: "wzrostowy", tekst: "Zamknięcie dnia powyżej 7 350,28 (średnia 20-sesyjna) unieważnia scenariusz; dalej oporem jest 7 427,36.", tekst_en: "A daily close above 7,350.28 (the 20-session average) invalidates the setup; further resistance is 7,427.36." }
    ],
    tresc: [
      "S&P 500 spadł 7 grudnia do 7 200,67, poniżej celu 7 211,46, więc poprzednia analiza spadkowa została rozliczona jako trafiona.",
      "Indeks jest pod średnimi 20-, 50- i 100-sesyjną, a wyprzedaż spółek AI trwa od tygodnia. Ryzykiem dla scenariusza jest odbicie spółek technologicznych, które sygnalizują poranne kontrakty, oraz środowa decyzja Fed i czwartkowa inflacja CPI. Maksimum 7 265,63 z 7 grudnia pominęliśmy, bo leży mniej niż 1% nad ceną.",
      "Cele 7 138,93 i 6 970,11 to minima z 24 i 25 listopada (CNBC). Unieważnienie to średnia 20-sesyjna 7 350,28, a wyżej opór 7 427,36 z 2 grudnia."
    ],
    tresc_en: [
      "The S&P 500 fell to 7,200.67 on 7 December, below the 7,211.46 target, so the previous bearish analysis was settled as a hit.",
      "The index is below its 20-, 50- and 100-session averages, and the AI stock sell-off has lasted a week. Risks to the setup are the tech rebound signalled by morning futures, Wednesday's Fed decision and Thursday's CPI inflation. We skipped the 7,265.63 high from 7 December because it lies less than 1% above the price.",
      "The 7,138.93 and 6,970.11 targets are the 24 and 25 November lows (CNBC). The invalidation is the 20-session average of 7,350.28, with resistance at 7,427.36 from 2 December above."
    ],
    zrodla: [
      { nazwa: "Trading Economics: giełda w USA (8 gru 2026)", url: "https://tradingeconomics.com/united-states/stock-market" },
      { nazwa: "CNBC: świece dzienne S&P 500 (maksima, minima i średnie z danych wykresów na stronie)", url: "https://www.cnbc.com/quotes/.SPX" }
    ]
  },
  {
    id: "2026-12-08-ropa", instrument: "wti", data: "2026-12-08", interwal: "D1",
    kierunek: "spadkowy", ai: true, szkic: true,
    tytul: "Ropa WTI spada trzeci dzień, celem 79,87", tytul_en: "WTI crude falls for a third day, eyeing 79.87",
    lead: "Ropa WTI zamknęła poniedziałek na 81,59 USD (CNBC), trzeci spadek z rzędu, przy rosnącym eksporcie z Bliskiego Wschodu i prognozach nadwyżki podaży w 2027 r. Dopóki cena nie zamknie się nad 84,58, bazą jest spadek do 79,87.",
    lead_en: "WTI crude closed Monday at $81.59 (CNBC), its third straight fall, as Middle East exports rise and forecasts point to a supply surplus in 2027. Unless the price closes above 84.58, a fall to 79.87 is the base case.",
    poziomy: { cena: 81.59, opory: [84.58, 87.09], wsparcia: [79.87, 79.07] },
    wynik: { status: "trafiona", data: "2026-12-11", komentarz: "11 gru ropa WTI spadła do 75,68 USD, poniżej celów S1 79,87 i S2 79,07; od publikacji żadne zamknięcie nie przekroczyło R1 84,58 (najwyżej 82,29 8 gru). Źródło ceny: świece dzienne CNBC.", komentarz_en: "On 11 Dec WTI crude fell to $75.68, below the S1 target of 79.87 and S2 of 79.07; since publication no close exceeded R1 84.58 (the highest was 82.29 on 8 Dec). Price source: CNBC daily candles." },
    scenariusze: [
      { typ: "spadkowy", tekst: "Bazowo spadek do 79,87 (minimum z 23 listopada), a niżej do 79,07 (minimum z 24 listopada).", tekst_en: "Base case: a fall to 79.87 (the 23 November low), and lower to 79.07 (the 24 November low)." },
      { typ: "wzrostowy", tekst: "Zamknięcie dnia powyżej 84,58 (maksimum z 4 grudnia) unieważnia scenariusz; dalej oporem jest 87,09.", tekst_en: "A daily close above 84.58 (the 4 December high) invalidates the setup; further resistance is 87.09." }
    ],
    tresc: [
      "Ropa zamknęła się 7 grudnia na 81,59, poniżej poziomu unieważnienia 82,28, więc poprzednia analiza wzrostowa została rozliczona jako nietrafiona.",
      "Cena jest pod średnimi 20- i 50-sesyjną (84,64 i 91,01). Ryzykiem dla scenariusza są ataki na tankowce w Zatoce Perskiej i starcia Huti z Arabią Saudyjską. Poziom 82,28 i poniedziałkowe minimum 80,80 pominęliśmy, bo leżą mniej niż 1% od ceny.",
      "Cele 79,87 i 79,07 to minima z 23 i 24 listopada (CNBC). Unieważnienie to maksimum 84,58 z 4 grudnia, a wyżej opór 87,09 z 1 grudnia."
    ],
    tresc_en: [
      "Crude closed at 81.59 on 7 December, below the 82.28 invalidation level, so the previous bullish analysis was settled as a miss.",
      "The price is below its 20- and 50-session averages (84.64 and 91.01). Risks to the setup are attacks on tankers in the Persian Gulf and Houthi-Saudi clashes. We skipped the 82.28 level and Monday's low of 80.80 because they lie less than 1% from the price.",
      "The 79.87 and 79.07 targets are the 23 and 24 November lows (CNBC). The invalidation is the 4 December high of 84.58, with resistance at 87.09 from 1 December above."
    ],
    zrodla: [
      { nazwa: "Trading Economics: ropa naftowa (8 gru 2026)", url: "https://tradingeconomics.com/commodity/crude-oil" },
      { nazwa: "CNBC: świece dzienne ropy WTI (maksima, minima i średnie z danych wykresów na stronie)", url: "https://www.cnbc.com/quotes/@CL.1" }
    ]
  },
  {
    id: "2026-12-08-eurusd", instrument: "eurusd", data: "2026-12-08", interwal: "D1",
    kierunek: "wzrostowy", ai: true, szkic: true,
    tytul: "EUR/USD odbija po słabych danych z USA, celem 1,0952", tytul_en: "EUR/USD rebounds after weak US data, eyeing 1.0952",
    lead: "EUR/USD zamknął poniedziałek na 1,0871 (CNBC), drugi wzrost z rzędu po spadku zatrudnienia w USA. Dolar słabnie mimo oczekiwanej podwyżki stóp Fed. Dopóki kurs nie zamknie się pod 1,0789, bazą jest ruch do 1,0952.",
    lead_en: "EUR/USD closed Monday at 1.0871 (CNBC), its second straight rise after US payrolls fell. The dollar weakens despite an expected Fed hike. Unless the rate closes below 1.0789, a move to 1.0952 is the base case.",
    poziomy: { cena: 1.0871, opory: [1.0952, 1.0992], wsparcia: [1.0789] },
    wynik: { status: "nietrafiona", data: "2026-12-10", komentarz: "10 gru EUR/USD zamknął się na 1,0761, poniżej poziomu unieważnienia S1 1,0789; najwyższe maksimum od publikacji, 1,0908 z 8 gru, nie dotknęło celu R1 1,0952. Źródło ceny: świece dzienne CNBC.", komentarz_en: "On 10 Dec EUR/USD closed at 1.0761, below the S1 invalidation level of 1.0789; the highest high since publication, 1.0908 on 8 Dec, did not touch the R1 target of 1.0952. Price source: CNBC daily candles." },
    scenariusze: [
      { typ: "wzrostowy", tekst: "Bazowo wzrost do 1,0952 (średnia 20-sesyjna), a wyżej do 1,0992 (maksimum z 25 listopada).", tekst_en: "Base case: a rise to 1.0952 (the 20-session average), and higher to 1.0992 (the 25 November high)." },
      { typ: "spadkowy", tekst: "Zamknięcie dnia poniżej 1,0789 (minimum z 4 grudnia) unieważnia scenariusz.", tekst_en: "A daily close below 1.0789 (the 4 December low) invalidates the setup." }
    ],
    tresc: [
      "Poprzednia analiza spadkowa z 24 listopada minęła bez rozstrzygnięcia: przez 10 sesji kurs nie dotknął celu 1,0762 ani nie zamknął się nad 1,1023.",
      "Rynek wycenia w około 95% podwyżkę stóp Fed w środę, więc decyzja jest w dużej mierze w cenie; ryzykiem dla scenariusza jest jastrzębi komunikat Fed i czwartkowa inflacja CPI. Poniżej ceny jest tylko jedno wsparcie ze świec, 1,0789, więc podajemy jeden poziom unieważnienia.",
      "Cele 1,0952 i 1,0992 to średnia 20-sesyjna i maksimum z 25 listopada (CNBC). Unieważnienie to minimum 1,0789 z 4 grudnia."
    ],
    tresc_en: [
      "The previous bearish analysis from 24 November ended without a resolution: over 10 sessions the rate neither touched the 1.0762 target nor closed above 1.1023.",
      "Markets price about a 95% chance of a Fed hike on Wednesday, so the decision is largely priced in; risks to the setup are a hawkish Fed message and Thursday's CPI inflation. There is only one candle support below the price, 1.0789, so we give a single invalidation level.",
      "The 1.0952 and 1.0992 targets are the 20-session average and the 25 November high (CNBC). The invalidation is the 4 December low of 1.0789."
    ],
    zrodla: [
      { nazwa: "Trading Economics: dolar amerykański (8 gru 2026)", url: "https://tradingeconomics.com/united-states/currency" },
      { nazwa: "CNBC: świece dzienne EUR/USD (maksima, minima i średnie z danych wykresów na stronie)", url: "https://www.cnbc.com/quotes/EUR=" }
    ]
  },
  {
    id: "2026-12-07-zloto", instrument: "xauusd", data: "2026-12-07", interwal: "D1",
    kierunek: "wzrostowy", ai: true, szkic: true,
    tytul: "Złoto odbija po słabym raporcie z USA, celem 3 855", tytul_en: "Gold rebounds after weak US jobs data, eyeing 3,855",
    lead: "Złoto zamknęło piątek na 3 790 USD (CNBC), najwyżej od dwóch tygodni, po spadku zatrudnienia w USA. W poniedziałek rano cofa się o około 0,8% do 3 767 przed posiedzeniem Fed. Dopóki cena nie zamknie się pod 3 631, bazą jest ruch do 3 855.",
    lead_en: "Gold closed Friday at $3,790 (CNBC), a two-week high, after US payrolls fell. On Monday morning it slips about 0.8% to 3,767 ahead of the Fed meeting. Unless the price closes below 3,631, a move to 3,855 is the base case.",
    poziomy: { cena: 3790.05, opory: [3855.09, 3922.35], wsparcia: [3630.84, 3571.3] },
    wynik: { status: "bez rozstrzygnięcia", data: "2026-12-18", komentarz: "Przez 10 sesji (7–18 gru) cena nie dotknęła celu R1 3 855,09 (najwyżej 3 852,22 9 gru) ani nie zamknęła się poniżej S1 3 630,84 (najniżej 3 657,2 18 gru). Horyzont minął bez rozstrzygnięcia. Źródło ceny: świece dzienne CNBC.", komentarz_en: "Over 10 sessions (7–18 Dec) the price neither touched the R1 target of 3,855.09 (the highest was 3,852.22 on 9 Dec) nor closed below S1 3,630.84 (the lowest close was 3,657.2 on 18 Dec). The horizon passed without a resolution. Price source: CNBC daily candles." },
    scenariusze: [
      { typ: "wzrostowy", tekst: "Bazowo wzrost do 3 855,09 (maksimum z 18 listopada), a wyżej do 3 922,35 (maksimum z 13 listopada).", tekst_en: "Base case: a rise to 3,855.09 (the 18 November high), and higher to 3,922.35 (the 13 November high)." },
      { typ: "spadkowy", tekst: "Zamknięcie dnia poniżej 3 630,84 (minimum z 4 grudnia) unieważnia scenariusz; dalej wsparciem jest 3 571,30.", tekst_en: "A daily close below 3,630.84 (the 4 December low) invalidates the setup; further support is 3,571.30." }
    ],
    tresc: [
      "Złoto zamknęło się 4 grudnia na 3 790,05, powyżej poziomu unieważnienia 3 774,80, więc poprzednia analiza spadkowa została rozliczona jako nietrafiona.",
      "Kruszec zyskał po spadku zatrudnienia w USA o 6 tys. i osłabieniu dolara, ale rynek wycenia w około 95% podwyżkę stóp Fed w tym tygodniu, co jest głównym ryzykiem dla scenariusza. Pierwszym wsparciem jest średnia 20-sesyjna 3 745,70, blisko obecnej ceny.",
      "Cele 3 855,09 i 3 922,35 to maksima z 18 i 13 listopada (CNBC). Unieważnienie to piątkowe minimum 3 630,84, a niżej wsparcie 3 571,30 z 2 grudnia."
    ],
    tresc_en: [
      "Gold closed at 3,790.05 on 4 December, above the 3,774.80 invalidation level, so the previous bearish analysis was settled as a miss.",
      "The metal gained after US payrolls fell by 6K and the dollar weakened, but markets price about a 95% chance of a Fed hike this week, the main risk to the setup. The first support is the 20-session average of 3,745.70, close to the current price.",
      "The 3,855.09 and 3,922.35 targets are the 18 and 13 November highs (CNBC). The invalidation is Friday's low of 3,630.84, with support at 3,571.30 from 2 December below."
    ],
    zrodla: [
      { nazwa: "Trading Economics: złoto (7 gru 2026)", url: "https://tradingeconomics.com/commodity/gold" },
      { nazwa: "CNBC: świece dzienne złota (maksima, minima i średnie z danych wykresów na stronie)", url: "https://www.cnbc.com/quotes/XAU=" }
    ]
  },
  {
    id: "2026-12-07-bitcoin", instrument: "btcusd", data: "2026-12-07", interwal: "D1",
    kierunek: "spadkowy", ai: true, szkic: true,
    tytul: "Bitcoin odbija pod oporem 50 730, celem 45 871", tytul_en: "Bitcoin rebounds below 50,730 resistance, eyeing 45,871",
    lead: "Bitcoin spadł w piątek do 41 679 USD (Coinbase), a w weekend do 40 811. W poniedziałek rano odbija do około 48 280 (Gemini), ale wciąż jest daleko pod średnimi. Dopóki cena nie zamknie się nad 50 730, bazą jest powrót do 45 871.",
    lead_en: "Bitcoin fell to $41,679 on Friday (Coinbase) and to 40,811 over the weekend. On Monday morning it rebounds to about 48,280 (Gemini) but remains far below its averages. Unless the price closes above 50,730, a return to 45,871 is the base case.",
    poziomy: { cena: 48277.28, opory: [50730.1, 53527.6], wsparcia: [45871.3, 42883.6] },
    wynik: { status: "trafiona", data: "2026-12-11", komentarz: "11 gru bitcoin spadł do 45 617 USD, poniżej celu S1 45 871,3; od publikacji żadne zamknięcie nie przekroczyło R1 50 730,1 (najwyżej 50 439 9 gru). Źródło ceny: świece dzienne Coinbase.", komentarz_en: "On 11 Dec bitcoin fell to $45,617, below the S1 target of 45,871.3; since publication no close exceeded R1 50,730.1 (the highest was 50,439 on 9 Dec). Price source: Coinbase daily candles." },
    scenariusze: [
      { typ: "spadkowy", tekst: "Bazowo spadek do 45 871,30 (maksimum z 5 grudnia), a niżej do 42 883,60 (minimum z 6 grudnia).", tekst_en: "Base case: a fall to 45,871.30 (the 5 December high), and lower to 42,883.60 (the 6 December low)." },
      { typ: "wzrostowy", tekst: "Zamknięcie dnia powyżej 50 730,10 (minimum z 3 grudnia) unieważnia scenariusz; dalej oporem jest 53 527,60.", tekst_en: "A daily close above 50,730.10 (the 3 December low) invalidates the setup; further resistance is 53,527.60." }
    ],
    tresc: [
      "Bitcoin zamknął się 4 grudnia na 45 442,60, poniżej poziomu unieważnienia 50 730,10, więc poprzednia analiza wzrostowa została rozliczona jako nietrafiona.",
      "Kryptowaluta jest w silnym trendzie spadkowym: średnia 20-sesyjna to 57 797, a 50-sesyjna 69 038. Poniedziałkowe odbicie może być korektą po wyprzedaży; ryzykiem dla scenariusza jest dalszy powrót apetytu na ryzyko.",
      "Cele 45 871,30 i 42 883,60 to maksimum z 5 i minimum z 6 grudnia (Coinbase). Unieważnienie to dawne wsparcie 50 730,10 z 3 grudnia, a wyżej opór 53 527,60 z 4 grudnia."
    ],
    tresc_en: [
      "Bitcoin closed at 45,442.60 on 4 December, below the 50,730.10 invalidation level, so the previous bullish analysis was settled as a miss.",
      "The cryptocurrency is in a strong downtrend: the 20-session average is 57,797 and the 50-session average 69,038. Monday's rebound may be a correction after the sell-off; a further return of risk appetite is the risk to the setup.",
      "The 45,871.30 and 42,883.60 targets are the 5 December high and 6 December low (Coinbase). The invalidation is the former 50,730.10 support from 3 December, with resistance at 53,527.60 from 4 December above."
    ],
    zrodla: [
      { nazwa: "Gemini: notowanie BTC/USD (7 gru 2026)", url: "https://www.gemini.com/prices/bitcoin" },
      { nazwa: "Coinbase: świece dzienne bitcoina (maksima, minima i średnie z danych wykresów na stronie)", url: "https://www.coinbase.com/price/bitcoin" }
    ]
  },
  {
    id: "2026-12-07-sp500", instrument: "sp500", data: "2026-12-07", interwal: "D1",
    kierunek: "spadkowy", ai: true, szkic: true,
    tytul: "S&P 500 pod średnią po wyprzedaży AI, celem 7 211", tytul_en: "S&P 500 below its average after the AI sell-off, eyeing 7,211",
    lead: "S&P 500 stracił w piątek 1,5% do 7 297 (CNBC) po słabym raporcie z rynku pracy i wyprzedaży spółek AI, a w poniedziałek rano kontrakty tracą około 0,4%. Dopóki indeks nie zamknie się nad 7 372, bazą jest spadek do 7 211.",
    lead_en: "The S&P 500 lost 1.5% on Friday to 7,297 (CNBC) after a weak jobs report and an AI sell-off, and on Monday morning futures lose about 0.4%. Unless the index closes above 7,372, a fall to 7,211 is the base case.",
    poziomy: { cena: 7297.07, opory: [7372.14, 7427.36], wsparcia: [7211.46, 7138.93] },
    wynik: { status: "trafiona", data: "2026-12-07", komentarz: "7 gru S&P 500 spadł do 7 200,67, poniżej celu S1 7 211,46; od publikacji żadne zamknięcie nie przekroczyło R1 7 372,14 (zamknięcie 7 222,54). Źródło ceny: świece dzienne CNBC.", komentarz_en: "On 7 Dec the S&P 500 fell to 7,200.67, below the S1 target of 7,211.46; since publication no close exceeded R1 7,372.14 (the close was 7,222.54). Price source: CNBC daily candles." },
    scenariusze: [
      { typ: "spadkowy", tekst: "Bazowo spadek do 7 211,46 (minimum z 27 listopada), a niżej do 7 138,93 (minimum z 24 listopada).", tekst_en: "Base case: a fall to 7,211.46 (the 27 November low), and lower to 7,138.93 (the 24 November low)." },
      { typ: "wzrostowy", tekst: "Zamknięcie dnia powyżej 7 372,14 (maksimum z 4 grudnia) unieważnia scenariusz; dalej oporem jest 7 427,36.", tekst_en: "A daily close above 7,372.14 (the 4 December high) invalidates the setup; further resistance is 7,427.36." }
    ],
    tresc: [
      "S&P 500 zamknął się 4 grudnia na 7 297,07, poniżej poziomu unieważnienia 7 304,94, więc poprzednia analiza wzrostowa została rozliczona jako nietrafiona.",
      "Indeks spadł pod średnią 20-sesyjną 7 358 po doniesieniach o słabszych przychodach OpenAI i spadku zatrudnienia w USA. Ryzykiem dla scenariusza jest środowa decyzja Fed i czwartkowa inflacja CPI. Średnię 7 358 pominęliśmy jako opór, bo leży mniej niż 1% nad ceną.",
      "Cele 7 211,46 i 7 138,93 to minima z 27 i 24 listopada (CNBC). Unieważnienie to piątkowe maksimum 7 372,14, a wyżej opór 7 427,36 z 2 grudnia."
    ],
    tresc_en: [
      "The S&P 500 closed at 7,297.07 on 4 December, below the 7,304.94 invalidation level, so the previous bullish analysis was settled as a miss.",
      "The index fell below its 20-session average of 7,358 after reports of weaker OpenAI revenue and a drop in US payrolls. Risks to the setup are Wednesday's Fed decision and Thursday's CPI inflation. We skipped the 7,358 average as resistance because it lies less than 1% above the price.",
      "The 7,211.46 and 7,138.93 targets are the 27 and 24 November lows (CNBC). The invalidation is Friday's high of 7,372.14, with resistance at 7,427.36 from 2 December above."
    ],
    zrodla: [
      { nazwa: "Trading Economics: giełda w USA (7 gru 2026)", url: "https://tradingeconomics.com/united-states/stock-market" },
      { nazwa: "CNBC: świece dzienne S&P 500 (maksima, minima i średnie z danych wykresów na stronie)", url: "https://www.cnbc.com/quotes/.SPX" }
    ]
  },
  {
    id: "2026-12-07-dax", instrument: "dax", data: "2026-12-07", interwal: "D1",
    kierunek: "wzrostowy", ai: true, szkic: true,
    tytul: "DAX nad średnimi po pięciu wzrostowych sesjach, celem 26 441", tytul_en: "DAX above its averages after five up sessions, eyeing 26,441",
    lead: "DAX zamknął piątek na 25 917 (CNBC), piątą wzrostową sesję z rzędu, mimo wyprzedaży w USA. Indeks jest nad średnimi 20-, 50- i 100-sesyjną. Dopóki nie zamknie się pod 25 603, bazą jest ruch do 26 441.",
    lead_en: "The DAX closed Friday at 25,917 (CNBC), its fifth straight up session, despite the US sell-off. The index is above its 20-, 50- and 100-session averages. Unless it closes below 25,603, a move to 26,441 is the base case.",
    poziomy: { cena: 25917, opory: [26440.6, 26662.8], wsparcia: [25602.51, 25359.5] },
    wynik: { status: "nietrafiona", data: "2026-12-11", komentarz: "11 gru DAX zamknął się na 25 315,6, poniżej poziomu unieważnienia S1 25 602,51; najwyższe maksimum od publikacji, 26 072,2 z 9 gru, nie dotknęło celu R1 26 440,6. Źródło ceny: świece dzienne CNBC.", komentarz_en: "On 11 Dec the DAX closed at 25,315.6, below the S1 invalidation level of 25,602.51; the highest high since publication, 26,072.2 on 9 Dec, did not touch the R1 target of 26,440.6. Price source: CNBC daily candles." },
    scenariusze: [
      { typ: "wzrostowy", tekst: "Bazowo wzrost do 26 440,60 (maksimum z 17 listopada), a wyżej do 26 662,80 (maksimum z 11 listopada).", tekst_en: "Base case: a rise to 26,440.60 (the 17 November high), and higher to 26,662.80 (the 11 November high)." },
      { typ: "spadkowy", tekst: "Zamknięcie dnia poniżej 25 602,51 (średnia 50-sesyjna) unieważnia scenariusz; dalej wsparciem jest 25 359,50.", tekst_en: "A daily close below 25,602.51 (the 50-session average) invalidates the setup; further support is 25,359.50." }
    ],
    tresc: [
      "DAX dotarł 4 grudnia do 25 996,20, powyżej celu 25 945,50, więc poprzednia analiza wzrostowa została rozliczona jako trafiona.",
      "Wzrosty prowadzą spółki zbrojeniowe, z Rheinmetall na czele. Ryzykiem dla scenariusza jest dalsza wyprzedaż spółek technologicznych w USA i decyzja Fed. Maksimum 26 139,20 z 18 listopada i piątkowe minimum 25 683,30 pominęliśmy, bo leżą mniej niż 1% od ceny.",
      "Cele 26 440,60 i 26 662,80 to maksima z 17 i 11 listopada (CNBC). Unieważnienie to średnia 50-sesyjna 25 602,51, a niżej wsparcie 25 359,50 z 30 listopada."
    ],
    tresc_en: [
      "The DAX reached 25,996.20 on 4 December, above the 25,945.50 target, so the previous bullish analysis was settled as a hit.",
      "Defence stocks lead the gains, with Rheinmetall in front. Risks to the setup are a further US tech sell-off and the Fed decision. We skipped the 26,139.20 high from 18 November and Friday's low of 25,683.30 because they lie less than 1% from the price.",
      "The 26,440.60 and 26,662.80 targets are the 17 and 11 November highs (CNBC). The invalidation is the 50-session average of 25,602.51, with support at 25,359.50 from 30 November below."
    ],
    zrodla: [
      { nazwa: "Trading Economics: DAX (4 gru 2026)", url: "https://tradingeconomics.com/germany/stock-market" },
      { nazwa: "CNBC: świece dzienne DAX (maksima, minima i średnie z danych wykresów na stronie)", url: "https://www.cnbc.com/quotes/.GDAXI" }
    ]
  },
  {
    id: "2026-12-04-zloto", instrument: "xauusd", data: "2026-12-04", interwal: "D1",
    kierunek: "spadkowy", ai: true, szkic: true,
    tytul: "Złoto oddaje wzrosty, celem 3 571", tytul_en: "Gold gives back its gains, eyeing 3,571",
    lead: "Złoto zamknęło czwartek na 3 733 USD (CNBC) po wybiciu do 3 775, ale w piątek rano traci ponad 2% do około 3 650 przy mocnym dolarze i oczekiwanej podwyżce stóp Fed. Dopóki cena nie zamknie się nad 3 775, bazą jest powrót do 3 571.",
    lead_en: "Gold closed Thursday at $3,733 (CNBC) after spiking to 3,775, but on Friday morning it loses more than 2% to about 3,650 amid a strong dollar and an expected Fed hike. Unless the price closes above 3,775, a return to 3,571 is the base case.",
    poziomy: { cena: 3732.86, opory: [3774.8, 3855.09], wsparcia: [3571.3, 3430.1] },
    wynik: { status: "nietrafiona", data: "2026-12-04", komentarz: "4 gru złoto zamknęło się na 3 790,05 USD, powyżej poziomu unieważnienia R1 3 774,80; minimum dnia 3 630,84 nie dotknęło celu S1 3 571,30. Źródło ceny: świece dzienne CNBC.", komentarz_en: "On 4 Dec gold closed at $3,790.05, above the R1 invalidation level of 3,774.80; the day's low of 3,630.84 did not touch the S1 target of 3,571.30. Price source: CNBC daily candles." },
    scenariusze: [
      { typ: "spadkowy", tekst: "Bazowo spadek do 3 571,30 (minimum z 2 grudnia), a niżej do 3 430,10 (minimum z 25 listopada).", tekst_en: "Base case: a fall to 3,571.30 (the 2 December low), and lower to 3,430.10 (the 25 November low)." },
      { typ: "wzrostowy", tekst: "Zamknięcie dnia powyżej 3 774,80 (maksimum z 3 grudnia) unieważnia scenariusz; dalej oporem jest 3 855,09.", tekst_en: "A daily close above 3,774.80 (the 3 December high) invalidates the setup; further resistance is 3,855.09." }
    ],
    tresc: [
      "Złoto dotarło 3 grudnia do 3 774,80, powyżej celu 3 723, więc poprzednia analiza wzrostowa została rozliczona jako trafiona.",
      "W piątek kruszec traci na fali wyprzedaży spółek AI po doniesieniach o słabszych przychodach OpenAI, a dolar zmierza do szóstego z rzędu tygodniowego wzrostu. Ryzykiem dla scenariusza jest popyt na bezpieczne aktywa po załamaniu na rynku kryptowalut oraz dzisiejszy raport z rynku pracy.",
      "Cele 3 571,30 i 3 430,10 to minima z 2 grudnia i 25 listopada (CNBC). Unieważnienie to czwartkowe maksimum 3 774,80, a wyżej opór 3 855,09 z 18 listopada."
    ],
    tresc_en: [
      "Gold reached 3,774.80 on 3 December, above the 3,723 target, so the previous bullish analysis was settled as a hit.",
      "On Friday the metal falls amid the AI stock sell-off after reports of weaker OpenAI revenue, while the dollar heads for a sixth straight weekly gain. Risks to the setup are safe-haven demand after the crypto crash and today's jobs report.",
      "The 3,571.30 and 3,430.10 targets are the 2 December and 25 November lows (CNBC). The invalidation is Thursday's high of 3,774.80, with resistance at 3,855.09 from 18 November above."
    ],
    zrodla: [
      { nazwa: "Trading Economics: Gold Slides on Renewed AI-Driven Selloff (4 gru 2026)", url: "https://tradingeconomics.com/commodity/gold" },
      { nazwa: "CNBC: świece dzienne złota (maksima, minima i średnie z danych wykresów na stronie)", url: "https://www.cnbc.com/quotes/XAU=" }
    ]
  },
  {
    id: "2026-12-04-srebro", instrument: "xagusd", data: "2026-12-04", interwal: "D1",
    kierunek: "spadkowy", ai: true, szkic: true,
    tytul: "Srebro cofa się spod 47, celem 42,22", tytul_en: "Silver retreats from below 47, eyeing 42.22",
    lead: "Srebro zamknęło czwartek na 45,56 USD (CNBC) po wybiciu do 46,82, a w piątek rano traci 4,5% do około 43,5. Dopóki cena nie zamknie się nad 46,82, bazą jest spadek do 42,22.",
    lead_en: "Silver closed Thursday at $45.56 (CNBC) after spiking to 46.82, and on Friday morning it loses 4.5% to about 43.5. Unless the price closes above 46.82, a fall to 42.22 is the base case.",
    poziomy: { cena: 45.561, opory: [46.82, 47.69], wsparcia: [42.22, 40.66] },
    wynik: { status: "nietrafiona", data: "2026-12-09", komentarz: "9 gru srebro zamknęło się na 46,991 USD, powyżej poziomu unieważnienia R1 46,82; najniższe minimum od publikacji, 43,083 z 4 gru, nie dotknęło celu S1 42,22. Źródło ceny: świece dzienne CNBC.", komentarz_en: "On 9 Dec silver closed at $46.991, above the R1 invalidation level of 46.82; the lowest low since publication, 43.083 on 4 Dec, did not touch the S1 target of 42.22. Price source: CNBC daily candles." },
    scenariusze: [
      { typ: "spadkowy", tekst: "Bazowo spadek do 42,22 (minimum z 2 grudnia), a niżej do 40,66 (minimum z 24 listopada).", tekst_en: "Base case: a fall to 42.22 (the 2 December low), and lower to 40.66 (the 24 November low)." },
      { typ: "wzrostowy", tekst: "Zamknięcie dnia powyżej 46,82 (maksimum z 3 grudnia) unieważnia scenariusz; dalej oporem jest 47,69.", tekst_en: "A daily close above 46.82 (the 3 December high) invalidates the setup; further resistance is 47.69." }
    ],
    tresc: [
      "Srebro dotarło 3 grudnia do 46,82, powyżej celu 45, więc poprzednia analiza wzrostowa została rozliczona jako trafiona.",
      "Czwartkowe wybicie do dwutygodniowego maksimum szybko się odwraca: w piątek metale tracą razem z akcjami spółek AI, a dolar pozostaje przy 105. Ryzykiem jest dzisiejszy raport z rynku pracy.",
      "Cele 42,22 i 40,66 to minima z 2 grudnia i 24 listopada (CNBC). Unieważnienie to czwartkowe maksimum 46,82, a wyżej opór 47,69 z 18 listopada. 20-sesyjna średnia około 45,97 leży zbyt blisko ceny, by ją wykorzystać."
    ],
    tresc_en: [
      "Silver reached 46.82 on 3 December, above the 45 target, so the previous bullish analysis was settled as a hit.",
      "Thursday's spike to a two-week high is quickly reversing: on Friday metals fall along with AI stocks, and the dollar stays near 105. The risk is today's jobs report.",
      "The 42.22 and 40.66 targets are the 2 December and 24 November lows (CNBC). The invalidation is Thursday's high of 46.82, with resistance at 47.69 from 18 November above. The 20-session average around 45.97 sits too close to the price to use."
    ],
    zrodla: [
      { nazwa: "Trading Economics: Silver Climbs to Two-Week High (3 gru 2026), Gold Slides (4 gru 2026)", url: "https://tradingeconomics.com/commodity/silver" },
      { nazwa: "CNBC: świece dzienne srebra (maksima, minima i średnie z danych wykresów na stronie)", url: "https://www.cnbc.com/quotes/XAG=" }
    ]
  },
  {
    id: "2026-12-04-gbpusd", instrument: "gbpusd", data: "2026-12-04", interwal: "D1",
    kierunek: "wzrostowy", ai: true, szkic: true,
    tytul: "GBP/USD na minimum od maja, odbicie do 1,3095?", tytul_en: "GBP/USD at its lowest since May, a rebound to 1.3095?",
    lead: "GBP/USD spadł w czwartek do 1,2949 (CNBC), najniżej w danych od maja, przy dolarze na 21-miesięcznym szczycie. Szkic zakłada odbicie do 1,3095, ale tylko dopóki kurs nie zamknie się poniżej 1,2949.",
    lead_en: "GBP/USD fell to 1.2949 on Thursday (CNBC), the lowest in the data since May, with the dollar at a 21-month high. The draft assumes a rebound to 1.3095, but only while the rate does not close below 1.2949.",
    poziomy: { cena: 1.2968, opory: [1.3095, 1.3153], wsparcia: [1.2949] },
    wynik: { status: "nietrafiona", data: "2026-12-10", komentarz: "10 gru GBP/USD zamknął się na 1,2906, poniżej poziomu unieważnienia S1 1,2949; najwyższe maksimum od publikacji, 1,3062 z 9 gru, nie dotknęło celu R1 1,3095. Źródło ceny: świece dzienne CNBC.", komentarz_en: "On 10 Dec GBP/USD closed at 1.2906, below the S1 invalidation level of 1.2949; the highest high since publication, 1.3062 on 9 Dec, did not touch the R1 target of 1.3095. Price source: CNBC daily candles." },
    scenariusze: [
      { typ: "wzrostowy", tekst: "Bazowo odbicie do 1,3095 (maksimum z 1 grudnia), a wyżej do 1,3153 (20-sesyjna średnia).", tekst_en: "Base case: a rebound to 1.3095 (the 1 December high), and higher to 1.3153 (the 20-session average)." },
      { typ: "spadkowy", tekst: "Zamknięcie dnia poniżej 1,2949 (minimum z 3 grudnia, najniżej w danych od maja) unieważnia scenariusz.", tekst_en: "A daily close below 1.2949 (the 3 December low, the lowest in the data since May) invalidates the setup." }
    ],
    tresc: [
      "GBP/USD spadł 3 grudnia do 1,2949, poniżej celu 1,2965, więc poprzednia analiza spadkowa została rozliczona jako trafiona.",
      "Funt jest wyprzedany po pięciu sesjach umocnienia dolara, a słabszy od oczekiwań raport z rynku pracy w USA mógłby wywołać odbicie. Ryzyko jest wysokie: w piątek rano kurs jest tuż przy poziomie unieważnienia, a rynek wycenia grudniową podwyżkę stóp Fed.",
      "Cel 1,3095 to maksimum z 1 grudnia (CNBC), a 1,3153 to 20-sesyjna średnia. Unieważnienie to czwartkowe minimum 1,2949, tylko około 0,15% pod ceną, bo w danych od maja nie ma niższego poziomu."
    ],
    tresc_en: [
      "GBP/USD fell to 1.2949 on 3 December, below the 1.2965 target, so the previous bearish analysis was settled as a hit.",
      "The pound is oversold after five sessions of dollar strength, and a weaker-than-expected US jobs report could trigger a rebound. The risk is high: on Friday morning the rate sits right at the invalidation level, and markets price a December Fed hike.",
      "The 1.3095 target is the 1 December high (CNBC), and 1.3153 is the 20-session average. The invalidation is Thursday's low of 1.2949, only about 0.15% below the price, because the data since May has no lower level."
    ],
    zrodla: [
      { nazwa: "Trading Economics: Dollar Heads for Sixth Straight Weekly Rise (4 gru 2026)", url: "https://tradingeconomics.com/united-states/currency" },
      { nazwa: "CNBC: świece dzienne GBP/USD (maksima, minima i średnie z danych wykresów na stronie)", url: "https://www.cnbc.com/quotes/GBP=" }
    ]
  },
  {
    id: "2026-12-04-bitcoin", instrument: "btcusd", data: "2026-12-04", interwal: "D1",
    kierunek: "wzrostowy", ai: true, szkic: true,
    tytul: "Bitcoin po krachu, odbicie do 55 111?", tytul_en: "Bitcoin after the crash, a rebound to 55,111?",
    lead: "Bitcoin spadł w czwartek do 50 730 USD (Coinbase), najniżej od dwóch lat, po apelu dużych firm technologicznych o mocniejsze szyfrowanie wobec zagrożeń ze strony AI. W piątek rano kurs stabilizuje się około 52 100. Dopóki nie zamknie się poniżej 50 730, bazą jest odbicie do 55 111.",
    lead_en: "Bitcoin fell to $50,730 on Thursday (Coinbase), a two-year low, after major tech firms called for stronger encryption against AI threats. On Friday morning the price steadies around 52,100. While it does not close below 50,730, a rebound to 55,111 is the base case.",
    poziomy: { cena: 52103.9, opory: [55111, 57658.7], wsparcia: [50730.1] },
    wynik: { status: "nietrafiona", data: "2026-12-04", komentarz: "4 gru bitcoin zamknął się na 45 442,60 USD, poniżej poziomu unieważnienia S1 50 730,10; maksimum 53 527,60 nie dotknęło celu R1 55 111. Źródło ceny: świece dzienne Coinbase.", komentarz_en: "On 4 Dec bitcoin closed at $45,442.60, below the S1 invalidation level of 50,730.10; the high of 53,527.60 did not touch the R1 target of 55,111. Price source: Coinbase daily candles." },
    scenariusze: [
      { typ: "wzrostowy", tekst: "Bazowo odbicie do 55 111 (minimum z 21 listopada, teraz opór), a wyżej do 57 658,70 (minimum z 20 listopada).", tekst_en: "Base case: a rebound to 55,111 (the 21 November low, now resistance), and higher to 57,658.70 (the 20 November low)." },
      { typ: "spadkowy", tekst: "Zamknięcie dnia poniżej 50 730,10 (minimum z 3 grudnia, najniżej w danych od grudnia 2025) unieważnia scenariusz.", tekst_en: "A daily close below 50,730.10 (the 3 December low, the lowest in the data since December 2025) invalidates the setup." }
    ],
    tresc: [
      "Bitcoin spadł 3 grudnia do 50 730,10, poniżej celu 55 111, więc poprzednia analiza spadkowa została rozliczona jako trafiona.",
      "Po spadku o ponad 10% w jeden dzień rynek szuka dna; piątkowa świeca ma wyższe minimum (51 281,60). Ryzykiem jest dalsza panika wokół bezpieczeństwa kryptografii i mocny dolar przed raportem z rynku pracy.",
      "Cele 55 111 i 57 658,70 to minima z 21 i 20 listopada (Coinbase), które po przebiciu działają jako opór. Unieważnienie to czwartkowe minimum 50 730,10, około 2,6% pod ceną."
    ],
    tresc_en: [
      "Bitcoin fell to 50,730.10 on 3 December, below the 55,111 target, so the previous bearish analysis was settled as a hit.",
      "After a drop of more than 10% in one day the market is looking for a bottom; Friday's candle has a higher low (51,281.60). The risk is further panic over cryptographic security and a strong dollar ahead of the jobs report.",
      "The 55,111 and 57,658.70 targets are the 21 and 20 November lows (Coinbase), which act as resistance after being broken. The invalidation is Thursday's low of 50,730.10, about 2.6% below the price."
    ],
    zrodla: [
      { nazwa: "Trading Economics: apel o mocniejsze szyfrowanie i spadek bitcoina (3–4 gru 2026)", url: "https://tradingeconomics.com/commodity/silver" },
      { nazwa: "Coinbase: świece dzienne BTC/USD (maksima, minima i średnie z danych wykresów na stronie)", url: "https://www.coinbase.com/price/bitcoin" }
    ]
  },
  {
    id: "2026-12-03-sp500", instrument: "sp500", data: "2026-12-03", interwal: "D1",
    kierunek: "wzrostowy", ai: true, szkic: true,
    tytul: "S&P 500 nad 7 400, celem 7 516", tytul_en: "S&P 500 above 7,400, eyeing 7,516",
    lead: "S&P 500 zamknął środę na 7 401 (CNBC), po trzech sesjach odbicia od listopadowego dołka. Dopóki indeks jest nad poniedziałkowym minimum 7 305, bazą jest ruch do 7 516.",
    lead_en: "The S&P 500 closed Wednesday at 7,401 (CNBC), after three sessions of rebound from the November low. While the index stays above Monday's low of 7,305, a move to 7,516 is the base case.",
    poziomy: { cena: 7401.26, opory: [7515.6, 7621.78], wsparcia: [7304.94, 7211.46] },
    wynik: { status: "nietrafiona", data: "2026-12-04", komentarz: "4 gru S&P 500 zamknął się na 7 297,07, poniżej poziomu unieważnienia S1 7 304,94; najwyższe maksimum od publikacji, 7 421,78 z 3 gru, nie dotknęło celu R1 7 515,60. Źródło ceny: świece dzienne CNBC.", komentarz_en: "On 4 Dec the S&P 500 closed at 7,297.07, below the S1 invalidation level of 7,304.94; the highest high since publication, 7,421.78 on 3 Dec, did not touch the R1 target of 7,515.60. Price source: CNBC daily candles." },
    scenariusze: [
      { typ: "wzrostowy", tekst: "Bazowo wzrost do 7 515,60 (maksimum z 16 listopada), a wyżej do 7 621,78 (maksimum z 13 listopada).", tekst_en: "Base case: a rise to 7,515.60 (the 16 November high), and higher to 7,621.78 (the 13 November high)." },
      { typ: "spadkowy", tekst: "Zamknięcie dnia poniżej 7 304,94 (minimum z 30 listopada) unieważnia scenariusz; dalej wsparciem jest 7 211,46.", tekst_en: "A daily close below 7,304.94 (the 30 November low) invalidates the setup; further support is 7,211.46." }
    ],
    tresc: [
      "S&P 500 dotarł 1 grudnia do 7 417,36, powyżej celu 7 415,64, więc poprzednia analiza wzrostowa została rozliczona jako trafiona.",
      "Indeks utrzymuje się nad 7 400 mimo przeceny producentów chipów po wystąpieniu szefa Nvidii w Kongresie. Ryzykiem są wyceniana na grudzień podwyżka stóp Fed, dolar na 21-miesięcznym szczycie i piątkowy raport z rynku pracy.",
      "Cele 7 515,60 i 7 621,78 to maksima z 16 i 13 listopada (CNBC). Pomijamy bliższe środowe maksimum 7 427,36 i 20-sesyjną średnią około 7 375, bo leżą zbyt blisko ceny. Unieważnienie to poniedziałkowe minimum 7 304,94."
    ],
    tresc_en: [
      "The S&P 500 reached 7,417.36 on 1 December, above the 7,415.64 target, so the previous bullish analysis was settled as a hit.",
      "The index holds above 7,400 despite the chipmaker sell-off after Nvidia's CEO testified to Congress. The risks are the Fed hike priced for December, the dollar at a 21-month high and Friday's jobs report.",
      "The 7,515.60 and 7,621.78 targets are the 16 and 13 November highs (CNBC). We skip the nearer Wednesday high of 7,427.36 and the 20-session average around 7,375 because they sit too close to the price. The invalidation is Monday's low of 7,304.94."
    ],
    zrodla: [
      { nazwa: "Trading Economics: US Futures Mixed as Traders Reassess AI Prospects (3 gru 2026)", url: "https://tradingeconomics.com/united-states/stock-market" },
      { nazwa: "CNBC: świece dzienne S&P 500 (maksima, minima i średnie z danych wykresów na stronie)", url: "https://www.cnbc.com/quotes/.SPX" }
    ]
  },
  {
    id: "2026-12-03-bitcoin", instrument: "btcusd", data: "2026-12-03", interwal: "D1",
    kierunek: "spadkowy", ai: true, szkic: true,
    tytul: "Bitcoin pod 57 000, celem minimum z 21 listopada", tytul_en: "Bitcoin below 57,000, eyeing the 21 November low",
    lead: "Bitcoin spadł w czwartek rano do 56 998 USD (Coinbase), najniżej od 21 listopada, przy dolarze na 21-miesięcznym szczycie. Dopóki kurs nie zamknie się nad 60 672, bazą jest test minimum 55 111.",
    lead_en: "Bitcoin fell to $56,998 on Thursday morning (Coinbase), its lowest since 21 November, with the dollar at a 21-month high. Unless the price closes above 60,672, a test of the 55,111 low is the base case.",
    poziomy: { cena: 57077.9, opory: [60672, 61435.1], wsparcia: [55111] },
    wynik: { status: "trafiona", data: "2026-12-03", komentarz: "3 gru bitcoin spadł do 50 730,10 USD, poniżej celu S1 55 111; od publikacji żadne zamknięcie nie przekroczyło R1 60 672. Źródło ceny: świece dzienne Coinbase.", komentarz_en: "On 3 Dec bitcoin fell to $50,730.10, below the S1 target of 55,111; since publication no close exceeded R1 60,672. Price source: Coinbase daily candles." },
    scenariusze: [
      { typ: "spadkowy", tekst: "Bazowo spadek do 55 111 (minimum z 21 listopada, najniżej w danych od grudnia 2025).", tekst_en: "Base case: a fall to 55,111 (the 21 November low, the lowest in the data since December 2025)." },
      { typ: "wzrostowy", tekst: "Zamknięcie dnia powyżej 60 672 (maksimum z 2 grudnia) unieważnia scenariusz; dalej oporem jest 61 435,10.", tekst_en: "A daily close above 60,672 (the 2 December high) invalidates the setup; further resistance is 61,435.10." }
    ],
    tresc: [
      "Bitcoin spadł 3 grudnia do 56 997,80 USD, poniżej celu 57 208,20, więc poprzednia analiza spadkowa została rozliczona jako trafiona.",
      "Presję tworzą dolar na najwyższym poziomie od marca 2025 i rosnące szanse na grudniową podwyżkę stóp Fed. Kurs jest wyraźnie poniżej 20-sesyjnej średniej około 61 000.",
      "Cel 55 111 to minimum z 21 listopada (Coinbase). Unieważnienie to środowe maksimum 60 672, a wyżej oporem jest wtorkowe maksimum 61 435,10."
    ],
    tresc_en: [
      "Bitcoin fell to $56,997.80 on 3 December, below the 57,208.20 target, so the previous bearish analysis was settled as a hit.",
      "The pressure comes from the dollar at its highest since March 2025 and rising odds of a December Fed hike. The price is well below the 20-session average around 61,000.",
      "The 55,111 target is the 21 November low (Coinbase). The invalidation is Wednesday's high of 60,672, and above that Tuesday's high of 61,435.10 is resistance."
    ],
    zrodla: [
      { nazwa: "Trading Economics: Dollar Index Climbs to 21-Month Highs (3 gru 2026)", url: "https://tradingeconomics.com/united-states/currency" },
      { nazwa: "Coinbase: świece dzienne BTC/USD (maksima, minima i średnie z danych wykresów na stronie)", url: "https://www.coinbase.com/price/bitcoin" }
    ]
  },
  {
    id: "2026-12-02-ropa", instrument: "wti", data: "2026-12-02", interwal: "D1",
    kierunek: "wzrostowy", ai: true, szkic: true,
    tytul: "Ropa WTI odbija na napięciach w Zatoce, celem 89,15", tytul_en: "WTI crude rebounds on Gulf tensions, eyeing 89.15",
    lead: "Ropa WTI zyskała we wtorek 4,9% do 86,41 USD (CNBC) po atakach na tankowce w cieśninie Ormuz, a w środę rano trzyma się powyżej 86. Dopóki cena jest nad poniedziałkowym minimum 82,28, bazą jest ruch do 89,15.",
    lead_en: "WTI crude gained 4.9% on Tuesday to $86.41 (CNBC) after attacks on tankers in the Strait of Hormuz, and holds above 86 on Wednesday morning. While the price stays above Monday's low of 82.28, a move to 89.15 is the base case.",
    poziomy: { cena: 86.41, opory: [89.15, 91.42], wsparcia: [82.28, 79.07] },
    wynik: { status: "nietrafiona", data: "2026-12-07", komentarz: "7 gru ropa WTI zamknęła się na 81,59 USD, poniżej poziomu unieważnienia S1 82,28; najwyższe maksimum od publikacji, 88,09 z 2 gru, nie dotknęło celu R1 89,15. Źródło ceny: świece dzienne CNBC.", komentarz_en: "On 7 Dec WTI crude closed at $81.59, below the S1 invalidation level of 82.28; the highest high since publication, 88.09 on 2 Dec, did not touch the R1 target of 89.15. Price source: CNBC daily candles." },
    scenariusze: [
      { typ: "wzrostowy", tekst: "Bazowo wzrost do 89,15 (maksimum z 12 listopada), a wyżej do 91,42 (maksimum z 9 listopada).", tekst_en: "Base case: a rise to 89.15 (the 12 November high), and higher to 91.42 (the 9 November high)." },
      { typ: "spadkowy", tekst: "Zamknięcie dnia poniżej 82,28 (minimum z 30 listopada) unieważnia scenariusz; dalej wsparciem jest 79,07.", tekst_en: "A daily close below 82.28 (the 30 November low) invalidates the setup; further support is 79.07." }
    ],
    tresc: [
      "Ropa WTI zamknęła się we wtorek na 86,41, powyżej poziomu unieważnienia 83,95, więc poprzednia analiza spadkowa została rozliczona jako nietrafiona.",
      "Wzrost napędzają ataki na tankowce w cieśninie Ormuz i przechwycenia rakiet w Jemenie. Przeciw przemawia prognozowana nadwyżka podaży i decyzja OPEC+ o odłożeniu zmian w wydobyciu do czerwca 2027; w listopadzie ropa straciła blisko 20%.",
      "Cele 89,15 i 91,42 to maksima z 12 i 9 listopada (CNBC). Pomijamy bliższe wtorkowe maksimum 87,09 i 20-sesyjną średnią około 86,1, bo leżą zbyt blisko ceny. Unieważnienie to poniedziałkowe minimum 82,28."
    ],
    tresc_en: [
      "WTI crude closed Tuesday at 86.41, above the 83.95 invalidation level, so the previous bearish analysis was settled as a miss.",
      "The rise is driven by attacks on tankers in the Strait of Hormuz and missile interceptions over Yemen. Against it are the projected supply surplus and the OPEC+ decision to postpone output changes until June 2027; crude lost nearly 20% in November.",
      "The 89.15 and 91.42 targets are the 12 and 9 November highs (CNBC). We skip the nearer Tuesday high of 87.09 and the 20-session average around 86.1 because they sit too close to the price. The invalidation is Monday's low of 82.28."
    ],
    zrodla: [
      { nazwa: "Trading Economics: Oil Extends Rebound, ropa trzyma się nad 86 USD (1–2 gru 2026)", url: "https://tradingeconomics.com/commodity/crude-oil" },
      { nazwa: "CNBC: świece dzienne ropy WTI (maksima, minima i średnie z danych wykresów na stronie)", url: "https://www.cnbc.com/quotes/@CL.1" }
    ]
  },
  {
    id: "2026-12-02-usdjpy", instrument: "usdjpy", data: "2026-12-02", interwal: "D1",
    kierunek: "wzrostowy", ai: true, szkic: true,
    tytul: "USD/JPY wybija się nad 160, celem 162,83", tytul_en: "USD/JPY breaks above 160, eyeing 162.83",
    lead: "USD/JPY zamknął się we wtorek na 160,81 (CNBC), pierwszy raz od lipca powyżej 160, przy dolarze na najwyższym poziomie od marca 2025. Dopóki kurs jest nad minimum z 20 listopada 158,40, bazą jest ruch do 162,83.",
    lead_en: "USD/JPY closed Tuesday at 160.81 (CNBC), above 160 for the first time since July, with the dollar at its highest since March 2025. While the rate stays above the 20 November low of 158.40, a move to 162.83 is the base case.",
    poziomy: { cena: 160.81, opory: [162.83, 163.98], wsparcia: [158.4, 157.21] },
    wynik: { status: "bez rozstrzygnięcia", data: "2026-12-15", komentarz: "Przez 10 sesji (2–15 gru) kurs nie dotknął celu R1 162,83 (najwyżej 162,13 15 gru) ani nie zamknął się poniżej S1 158,40 (najniżej 160,35 7 gru). Horyzont minął bez rozstrzygnięcia. Źródło ceny: świece dzienne CNBC.", komentarz_en: "Over 10 sessions (2–15 Dec) the rate neither touched the R1 target of 162.83 (the highest was 162.13 on 15 Dec) nor closed below S1 158.40 (the lowest close was 160.35 on 7 Dec). The horizon passed without a resolution. Price source: CNBC daily candles." },
    scenariusze: [
      { typ: "wzrostowy", tekst: "Bazowo wzrost do 162,83 (maksimum z 1 lipca), a wyżej do 163,98 (maksimum z 23 lipca).", tekst_en: "Base case: a rise to 162.83 (the 1 July high), and higher to 163.98 (the 23 July high)." },
      { typ: "spadkowy", tekst: "Zamknięcie dnia poniżej 158,40 (minimum z 20 listopada) unieważnia scenariusz; dalej wsparciem jest 157,21.", tekst_en: "A daily close below 158.40 (the 20 November low) invalidates the setup; further support is 157.21." }
    ],
    tresc: [
      "USD/JPY zamknął się we wtorek na 160,81, powyżej górnej granicy zakresu 160, więc poprzednia analiza neutralna została rozliczona jako nietrafiona.",
      "Dolar zyskuje po mocnych danych ISM i JOLTS, a rynek wycenia około 88% szans na grudniową podwyżkę stóp Fed o 25 pb. Ryzykiem dla scenariusza jest możliwa reakcja władz Japonii na słabość jena oraz piątkowy raport z rynku pracy.",
      "Cele 162,83 i 163,98 to maksima z 1 i 23 lipca (CNBC). Pomijamy bliższe wtorkowe maksimum 160,89 i poniedziałkowe minimum 159,36, bo leżą zbyt blisko ceny. Unieważnienie to minimum z 20 listopada 158,40."
    ],
    tresc_en: [
      "USD/JPY closed Tuesday at 160.81, above the 160 upper bound of its range, so the previous neutral analysis was settled as a miss.",
      "The dollar gains after strong ISM and JOLTS data, and markets price about an 88% chance of a 25bp Fed hike in December. Risks to the setup are a possible response from Japanese authorities to yen weakness and Friday's jobs report.",
      "The 162.83 and 163.98 targets are the 1 and 23 July highs (CNBC). We skip the nearer Tuesday high of 160.89 and Monday's low of 159.36 because they sit too close to the price. The invalidation is the 20 November low of 158.40."
    ],
    zrodla: [
      { nazwa: "Trading Economics: dolar zmierza w stronę 105 (2 gru 2026)", url: "https://tradingeconomics.com/united-states/currency" },
      { nazwa: "CNBC: świece dzienne USD/JPY (maksima, minima i średnie z danych wykresów na stronie)", url: "https://www.cnbc.com/quotes/JPY=" }
    ]
  },
  {
    id: "2026-12-02-usdpln", instrument: "usdpln", data: "2026-12-02", interwal: "D1",
    kierunek: "spadkowy", ai: true, szkic: true,
    tytul: "USD/PLN pod szczytem 4,1127, celem 4,0114", tytul_en: "USD/PLN below the 4.1127 peak, eyeing 4.0114",
    lead: "USD/PLN zamknął się we wtorek na 4,0877 (CNBC), po wycofaniu z poniedziałkowego szczytu 4,1127. Dopóki kurs nie zamknie się nad tym szczytem, bazą jest powrót do 20-sesyjnej średniej około 4,0114.",
    lead_en: "USD/PLN closed Tuesday at 4.0877 (CNBC), after pulling back from Monday's 4.1127 peak. Unless the rate closes above that peak, a return to the 20-session average around 4.0114 is the base case.",
    poziomy: { cena: 4.0877, opory: [4.1127], wsparcia: [4.0114, 3.9957] },
    wynik: { status: "nietrafiona", data: "2026-12-10", komentarz: "10 gru USD/PLN zamknął się na 4,1580, powyżej poziomu unieważnienia R1 4,1127; najniższe minimum od publikacji, 4,0641 z 2 gru, nie dotknęło celu S1 4,0114. Źródło ceny: świece dzienne CNBC.", komentarz_en: "On 10 Dec USD/PLN closed at 4.1580, above the R1 invalidation level of 4.1127; the lowest low since publication, 4.0641 on 2 Dec, did not touch the S1 target of 4.0114. Price source: CNBC daily candles." },
    scenariusze: [
      { typ: "spadkowy", tekst: "Bazowo spadek do 4,0114 (20-sesyjna średnia), a niżej do 3,9957 (minimum z 18 listopada).", tekst_en: "Base case: a fall to 4.0114 (the 20-session average), and lower to 3.9957 (the 18 November low)." },
      { typ: "wzrostowy", tekst: "Zamknięcie dnia powyżej 4,1127 (maksimum z 30 listopada, najwyższe w danych od maja) unieważnia scenariusz.", tekst_en: "A daily close above 4.1127 (the 30 November high, the highest in the data since May) invalidates the setup." }
    ],
    tresc: [
      "USD/PLN zamknął się w poniedziałek na 4,0975, powyżej poziomu unieważnienia 4,0864, więc poprzednia analiza spadkowa została rozliczona jako nietrafiona.",
      "Złoty słabnie razem z euro przy dolarze na najwyższym poziomie od marca 2025, ale we wtorek kurs cofnął się z poniedziałkowego szczytu. Inflacja w strefie euro spadła w listopadzie do 3,7% (oczekiwano 3,9%). Ryzykiem jest dalsze umocnienie dolara przed piątkowym raportem z rynku pracy.",
      "Cel 4,0114 to 20-sesyjna średnia, a 3,9957 to minimum z 18 listopada (CNBC). Unieważnienie to poniedziałkowe maksimum 4,1127, tylko około 0,6% nad ceną, bo w danych nie ma wyższego poziomu."
    ],
    tresc_en: [
      "USD/PLN closed Monday at 4.0975, above the 4.0864 invalidation level, so the previous bearish analysis was settled as a miss.",
      "The zloty weakens along with the euro as the dollar sits at its highest since March 2025, but on Tuesday the rate pulled back from Monday's peak. Euro area inflation fell to 3.7% in November (3.9% expected). The risk is further dollar strength ahead of Friday's jobs report.",
      "The 4.0114 target is the 20-session average, and 3.9957 is the 18 November low (CNBC). The invalidation is Monday's high of 4.1127, only about 0.6% above the price, because the data has no higher level."
    ],
    zrodla: [
      { nazwa: "Trading Economics: inflacja w strefie euro (listopad 2026), dolar (2 gru 2026)", url: "https://tradingeconomics.com/euro-area/inflation-cpi" },
      { nazwa: "CNBC: świece dzienne USD/PLN (maksima, minima i średnie z danych wykresów na stronie)", url: "https://www.cnbc.com/quotes/PLN=" }
    ]
  },
  {
    id: "2026-12-01-nasdaq", instrument: "nasdaq", data: "2026-12-01", interwal: "D1",
    kierunek: "wzrostowy", ai: true, szkic: true,
    tytul: "Nasdaq 100 odbija na fali AI, celem 27 749", tytul_en: "Nasdaq 100 rebounds on AI, eyeing 27,749",
    lead: "Nasdaq 100 wzrósł w poniedziałek o 1,3% do 27 065 (CNBC), a we wtorek kontrakty zyskują ponad 1%. Dopóki indeks jest nad piątkowym minimum 26 167, bazą jest wzrost do 27 749.",
    lead_en: "The Nasdaq 100 rose 1.3% on Monday to 27,065 (CNBC), and futures gain more than 1% on Tuesday. While the index stays above Friday's low of 26,167, a rise to 27,749 is the base case.",
    poziomy: { cena: 27065.4, opory: [27749.3, 28295.8], wsparcia: [26166.9, 25935.5] },
    wynik: { status: "nietrafiona", data: "2026-12-10", komentarz: "10 gru Nasdaq 100 zamknął się na 25 980,1, poniżej poziomu unieważnienia S1 26 166,9; najwyższe maksimum od publikacji, 27 747,1 z 3 gru, nie dotknęło celu R1 27 749,3. Źródło ceny: świece dzienne CNBC.", komentarz_en: "On 10 Dec the Nasdaq 100 closed at 25,980.1, below the S1 invalidation level of 26,166.9; the highest high since publication, 27,747.1 on 3 Dec, missed the R1 target of 27,749.3. Price source: CNBC daily candles." },
    scenariusze: [
      { typ: "wzrostowy", tekst: "Bazowo wzrost do 27 749,30 (maksimum z 19 listopada), a wyżej do 28 295,80 (maksimum z 13 listopada).", tekst_en: "Base case: a rise to 27,749.30 (the 19 November high), and higher to 28,295.80 (the 13 November high)." },
      { typ: "spadkowy", tekst: "Zamknięcie dnia poniżej 26 166,90 (minimum z 27 listopada) unieważnia scenariusz; dalej wsparciem jest 25 935,50.", tekst_en: "A daily close below 26,166.90 (the 27 November low) invalidates the setup; further support is 25,935.50." }
    ],
    tresc: [
      "Nasdaq 100 zamknął się w poniedziałek na 27 065,40, powyżej poziomu unieważnienia 27 019, więc poprzednia analiza spadkowa została rozliczona jako nietrafiona.",
      "Odbicie prowadzą spółki infrastruktury AI i producenci chipów; to trzecia z rzędu wzrostowa sesja kontraktów przed wystąpieniem szefa Nvidii w Kongresie. Ryzykiem jest silny dolar i wyceniana na grudzień podwyżka stóp Fed, a w piątek raport z rynku pracy.",
      "Cele 27 749,30 i 28 295,80 to maksima z 19 i 13 listopada (CNBC). Pomijamy bliższą 20-sesyjną średnią około 27 207, bo leży zbyt blisko ceny. Unieważnienie to piątkowe minimum 26 166,90."
    ],
    tresc_en: [
      "The Nasdaq 100 closed Monday at 27,065.40, above the 27,019 invalidation level, so the previous bearish analysis was settled as a miss.",
      "The rebound is led by AI infrastructure and chip stocks; futures are up for a third straight session ahead of Nvidia's CEO testifying to Congress. The risks are the strong dollar, the Fed hike priced for December and Friday's jobs report.",
      "The 27,749.30 and 28,295.80 targets are the 19 and 13 November highs (CNBC). We skip the nearer 20-session average around 27,207 because it sits too close to the price. The invalidation is Friday's low of 26,166.90."
    ],
    zrodla: [
      { nazwa: "Trading Economics: US Stocks Extend Rebound, US Futures Rebound Further (30 lis – 1 gru 2026)", url: "https://tradingeconomics.com/united-states/stock-market" },
      { nazwa: "CNBC: świece dzienne Nasdaq 100 (maksima, minima i średnie z danych wykresów na stronie)", url: "https://www.cnbc.com/quotes/.NDX" }
    ]
  },
  {
    id: "2026-11-27-dax", instrument: "dax", data: "2026-11-27", interwal: "D1",
    kierunek: "wzrostowy", ai: true, szkic: true,
    tytul: "DAX odbija od minimum, celem 25 946", tytul_en: "DAX rebounds from its low, eyeing 25,946",
    lead: "DAX zyskał w czwartek 2,1% i zamknął się na 25 216 (CNBC), a w piątek rano Azja mocno rośnie. Dopóki indeks jest nad środowym minimum 24 698, bazą jest powrót do 25 946.",
    lead_en: "The DAX gained 2.1% on Thursday and closed at 25,216 (CNBC), and Asia rallies strongly on Friday morning. While the index stays above Wednesday's low of 24,698, a return to 25,946 is the base case.",
    poziomy: { cena: 25216, opory: [25945.5, 26139.2], wsparcia: [24698.2, 24421.8] },
    wynik: { status: "trafiona", data: "2026-12-04", komentarz: "4 gru DAX dotarł do 25 996,20, powyżej celu R1 25 945,50; od publikacji żadne zamknięcie nie spadło poniżej S1 24 698,20 (najniższe 25 373,70 z 30 lis). Źródło ceny: świece dzienne CNBC.", komentarz_en: "On 4 Dec the DAX reached 25,996.20, above the R1 target of 25,945.50; since publication no close fell below S1 24,698.20 (the lowest was 25,373.70 on 30 Nov). Price source: CNBC daily candles." },
    scenariusze: [
      { typ: "wzrostowy", tekst: "Bazowo wzrost do 25 945,50 (maksimum z 19 listopada), a wyżej do 26 139,20 (maksimum z 18 listopada).", tekst_en: "Base case: a rise to 25,945.50 (the 19 November high), and higher to 26,139.20 (the 18 November high)." },
      { typ: "spadkowy", tekst: "Zamknięcie dnia poniżej 24 698,20 (minimum z 25 listopada) unieważnia scenariusz; dalej wsparciem jest 24 421,80.", tekst_en: "A daily close below 24,698.20 (the 25 November low) invalidates the setup; further support is 24,421.80." }
    ],
    tresc: [
      "DAX zamknął się w czwartek na 25 215,50, powyżej poziomu unieważnienia 25 151,40, więc poprzednia analiza spadkowa została rozliczona jako nietrafiona.",
      "Odbicie prowadziły Volkswagen, Siemens Energy, Bayer i Infineon, a rynek liczy na ograniczenie ceł USA na UE do 15%. W piątek rano Nikkei zyskuje około 2%, Hang Seng 2%, a kontrakty na Nasdaq 100 2,4%.",
      "Cele 25 945,50 i 26 139,20 to maksima z 19 i 18 listopada (CNBC). Pomijamy bliższe maksimum 25 330,30 z 24 listopada, bo leży zbyt blisko ceny. Unieważnienie to środowe minimum 24 698,20."
    ],
    tresc_en: [
      "The DAX closed Thursday at 25,215.50, above the 25,151.40 invalidation level, so the previous bearish analysis was settled as a miss.",
      "The rebound was led by Volkswagen, Siemens Energy, Bayer and Infineon, and markets hope US tariffs on the EU will be capped at 15%. On Friday morning the Nikkei gains about 2%, the Hang Seng 2% and Nasdaq 100 futures 2.4%.",
      "The 25,945.50 and 26,139.20 targets are the 19 and 18 November highs (CNBC). We skip the nearer 25,330.30 high of 24 November because it sits too close to the price. The invalidation is Wednesday's low of 24,698.20."
    ],
    zrodla: [
      { nazwa: "Trading Economics: DAX odbija, kontrakty i Azja (26–27 lis 2026)", url: "https://tradingeconomics.com/germany/stock-market" },
      { nazwa: "CNBC: świece dzienne DAX (maksima, minima i średnie z danych wykresów na stronie)", url: "https://www.cnbc.com/quotes/.GDAXI" }
    ]
  },
  {
    id: "2026-11-26-dax", instrument: "dax", data: "2026-11-26", interwal: "D1",
    kierunek: "spadkowy", ai: true, szkic: true,
    tytul: "DAX na pięciomiesięcznym minimum, celem 24 422", tytul_en: "DAX at a five-month low, eyeing 24,422",
    lead: "DAX zamknął środę na 24 702 (−1,2%, CNBC), najniżej od lipca, po zapowiedzi nowych ceł USA na UE i wyprzedaży spółek AI. Dopóki indeks jest pod 25 151, bazą jest spadek do czerwcowego minimum 24 422.",
    lead_en: "The DAX closed Wednesday at 24,702 (−1.2%, CNBC), the lowest since July, after the US announced new tariffs on the EU and AI stocks sold off. While the index stays below 25,151, a fall to the June low of 24,422 is the base case.",
    poziomy: { cena: 24702, opory: [25151.4, 25330.3], wsparcia: [24421.8, 24043.5] },
    wynik: { status: "nietrafiona", data: "2026-11-27", komentarz: "26 lis DAX zamknął się na 25 215,50, powyżej poziomu unieważnienia R1 25 151,40; minimum dnia 25 114,20 nie dotknęło celu S1 24 421,80. Źródło ceny: świece dzienne CNBC.", komentarz_en: "On 26 Nov the DAX closed at 25,215.50, above the R1 invalidation level of 25,151.40; the day's low of 25,114.20 did not touch the S1 target of 24,421.80. Price source: CNBC daily candles." },
    scenariusze: [
      { typ: "spadkowy", tekst: "Bazowo spadek do 24 421,80 (minimum z 12 czerwca), a niżej do 24 043,50 (minimum z 10 czerwca).", tekst_en: "Base case: a fall to 24,421.80 (the 12 June low), and lower to 24,043.50 (the 10 June low)." },
      { typ: "wzrostowy", tekst: "Zamknięcie dnia powyżej 25 151,40 (maksimum z 25 listopada) unieważnia scenariusz; dalej oporem jest 25 330,30.", tekst_en: "A daily close above 25,151.40 (the 25 November high) invalidates the setup; further resistance is 25,330.30." }
    ],
    tresc: [
      "DAX zamknął się w środę na 24 702,10, poniżej poziomu unieważnienia 24 873,30, więc poprzednia analiza wzrostowa została rozliczona jako nietrafiona.",
      "USA zaproponowały cła na kilkunastu partnerów, w tym 15–20% na UE; Infineon stracił w środę 6,5%. Indeks jest wyraźnie pod 20- i 50-sesyjną średnią (25 940 i 25 585). W czwartek giełdy w USA są zamknięte, więc handel może być słabszy.",
      "Cele 24 421,80 i 24 043,50 to czerwcowe minima (CNBC). Pomijamy bliższe minima z lipca i końca czerwca (24 651–24 548), bo leżą zbyt blisko ceny. Unieważnienie to środowe maksimum 25 151,40."
    ],
    tresc_en: [
      "The DAX closed Wednesday at 24,702.10, below the 24,873.30 invalidation level, so the previous bullish analysis was settled as a miss.",
      "The US proposed tariffs on more than a dozen partners, including 15–20% on the EU; Infineon lost 6.5% on Wednesday. The index sits well below its 20- and 50-day averages (25,940 and 25,585). US markets are closed on Thursday, so trading may be thinner.",
      "The 24,421.80 and 24,043.50 targets are June lows (CNBC). We skip the nearer July and late-June lows (24,651–24,548) because they sit too close to the price. The invalidation is Wednesday's high of 25,151.40."
    ],
    zrodla: [
      { nazwa: "Trading Economics: DAX zamyka się 1,2% niżej, cła USA (25 lis 2026)", url: "https://tradingeconomics.com/germany/stock-market" },
      { nazwa: "CNBC: świece dzienne DAX (maksima, minima i średnie z danych wykresów na stronie)", url: "https://www.cnbc.com/quotes/.GDAXI" }
    ]
  },
  {
    id: "2026-11-26-bitcoin", instrument: "btcusd", data: "2026-11-26", interwal: "D1",
    kierunek: "spadkowy", ai: true, szkic: true,
    tytul: "Bitcoin odbija od 57 200, ale trend pozostaje spadkowy", tytul_en: "Bitcoin bounces from 57,200, but the trend stays lower",
    lead: "Bitcoin spadł w środę do 57 208 USD (Coinbase), a rano jest z powrotem przy 60 450 (Gemini), wciąż ponad 8% pod 20-dniową średnią 65 965. Dopóki kurs jest pod 62 562, bazą jest powrót do 57 208.",
    lead_en: "Bitcoin fell to $57,208 on Wednesday (Coinbase) and is back near 60,450 this morning (Gemini), still more than 8% below its 20-day average of 65,965. While the price stays below 62,562, a return to 57,208 is the base case.",
    poziomy: { cena: 60450, opory: [62562.2, 64534], wsparcia: [57208.2, 55106] },
    wynik: { status: "trafiona", data: "2026-12-03", komentarz: "3 gru bitcoin spadł do 56 997,80 USD, poniżej celu S1 57 208,20; od publikacji żadne zamknięcie nie przekroczyło R1 62 562,20 (najwyższe 60 495,60 z 26 lis). Źródło ceny: świece dzienne Coinbase.", komentarz_en: "On 3 Dec bitcoin fell to $56,997.80, below the S1 target of 57,208.20; since publication no close exceeded R1 62,562.20 (the highest was 60,495.60 on 26 Nov). Price source: Coinbase daily candles." },
    scenariusze: [
      { typ: "spadkowy", tekst: "Bazowo spadek do 57 208,20 (minimum z 25 listopada), a niżej do 55 106 (minimum z 21 listopada).", tekst_en: "Base case: a fall to 57,208.20 (the 25 November low), and lower to 55,106 (the 21 November low)." },
      { typ: "wzrostowy", tekst: "Zamknięcie dnia powyżej 62 562,20 (maksimum z 20 listopada) unieważnia scenariusz; dalej oporem jest 64 534.", tekst_en: "A daily close above 62,562.20 (the 20 November high) invalidates the setup; further resistance is 64,534." }
    ],
    tresc: [
      "Bitcoin spadł w środę do 57 208,20 USD, poniżej celu 57 655,20, więc poprzednia analiza spadkowa została rozliczona jako trafiona.",
      "Kryptowaluty podążają za spółkami AI: wyprzedaż technologii i obawy o grudniową podwyżkę Fed (inflacja bazowa PCE 3,3%) ciążą na ryzykownych aktywach. Kurs jest ponad 30% pod październikowym maksimum.",
      "Cele 57 208,20 i 55 106 to minima z 25 i 21 listopada (Coinbase). Pomijamy bliższe minimum 58 636,20 z 22 listopada, bo leży blisko ceny. Unieważnienie to maksimum z 20 listopada 62 562,20."
    ],
    tresc_en: [
      "Bitcoin fell to $57,208.20 on Wednesday, below the $57,655.20 target, so the previous bearish analysis was settled as a hit.",
      "Crypto follows AI stocks: the tech sell-off and worries about a December Fed hike (core PCE 3.3%) weigh on risk assets. The price is more than 30% below October's high.",
      "The 57,208.20 and 55,106 targets are the 25 and 21 November lows (Coinbase). We skip the nearer 58,636.20 low of 22 November because it sits close to the price. The invalidation is the 20 November high of 62,562.20."
    ],
    zrodla: [
      { nazwa: "Gemini: notowanie BTC/USD (26 lis 2026)", url: "https://www.gemini.com/prices/bitcoin" },
      { nazwa: "Coinbase: świece dzienne BTC/USD (maksima, minima i średnie z danych wykresów na stronie)", url: "https://www.coinbase.com/price/bitcoin" }
    ]
  },
  {
    id: "2026-11-25-nasdaq", instrument: "nasdaq", data: "2026-11-25", interwal: "D1",
    kierunek: "spadkowy", ai: true, szkic: true,
    tytul: "Nasdaq 100 oddaje rajd Nvidii, celem 24 911", tytul_en: "Nasdaq 100 gives back the Nvidia rally, eyeing 24,911",
    lead: "Nasdaq 100 stracił we wtorek około 2% i zamknął się na 26 214 (CNBC), oddając dużą część poniedziałkowego wzrostu o 6,9%. Dopóki indeks jest pod 27 019, bazą jest powrót do listopadowego minimum 24 911.",
    lead_en: "The Nasdaq 100 lost about 2% on Tuesday and closed at 26,214 (CNBC), giving back much of Monday's 6.9% gain. While the index stays below 27,019, a return to the November low of 24,911 is the base case.",
    poziomy: { cena: 26135, opory: [27018.9, 27749.3], wsparcia: [24910.5] },
    wynik: { status: "nietrafiona", data: "2026-11-30", komentarz: "30 lis Nasdaq 100 zamknął się na 27 065,40, powyżej poziomu unieważnienia R1 27 018,90; najniższe minimum od publikacji, 24 970,70 z 25 lis, nie dotknęło celu S1 24 910,50. Źródło ceny: świece dzienne CNBC.", komentarz_en: "On 30 Nov the Nasdaq 100 closed at 27,065.40, above the R1 invalidation level of 27,018.90; the lowest low since publication, 24,970.70 on 25 Nov, did not touch the S1 target of 24,910.50. Price source: CNBC daily candles." },
    scenariusze: [
      { typ: "spadkowy", tekst: "Bazowo spadek do 24 910,50 (minimum z 20 listopada).", tekst_en: "Base case: a fall to 24,910.50 (the 20 November low)." },
      { typ: "wzrostowy", tekst: "Zamknięcie dnia powyżej 27 018,90 (maksimum z 23 listopada) unieważnia scenariusz; dalej oporem jest 27 749,30.", tekst_en: "A daily close above 27,018.90 (the 23 November high) invalidates the setup; further resistance is 27,749.30." }
    ],
    tresc: [
      "Nasdaq 100 zamknął się we wtorek na 26 214,20, poniżej poziomu unieważnienia 26 386,40, więc poprzednia analiza wzrostowa została rozliczona jako nietrafiona.",
      "Nvidia spadła o około 6% na obawach o ład korporacyjny po przywróceniu Jensena Huanga, Micron o 11%, AMD o 8,9%. W nocy Nikkei stracił 2,8%, a Tajwan 4,8%; kontrakty na Nasdaq 100 tracą rano około 0,3%. O 14:30 dane o PCE i PKB, w czwartek giełdy w USA są zamknięte.",
      "Cel 24 910,50 to minimum z 20 listopada, a opory 27 018,90 i 27 749,30 to maksima z 23 i 19 listopada (CNBC). Pomijamy bliższe wtorkowe minimum 25 935,50, bo leży zbyt blisko ceny. Cena to wtorkowe zamknięcie skorygowane o poranny ruch kontraktów."
    ],
    tresc_en: [
      "The Nasdaq 100 closed Tuesday at 26,214.20, below the 26,386.40 invalidation level, so the previous bullish analysis was settled as a miss.",
      "Nvidia fell about 6% on governance concerns after Jensen Huang's reinstatement, Micron 11% and AMD 8.9%. Overnight the Nikkei lost 2.8% and Taiwan 4.8%; Nasdaq 100 futures are down about 0.3% this morning. PCE and GDP data are due at 14:30, and US markets are closed on Thursday.",
      "The 24,910.50 target is the 20 November low, and the 27,018.90 and 27,749.30 resistance levels are the 23 and 19 November highs (CNBC). We skip Tuesday's nearer low of 25,935.50 because it sits too close to the price. The price is Tuesday's close adjusted for the morning futures move."
    ],
    zrodla: [
      { nazwa: "Trading Economics: kontrakty w USA lekko w dół, Azja (25 lis 2026)", url: "https://tradingeconomics.com/united-states/stock-market" },
      { nazwa: "CNBC: świece dzienne Nasdaq 100 (maksima, minima i średnie z danych wykresów na stronie)", url: "https://www.cnbc.com/quotes/.NDX" }
    ]
  },
  {
    id: "2026-11-24-sp500", instrument: "sp500", data: "2026-11-24", interwal: "D1",
    kierunek: "wzrostowy", ai: true, szkic: true,
    tytul: "S&P 500 po skoku o 4,7% celuje w 7 416", tytul_en: "After a 4.7% jump the S&P 500 targets 7,416",
    lead: "S&P 500 zamknął poniedziałek na 7 237 (+4,7%, CNBC), a we wtorek rano kontrakty stoją w miejscu. Dopóki indeks jest nad poniedziałkowym minimum 7 153, bazą jest dalsze odbicie do 7 416.",
    lead_en: "The S&P 500 closed Monday at 7,237 (+4.7%, CNBC), and futures are flat on Tuesday morning. While the index stays above Monday's low of 7,153, a further rebound to 7,416 is the base case.",
    poziomy: { cena: 7250, opory: [7415.64, 7477.25], wsparcia: [7152.66, 6882.66] },
    wynik: { status: "trafiona", data: "2026-12-01", komentarz: "1 gru S&P 500 dotarł do 7 417,36, powyżej celu R1 7 415,64; od publikacji żadne zamknięcie nie spadło poniżej S1 7 152,66 (najniższe 7 182,78 z 25 lis). Źródło ceny: świece dzienne CNBC.", komentarz_en: "On 1 Dec the S&P 500 reached 7,417.36, above the R1 target of 7,415.64; since publication no close fell below S1 7,152.66 (the lowest was 7,182.78 on 25 Nov). Price source: CNBC daily candles." },
    scenariusze: [
      { typ: "wzrostowy", tekst: "Bazowo wzrost do 7 415,64 (maksimum z 19 listopada), a wyżej do 20-sesyjnej średniej 7 477,25.", tekst_en: "Base case: a rise to 7,415.64 (the 19 November high), and higher to the 20-day average of 7,477.25." },
      { typ: "spadkowy", tekst: "Zamknięcie dnia poniżej 7 152,66 (minimum z 23 listopada) unieważnia scenariusz; dalej wsparciem jest 6 882,66.", tekst_en: "A daily close below 7,152.66 (the 23 November low) invalidates the setup; further support is 6,882.66." }
    ],
    tresc: [
      "S&P 500 doszedł w poniedziałek do 7 295,60, powyżej celu 7 237,85, więc poprzednia analiza wzrostowa została rozliczona jako trafiona.",
      "Odbicie napędziło przywrócenie Jensena Huanga na stanowisko prezesa Nvidii (akcje +31,5%). We wtorek kontrakty stoją w miejscu, a w środę najważniejsze dane tygodnia: PCE, PKB i wnioski o zasiłek.",
      "Cel 7 415,64 to maksimum z 19 listopada, a 7 477,25 to 20-sesyjna średnia (CNBC). Unieważnienie wyznacza poniedziałkowe minimum 7 152,66."
    ],
    tresc_en: [
      "The S&P 500 reached 7,295.60 on Monday, above the 7,237.85 target, so the previous bullish analysis was settled as a hit.",
      "The rebound was driven by Jensen Huang's reinstatement as Nvidia CEO (shares +31.5%). Futures are flat on Tuesday, and Wednesday brings the week's key data: PCE, GDP and jobless claims.",
      "The 7,415.64 target is the 19 November high, and 7,477.25 is the 20-day average (CNBC). Monday's low of 7,152.66 marks the invalidation."
    ],
    zrodla: [
      { nazwa: "Trading Economics: US Futures Steady After Nvidia-Led Rally (24 lis 2026)", url: "https://tradingeconomics.com/united-states/stock-market" },
      { nazwa: "CNBC: świece dzienne S&P 500 (maksima, minima i średnie z danych wykresów na stronie)", url: "https://www.cnbc.com/quotes/.SPX" }
    ]
  },
  {
    id: "2026-11-24-nasdaq", instrument: "nasdaq", data: "2026-11-24", interwal: "D1",
    kierunek: "wzrostowy", ai: true, szkic: true,
    tytul: "Nasdaq 100 po +6,9% celuje w 27 749", tytul_en: "After +6.9% the Nasdaq 100 targets 27,749",
    lead: "Nasdaq 100 zyskał w poniedziałek 6,9% i zamknął się na 26 746 (CNBC). Dopóki indeks jest nad poniedziałkowym minimum 26 386, bazą jest dalszy wzrost do 27 749.",
    lead_en: "The Nasdaq 100 gained 6.9% on Monday and closed at 26,746 (CNBC). While the index stays above Monday's low of 26,386, a further rise to 27,749 is the base case.",
    poziomy: { cena: 26787, opory: [27749.3, 28593.5], wsparcia: [26386.4, 24910.5] },
    wynik: { status: "nietrafiona", data: "2026-11-25", komentarz: "24 lis Nasdaq 100 zamknął się na 26 214,20, poniżej poziomu unieważnienia S1 26 386,40; maksimum dnia 26 433,60 nie dotknęło celu R1 27 749,30. Źródło ceny: świece dzienne CNBC.", komentarz_en: "On 24 Nov the Nasdaq 100 closed at 26,214.20, below the S1 invalidation level of 26,386.40; the day's high of 26,433.60 did not touch the R1 target of 27,749.30. Price source: CNBC daily candles." },
    scenariusze: [
      { typ: "wzrostowy", tekst: "Bazowo wzrost do 27 749,30 (maksimum z 19 listopada), a wyżej do 28 593,50 (maksimum z 11 listopada).", tekst_en: "Base case: a rise to 27,749.30 (the 19 November high), and higher to 28,593.50 (the 11 November high)." },
      { typ: "spadkowy", tekst: "Zamknięcie dnia poniżej 26 386,40 (minimum z 23 listopada) unieważnia scenariusz; dalej wsparciem jest 24 910,50.", tekst_en: "A daily close below 26,386.40 (the 23 November low) invalidates the setup; further support is 24,910.50." }
    ],
    tresc: [
      "Nasdaq 100 doszedł w poniedziałek do 27 018,90, powyżej celu 26 140, więc poprzednia analiza wzrostowa została rozliczona jako trafiona.",
      "Nvidia zyskała 31,5% po przywróceniu Jensena Huanga na stanowisko prezesa, Micron 19%, Marvell 18,4%. We wtorek kontrakty są płaskie; po sesji wyniki Della pokażą popyt na serwery AI.",
      "Cel 27 749,30 i wyższy poziom 28 593,50 to maksima z 19 i 11 listopada (CNBC). Unieważnienie to poniedziałkowe minimum 26 386,40."
    ],
    tresc_en: [
      "The Nasdaq 100 reached 27,018.90 on Monday, above the 26,140 target, so the previous bullish analysis was settled as a hit.",
      "Nvidia gained 31.5% after Jensen Huang was reinstated as CEO, Micron 19% and Marvell 18.4%. Futures are flat on Tuesday; Dell's results after the close will show demand for AI servers.",
      "The 27,749.30 target and the higher 28,593.50 level are the 19 and 11 November highs (CNBC). The invalidation is Monday's low of 26,386.40."
    ],
    zrodla: [
      { nazwa: "Trading Economics: US Futures Steady After Nvidia-Led Rally (24 lis 2026)", url: "https://tradingeconomics.com/united-states/stock-market" },
      { nazwa: "CNBC: świece dzienne Nasdaq 100 (maksima, minima i średnie z danych wykresów na stronie)", url: "https://www.cnbc.com/quotes/.NDX" }
    ]
  },
  {
    id: "2026-11-24-dax", instrument: "dax", data: "2026-11-24", interwal: "D1",
    kierunek: "wzrostowy", ai: true, szkic: true,
    tytul: "DAX po mocnych PMI celuje w 25 946", tytul_en: "After strong PMIs the DAX targets 25,946",
    lead: "DAX zamknął poniedziałek na 25 337 (+2,15%) po najlepszych od marca 2022 PMI z Niemiec. Dopóki indeks jest nad poniedziałkowym minimum 24 873, bazą jest wzrost do 25 946.",
    lead_en: "The DAX closed Monday at 25,337 (+2.15%) after the strongest German PMIs since March 2022. While the index stays above Monday's low of 24,873, a rise to 25,946 is the base case.",
    poziomy: { cena: 25380, opory: [25945.5, 26139.2], wsparcia: [24873.3, 24792.8] },
    wynik: { status: "nietrafiona", data: "2026-11-26", komentarz: "25 lis DAX zamknął się na 24 702,10, poniżej poziomu unieważnienia S1 24 873,30; maksimum z 24 lis 25 330,30 nie dotknęło celu R1 25 945,50. Źródło ceny: świece dzienne CNBC.", komentarz_en: "On 25 Nov the DAX closed at 24,702.10, below the S1 invalidation level of 24,873.30; the 24 Nov high of 25,330.30 did not touch the R1 target of 25,945.50. Price source: CNBC daily candles." },
    scenariusze: [
      { typ: "wzrostowy", tekst: "Bazowo wzrost do 25 945,50 (maksimum z 19 listopada), a wyżej do 26 139,20 (maksimum z 18 listopada).", tekst_en: "Base case: a rise to 25,945.50 (the 19 November high), and higher to 26,139.20 (the 18 November high)." },
      { typ: "spadkowy", tekst: "Zamknięcie dnia poniżej 24 873,30 (minimum z 23 listopada) unieważnia scenariusz; dalej wsparciem jest 24 792,80 (minimum z 8 października).", tekst_en: "A daily close below 24,873.30 (the 23 November low) invalidates the setup; further support is 24,792.80 (the 8 October low)." }
    ],
    tresc: [
      "DAX zamknął się w poniedziałek na 25 337,30, powyżej poziomu unieważnienia 25 194,60, więc poprzednia analiza spadkowa została rozliczona jako nietrafiona.",
      "Kompozytowy PMI Niemiec wzrósł do 55,0 przy oczekiwanych 53,3; Siemens Energy zyskał 7,3%, Infineon 6,8%. Dziś o 10:00 indeks Ifo.",
      "Cel 25 945,50 i wyższy poziom 26 139,20 to maksima z 19 i 18 listopada (CNBC). Unieważnienie to poniedziałkowe minimum 24 873,30."
    ],
    tresc_en: [
      "The DAX closed Monday at 25,337.30, above the 25,194.60 invalidation level, so the previous bearish analysis was settled as a miss.",
      "Germany's composite PMI rose to 55.0 against 53.3 expected; Siemens Energy gained 7.3% and Infineon 6.8%. The Ifo index is due at 10:00 today.",
      "The 25,945.50 target and the higher 26,139.20 level are the 19 and 18 November highs (CNBC). The invalidation is Monday's low of 24,873.30."
    ],
    zrodla: [
      { nazwa: "Trading Economics: DAX zamyka się 2,15% wyżej (23 lis 2026)", url: "https://tradingeconomics.com/germany/stock-market" },
      { nazwa: "CNBC: świece dzienne DAX (maksima, minima i średnie z danych wykresów na stronie)", url: "https://www.cnbc.com/quotes/.GDAXI" }
    ]
  },
  {
    id: "2026-11-24-gbpusd", instrument: "gbpusd", data: "2026-11-24", interwal: "D1",
    kierunek: "spadkowy", ai: true, szkic: true,
    tytul: "GBP/USD na minimum od pół roku, celem 1,2965", tytul_en: "GBP/USD at a six-month low, eyeing 1.2965",
    lead: "GBP/USD zamknął poniedziałek na 1,3031, najniżej w danych CNBC od maja, a dolar jest na 20-miesięcznym szczycie. Dopóki kurs jest pod 1,3144, bazą jest spadek do 1,2965.",
    lead_en: "GBP/USD closed Monday at 1.3031, the lowest in CNBC data since May, and the dollar is at a 20-month high. While the rate stays below 1.3144, a fall to 1.2965 is the base case.",
    poziomy: { cena: 1.3043, opory: [1.3144, 1.3194], wsparcia: [1.2965, 1.2773] },
    wynik: { status: "trafiona", data: "2026-12-03", komentarz: "3 gru GBP/USD spadł do 1,2949, poniżej celu S1 1,2965; od publikacji żadne zamknięcie nie przekroczyło R1 1,3144 (najwyższe 1,3113 z 24 lis). Źródło ceny: świece dzienne CNBC.", komentarz_en: "On 3 Dec GBP/USD fell to 1.2949, below the S1 target of 1.2965; since publication no close exceeded R1 1.3144 (the highest was 1.3113 on 24 Nov). Price source: CNBC daily candles." },
    scenariusze: [
      { typ: "spadkowy", tekst: "Bazowo spadek do 1,2965 (100% rozszerzenia spadku z sierpnia według FOREX.com), a niżej do 1,2773.", tekst_en: "Base case: a fall to 1.2965 (the 100% extension of the August decline according to FOREX.com), and lower to 1.2773." },
      { typ: "wzrostowy", tekst: "Zamknięcie dnia powyżej 1,3144 (maksimum z 23 listopada) unieważnia scenariusz; dalej oporem jest 1,3194.", tekst_en: "A daily close above 1.3144 (the 23 November high) invalidates the setup; further resistance is 1.3194." }
    ],
    tresc: [
      "GBP/USD zamknął się w poniedziałek na 1,3031, poniżej poziomu unieważnienia 1,3072, więc poprzednia analiza wzrostowa została rozliczona jako nietrafiona.",
      "Rynek wycenia około 95% szans na grudniową podwyżkę Fed, a indeks dolara stoi przy 104,3. FOREX.com ocenia, że średnioterminowy kierunek funta pozostaje spadkowy po zamknięciu poniżej 1,3194.",
      "Cele 1,2965 i 1,2773 podaje FOREX.com. Pomijamy bliższy poziom 1,3092 (FOREX.com), bo leży zbyt blisko ceny. Unieważnienie to poniedziałkowe maksimum 1,3144 (CNBC)."
    ],
    tresc_en: [
      "GBP/USD closed Monday at 1.3031, below the 1.3072 invalidation level, so the previous bullish analysis was settled as a miss.",
      "Markets price about a 95% chance of a December Fed hike, and the dollar index stands near 104.3. FOREX.com sees the pound's medium-term direction as still lower after a close below 1.3194.",
      "The 1.2965 and 1.2773 targets come from FOREX.com. We skip the nearer 1.3092 level (FOREX.com) because it sits too close to the price. The invalidation is Monday's high of 1.3144 (CNBC)."
    ],
    zrodla: [
      { nazwa: "FOREX.com: British Pound Forecast: GBP/USD Plunge Puts Yearly Range on the Line (12 lis 2026)", url: "https://www.forex.com/en/news-and-analysis/british-pound-forecast-gbp-usd-plunge-puts-yearly-range-on-the-line-11-12-2026/?amp=true" },
      { nazwa: "Trading Economics: Dollar Hovers at 20-Month Highs (24 lis 2026)", url: "https://tradingeconomics.com/united-states/currency" },
      { nazwa: "CNBC: świece dzienne GBP/USD (maksima, minima i średnie z danych wykresów na stronie)", url: "https://www.cnbc.com/quotes/GBP=" }
    ]
  },
  {
    id: "2026-11-24-bitcoin", instrument: "btcusd", data: "2026-11-24", interwal: "D1",
    kierunek: "spadkowy", ai: true, szkic: true,
    tytul: "Bitcoin nie utrzymał 64 500, celem 57 655", tytul_en: "Bitcoin failed to hold 64,500, eyeing 57,655",
    lead: "Bitcoin doszedł w poniedziałek do 64 534 USD, ale rano jest z powrotem przy 60 350 (Gemini), wciąż daleko pod 20-dniową średnią 67 515. Dopóki kurs jest pod 64 534, bazą jest spadek do 57 655.",
    lead_en: "Bitcoin reached $64,534 on Monday but is back near 60,350 this morning (Gemini), still well below the 20-day average of 67,515. While the price stays below 64,534, a fall to 57,655 is the base case.",
    poziomy: { cena: 60350, opory: [64534, 65627], wsparcia: [57655.2, 55106] },
    wynik: { status: "trafiona", data: "2026-11-26", komentarz: "25 lis bitcoin spadł do 57 208,20 USD, poniżej celu S1 57 655,20, bez zamknięcia powyżej R1 64 534. Źródło ceny: świece dzienne Coinbase.", komentarz_en: "On 25 Nov bitcoin fell to $57,208.20, below the S1 target of $57,655.20, with no close above R1 $64,534. Price source: Coinbase daily candles." },
    scenariusze: [
      { typ: "spadkowy", tekst: "Bazowo spadek do 57 655,20 (minimum z 20 listopada), a niżej do 55 106 (minimum z 21 listopada).", tekst_en: "Base case: a fall to 57,655.20 (the 20 November low), and lower to 55,106 (the 21 November low)." },
      { typ: "wzrostowy", tekst: "Zamknięcie dnia powyżej 64 534 (maksimum z 23 listopada) unieważnia scenariusz; dalej oporem jest 65 627.", tekst_en: "A daily close above 64,534 (the 23 November high) invalidates the setup; further resistance is 65,627." }
    ],
    tresc: [
      "Bitcoin doszedł w poniedziałek do 64 534 USD, powyżej celu 62 500, więc poprzednia analiza wzrostowa została rozliczona jako trafiona.",
      "Odbicie akcji spółek AI nie przeniosło się trwale na kryptowaluty: kurs oddał większość poniedziałkowego wzrostu i jest ponad 30% poniżej październikowego maksimum 87 249.",
      "Cele 57 655,20 i 55 106 to minima z 20 i 21 listopada (Coinbase). Pomijamy bliższe minimum 58 636,20 z 22 listopada, bo leży zbyt blisko ceny. Unieważnienie to poniedziałkowe maksimum 64 534."
    ],
    tresc_en: [
      "Bitcoin reached $64,534 on Monday, above the $62,500 target, so the previous bullish analysis was settled as a hit.",
      "The rebound in AI stocks did not carry over to crypto for long: the price gave back most of Monday's gain and is more than 30% below October's high of 87,249.",
      "The 57,655.20 and 55,106 targets are the 20 and 21 November lows (Coinbase). We skip the nearer 58,636.20 low of 22 November because it sits too close to the price. The invalidation is Monday's high of 64,534."
    ],
    zrodla: [
      { nazwa: "Gemini: notowanie BTC/USD (24 lis 2026)", url: "https://www.gemini.com/prices/bitcoin" },
      { nazwa: "Coinbase: świece dzienne BTC/USD (maksima, minima i średnie z danych wykresów na stronie)", url: "https://www.coinbase.com/price/bitcoin" }
    ]
  },
  {
    id: "2026-11-24-ropa", instrument: "wti", data: "2026-11-24", interwal: "D1",
    kierunek: "spadkowy", ai: true, szkic: true,
    tytul: "Ropa WTI pod 80 USD, celem 77,78", tytul_en: "WTI crude below $80, eyeing $77.78",
    lead: "Ropa WTI spadła we wtorek poniżej 80 USD, najniżej od trzech miesięcy, na nadziejach na porozumienie USA z Iranem. Dopóki cena jest pod 83,95, bazą jest spadek do 77,78.",
    lead_en: "WTI crude fell below $80 on Tuesday, a three-month low, on hopes of a US-Iran deal. While the price stays below 83.95, a fall to 77.78 is the base case.",
    poziomy: { cena: 79.8, opory: [83.95, 85.95], wsparcia: [77.78, 74.24] },
    wynik: { status: "nietrafiona", data: "2026-12-01", komentarz: "1 gru ropa WTI zamknęła się na 86,41, powyżej poziomu unieważnienia R1 83,95; najniższe minimum od publikacji, 79,07 z 24 lis, nie dotknęło celu S1 77,78. Źródło ceny: świece dzienne CNBC.", komentarz_en: "On 1 Dec WTI crude closed at 86.41, above the R1 invalidation level of 83.95; the lowest low since publication, 79.07 on 24 Nov, did not touch the S1 target of 77.78. Price source: CNBC daily candles." },
    scenariusze: [
      { typ: "spadkowy", tekst: "Bazowo spadek do 77,78 (minimum z 28 lipca), a niżej do 74,24 (minimum z 5 sierpnia).", tekst_en: "Base case: a fall to 77.78 (the 28 July low), and lower to 74.24 (the 5 August low)." },
      { typ: "wzrostowy", tekst: "Zamknięcie dnia powyżej 83,95 (maksimum z 23 listopada) unieważnia scenariusz; dalej oporem jest 85,95.", tekst_en: "A daily close above 83.95 (the 23 November high) invalidates the setup; further resistance is 85.95." }
    ],
    tresc: [
      "Ropa WTI spadła w poniedziałek do 79,87 USD, poniżej celu 81,55, więc poprzednia analiza spadkowa została rozliczona jako trafiona.",
      "Według Trading Economics na cenę ciążą rozmowy USA z Iranem przez Katar i wznowienie pracy libijskiego rurociągu Sharara; MAE widzi nadwyżkę podaży około 2 mln baryłek dziennie.",
      "Cele 77,78 i 74,24 to minima z lipca i sierpnia (CNBC). Pomijamy bliższe minima 79,62 i 78,61, bo leżą zbyt blisko ceny. Unieważnienie to poniedziałkowe maksimum 83,95."
    ],
    tresc_en: [
      "WTI crude fell to $79.87 on Monday, below the $81.55 target, so the previous bearish analysis was settled as a hit.",
      "According to Trading Economics the price is weighed down by US-Iran talks via Qatar and the restart of Libya's Sharara pipeline; the IEA sees a supply surplus of about 2 million barrels a day.",
      "The 77.78 and 74.24 targets are July and August lows (CNBC). We skip the nearer 79.62 and 78.61 lows because they sit too close to the price. The invalidation is Monday's high of 83.95."
    ],
    zrodla: [
      { nazwa: "Trading Economics: Oil Extends Decline on US-Iran Optimism (24 lis 2026)", url: "https://tradingeconomics.com/commodity/crude-oil" },
      { nazwa: "CNBC: świece dzienne ropy WTI (maksima, minima i średnie z danych wykresów na stronie)", url: "https://www.cnbc.com/quotes/@CL.1" }
    ]
  },
  {
    id: "2026-11-24-usdpln", instrument: "usdpln", data: "2026-11-24", interwal: "D1",
    kierunek: "spadkowy", ai: true, szkic: true,
    tytul: "USD/PLN po wzroście do 4,09, celem korekta do 4,01", tytul_en: "USD/PLN after a rise to 4.09, eyeing a pullback to 4.01",
    lead: "USD/PLN wzrósł w dwa tygodnie o ponad 3% do 4,0864 (CNBC) i jest wysoko nad 20-sesyjną średnią 3,97, a dolar we wtorek przestał się umacniać. Dopóki kurs jest pod 4,0864, bazą jest korekta do 4,0092.",
    lead_en: "USD/PLN rose more than 3% in two weeks to 4.0864 (CNBC) and sits well above its 20-day average of 3.97, while the dollar stopped strengthening on Tuesday. While the rate stays below 4.0864, a pullback to 4.0092 is the base case.",
    poziomy: { cena: 4.075, opory: [4.0864], wsparcia: [4.0092, 3.9957] },
    wynik: { status: "nietrafiona", data: "2026-11-30", komentarz: "30 lis USD/PLN zamknął się na 4,0975, powyżej poziomu unieważnienia R1 4,0864; najniższe minimum od publikacji, 4,0579 z 24 lis, nie dotknęło celu S1 4,0092. Źródło ceny: świece dzienne CNBC.", komentarz_en: "On 30 Nov USD/PLN closed at 4.0975, above the R1 invalidation level of 4.0864; the lowest low since publication, 4.0579 on 24 Nov, did not touch the S1 target of 4.0092. Price source: CNBC daily candles." },
    scenariusze: [
      { typ: "spadkowy", tekst: "Bazowo korekta do 4,0092 (minimum z 19 listopada), a niżej do 3,9957 (minimum z 18 listopada).", tekst_en: "Base case: a pullback to 4.0092 (the 19 November low), and lower to 3.9957 (the 18 November low)." },
      { typ: "wzrostowy", tekst: "Zamknięcie dnia powyżej 4,0864 (maksimum z 23 listopada) unieważnia scenariusz.", tekst_en: "A daily close above 4.0864 (the 23 November high) invalidates the setup." }
    ],
    tresc: [
      "USD/PLN doszedł w poniedziałek do 4,0864, powyżej celu 4,08, więc poprzednia analiza wzrostowa została rozliczona jako trafiona.",
      "Indeks dolara stoi we wtorek przy 104,3, bez dalszego wzrostu. Po tak szybkim ruchu kurs jest daleko od średnich, co sprzyja korekcie, ale grudniowa podwyżka Fed (około 95% szans) nadal wspiera dolara.",
      "Cele 4,0092 i 3,9957 to minima z 19 i 18 listopada (CNBC). Pomijamy bliższe minimum 4,0304 z 20 listopada, bo leży zbyt blisko ceny. Unieważnienie to poniedziałkowe maksimum 4,0864, najwyższe w danych CNBC od maja; cena to poniedziałkowe zamknięcie."
    ],
    tresc_en: [
      "USD/PLN reached 4.0864 on Monday, above the 4.08 target, so the previous bullish analysis was settled as a hit.",
      "The dollar index stands near 104.3 on Tuesday with no further gains. After such a fast move the rate is far from its averages, which favours a pullback, but a December Fed hike (about 95% priced) still supports the dollar.",
      "The 4.0092 and 3.9957 targets are the 19 and 18 November lows (CNBC). We skip the nearer 4.0304 low of 20 November because it sits too close to the price. The invalidation is Monday's high of 4.0864, the highest in CNBC data since May; the price is Monday's close."
    ],
    zrodla: [
      { nazwa: "Trading Economics: Dollar Hovers at 20-Month Highs (24 lis 2026)", url: "https://tradingeconomics.com/united-states/currency" },
      { nazwa: "CNBC: świece dzienne USD/PLN (maksima, minima i średnie z danych wykresów na stronie)", url: "https://www.cnbc.com/quotes/PLN=" }
    ]
  },
  {
    id: "2026-11-24-eurusd", instrument: "eurusd", data: "2026-11-24", interwal: "D1",
    kierunek: "spadkowy", ai: true, szkic: true,
    tytul: "EUR/USD pod 1,09, celem 1,0762", tytul_en: "EUR/USD below 1.09, eyeing 1.0762",
    lead: "EUR/USD spadł w poniedziałek do 1,0880, najniżej od 19 miesięcy, a rano jest przy 1,0910. Dopóki kurs jest pod 1,1023, bazą jest dalszy spadek do 1,0762.",
    lead_en: "EUR/USD fell to 1.0880 on Monday, a 19-month low, and is near 1.0910 this morning. While the rate stays below 1.1023, a further fall to 1.0762 is the base case.",
    poziomy: { cena: 1.091, opory: [1.1023, 1.111], wsparcia: [1.0762] },
    wynik: { status: "bez rozstrzygnięcia", data: "2026-12-07", komentarz: "Przez 10 sesji (24 lis – 7 gru) kurs nie dotknął celu S1 1,0762 (najniżej 1,0789 4 gru) ani nie zamknął się powyżej R1 1,1023 (najwyżej 1,0971 25 lis). Horyzont minął bez rozstrzygnięcia. Źródło ceny: świece dzienne CNBC.", komentarz_en: "Over 10 sessions (24 Nov – 7 Dec) the rate neither touched the S1 target of 1.0762 (the lowest was 1.0789 on 4 Dec) nor closed above R1 1.1023 (the highest was 1.0971 on 25 Nov). The horizon passed without a resolution. Price source: CNBC daily candles." },
    scenariusze: [
      { typ: "spadkowy", tekst: "Bazowo spadek do 1,0762 (rozszerzenie 161,8% spadku ze stycznia według FOREX.com).", tekst_en: "Base case: a fall to 1.0762 (the 161.8% extension of the January decline according to FOREX.com)." },
      { typ: "wzrostowy", tekst: "Zamknięcie dnia powyżej 1,1023 (początkowy opór według FOREX.com) unieważnia scenariusz; dalej kluczowym oporem jest 1,1110.", tekst_en: "A daily close above 1.1023 (initial resistance according to FOREX.com) invalidates the setup; further key resistance is 1.1110." }
    ],
    tresc: [
      "EUR/USD spadł w poniedziałek do 1,0880, poniżej celu 1,0950, więc poprzednia analiza spadkowa z 16 listopada została rozliczona jako trafiona.",
      "Dolar jest na 20-miesięcznym szczycie, a rynek wycenia około 95% szans na grudniową podwyżkę Fed. Mocne PMI z Niemiec nie powstrzymały spadku euro.",
      "Cel 1,0762 i opory 1,1023 oraz 1,1110 podaje FOREX.com. Pomijamy bliższe wsparcie 1,0905 (61,8% zniesienia według FOREX.com), bo leży tuż pod ceną."
    ],
    tresc_en: [
      "EUR/USD fell to 1.0880 on Monday, below the 1.0950 target, so the previous bearish analysis of 16 November was settled as a hit.",
      "The dollar is at a 20-month high, and markets price about a 95% chance of a December Fed hike. Strong German PMIs did not stop the euro's fall.",
      "The 1.0762 target and the 1.1023 and 1.1110 resistance levels come from FOREX.com. We skip the nearer 1.0905 support (the 61.8% retracement according to FOREX.com) because it sits just below the price."
    ],
    zrodla: [
      { nazwa: "FOREX.com: Euro Short-term Outlook: EUR/USD Plunges to 19-Month Low (18 lis 2026)", url: "https://www.forex.com/en/news-and-analysis/euro-short-term-outlook-eur-usd-plunges-to-19-month-low-bears-face-critical-test-11-18-2026/?amp=true" },
      { nazwa: "Trading Economics: Dollar Hovers at 20-Month Highs (24 lis 2026)", url: "https://tradingeconomics.com/united-states/currency" },
      { nazwa: "CNBC: świece dzienne EUR/USD (maksima, minima i średnie z danych wykresów na stronie)", url: "https://www.cnbc.com/quotes/EUR=" }
    ]
  },
  {
    id: "2026-11-23-zloto", instrument: "xauusd", data: "2026-11-23", interwal: "D1",
    kierunek: "wzrostowy", ai: true, szkic: true,
    tytul: "Złoto odbija od 3 500, celem 3 723", tytul_en: "Gold rebounds from 3,500, eyeing 3,723",
    lead: "Złoto spadło w piątek do 3 503 USD, a w poniedziałek rano odbija o około 2,5% do 3 624, bo rynek ogranicza zakłady na agresywne podwyżki Fed. Dopóki cena jest nad 3 500, bazą jest dalsze odbicie do 3 723.",
    lead_en: "Gold fell to $3,503 on Friday and rebounds about 2.5% to $3,624 on Monday morning as markets trim bets on aggressive Fed hikes. While the price stays above $3,500, a further rebound to $3,723 is the base case.",
    poziomy: { cena: 3623.54, opory: [3723, 3850], wsparcia: [3500, 3450] },
    wynik: { status: "trafiona", data: "2026-12-03", komentarz: "3 gru złoto dotarło do 3 774,80 USD, powyżej celu R1 3 723; od publikacji żadne zamknięcie nie spadło poniżej S1 3 500 (najniższe 3 555,61 z 24 lis). Źródło ceny: świece dzienne CNBC.", komentarz_en: "On 3 Dec gold reached $3,774.80, above the R1 target of 3,723; since publication no close fell below S1 3,500 (the lowest was 3,555.61 on 24 Nov). Price source: CNBC daily candles." },
    scenariusze: [
      { typ: "wzrostowy", tekst: "Bazowo odbicie do 3 723 USD, a wyżej do 3 850 (opory według NordFX).", tekst_en: "Base case: a rebound to $3,723, and higher to $3,850 (resistance according to NordFX)." },
      { typ: "spadkowy", tekst: "Zamknięcie dnia poniżej 3 500 unieważnia scenariusz i otwiera drogę do 3 450 (NordFX).", tekst_en: "A daily close below $3,500 invalidates the setup and opens the way to $3,450 (NordFX)." }
    ],
    tresc: [
      "Złoto spadło w piątek do 3 502,99 USD, poniżej celu 3 518, więc poprzednia analiza spadkowa została rozliczona jako trafiona.",
      "W poniedziałek złoto odrabia straty: sekretarz skarbu Bessent ostrzegł przed zbyt agresywnym zacieśnianiem przez Fed, a oczekiwania na podwyżkę o 50 pb w grudniu niemal zniknęły (Trading Economics). W środę dane o inflacji PCE.",
      "Wsparcia to 3 500 i 3 450, opory 3 723 i 3 850 (NordFX). Pierwszą przeszkodą jest strefa 3 590–3 630 według MQL5, w której cena jest teraz."
    ],
    tresc_en: [
      "Gold fell to $3,502.99 on Friday, below the $3,518 target, so the previous bearish analysis was settled as a hit.",
      "On Monday gold recovers: Treasury Secretary Bessent warned against overly aggressive Fed tightening, and expectations of a 50 bp hike in December have almost vanished (Trading Economics). PCE inflation data is due on Wednesday.",
      "Support is at $3,500 and $3,450, resistance at $3,723 and $3,850 (NordFX). The first hurdle is the $3,590–3,630 zone according to MQL5, where the price is now."
    ],
    zrodla: [
      { nazwa: "Trading Economics: złoto odbija o około 2% (23 lis 2026)", url: "https://tradingeconomics.com/commodity/gold" },
      { nazwa: "NordFX: Forex and Cryptocurrency Forecast for November 23–27, 2026", url: "https://nordfx.com/market-news/forex-cryptocurrency-forecast-november-23-27-2026" },
      { nazwa: "MQL5 (Sergey Ershov): Forex and Crypto Forecast for November 23 – 27, 2026 (21 lis 2026)", url: "https://www.mql5.com/en/blogs/post/781563" },
      { nazwa: "CNBC: świece dzienne złota (maksima, minima i średnie z danych wykresów na stronie)", url: "https://www.cnbc.com/quotes/XAU=" }
    ]
  },
  {
    id: "2026-11-23-srebro", instrument: "xagusd", data: "2026-11-23", interwal: "D1",
    kierunek: "wzrostowy", ai: true, szkic: true,
    tytul: "Srebro odbija po wyprzedaży, celem 45", tytul_en: "Silver rebounds after the sell-off, eyeing 45",
    lead: "Srebro spadło w piątek do 40,76 USD, a w poniedziałek rano zyskuje około 3,6% do 42,67. Po spadku o ponad 20% w miesiąc bazą jest odbicie do 45, dopóki cena jest nad piątkowym minimum.",
    lead_en: "Silver fell to $40.76 on Friday and gains about 3.6% to $42.67 on Monday morning. After a drop of more than 20% in a month, a rebound to $45 is the base case while the price stays above Friday's low.",
    poziomy: { cena: 42.67, opory: [45, 47.4], wsparcia: [40.77, 40] },
    wynik: { status: "trafiona", data: "2026-12-03", komentarz: "3 gru srebro dotarło do 46,82 USD, powyżej celu R1 45; od publikacji żadne zamknięcie nie spadło poniżej S1 40,77 (najniższe 40,91 z 24 lis). Źródło ceny: świece dzienne CNBC.", komentarz_en: "On 3 Dec silver reached $46.82, above the R1 target of 45; since publication no close fell below S1 40.77 (the lowest was 40.91 on 24 Nov). Price source: CNBC daily candles." },
    scenariusze: [
      { typ: "wzrostowy", tekst: "Bazowo odbicie do 45 USD, a wyżej do 47,40 (opory według NordFX).", tekst_en: "Base case: a rebound to $45, and higher to $47.40 (resistance according to NordFX)." },
      { typ: "spadkowy", tekst: "Zamknięcie dnia poniżej 40,77 (piątkowe minimum, wsparcie według NordFX) unieważnia scenariusz i otwiera drogę do 40.", tekst_en: "A daily close below $40.77 (Friday's low, support according to NordFX) invalidates the setup and opens the way to $40." }
    ],
    tresc: [
      "Srebro spadło w piątek do 40,76 USD, poniżej celu 41,01, więc poprzednia analiza spadkowa została rozliczona jako trafiona.",
      "Srebro straciło w miesiąc około 21% i jest skrajnie wyprzedane; w poniedziałek odbija razem ze złotem, gdy rynek ogranicza zakłady na agresywne podwyżki Fed.",
      "Opory to 45 i 47,40, wsparcia 40,77 i 40 (NordFX). Bliski opór 42,80 (NordFX) jest tuż nad ceną; DailyForex zwraca uwagę, że srebro przebiło 45 i 50 w dół, więc 45 będzie mocną barierą."
    ],
    tresc_en: [
      "Silver fell to $40.76 on Friday, below the $41.01 target, so the previous bearish analysis was settled as a hit.",
      "Silver has lost about 21% in a month and is deeply oversold; on Monday it rebounds with gold as markets trim bets on aggressive Fed hikes.",
      "Resistance is at $45 and $47.40, support at $40.77 and $40 (NordFX). Near resistance at $42.80 (NordFX) is just above the price; DailyForex notes that silver broke down through $45 and $50, so $45 will be a strong barrier."
    ],
    zrodla: [
      { nazwa: "NordFX: Forex and Cryptocurrency Forecast for November 23–27, 2026", url: "https://nordfx.com/market-news/forex-cryptocurrency-forecast-november-23-27-2026" },
      { nazwa: "DailyForex: Weekly Forex Forecast 23–27 lis 2026 (22 lis 2026)", url: "https://www.dailyforex.com/forex-technical-analysis/2026/11/23rd-to-27th-weekly-forex-forecast/252048" },
      { nazwa: "Trading Economics: złoto odbija o około 2% (23 lis 2026)", url: "https://tradingeconomics.com/commodity/gold" },
      { nazwa: "CNBC: świece dzienne srebra (maksima, minima i średnie z danych wykresów na stronie)", url: "https://www.cnbc.com/quotes/XAG=" }
    ]
  },
  {
    id: "2026-11-23-sp500", instrument: "sp500", data: "2026-11-23", interwal: "D1",
    kierunek: "wzrostowy", ai: true, szkic: true,
    tytul: "S&P 500 odbija po tygodniu −8%, celem 7 238", tytul_en: "S&P 500 rebounds after a −8% week, eyeing 7,238",
    lead: "S&P 500 stracił w zeszłym tygodniu ponad 8% i zamknął piątek na 6 910 (CNBC), a w poniedziałek kontrakty rosną o około 2%. Dopóki indeks jest nad piątkowym minimum 6 883, bazą jest odbicie do 7 238.",
    lead_en: "The S&P 500 lost more than 8% last week and closed Friday at 6,910 (CNBC), and futures rise about 2% on Monday. While the index stays above Friday's low of 6,883, a rebound to 7,238 is the base case.",
    poziomy: { cena: 7064, opory: [7237.85, 7348.6], wsparcia: [6882.66] },
    wynik: { status: "trafiona", data: "2026-11-24", komentarz: "23 lis S&P 500 doszedł do 7 295,60, powyżej celu R1 7 237,85, bez zamknięcia poniżej S1 6 882,66. Źródło ceny: świece dzienne CNBC.", komentarz_en: "On 23 Nov the S&P 500 reached 7,295.60, above the R1 target of 7,237.85, with no close below S1 6,882.66. Price source: CNBC daily candles." },
    scenariusze: [
      { typ: "wzrostowy", tekst: "Bazowo odbicie do 7 237,85 (czerwcowe minimum, teraz opór według FXEmpire), a wyżej do 200-sesyjnej średniej 7 348,60.", tekst_en: "Base case: a rebound to 7,237.85 (June's low, now resistance according to FXEmpire), and higher to the 200-day average of 7,348.60." },
      { typ: "spadkowy", tekst: "Zamknięcie dnia poniżej 6 882,66 (minimum z 20 listopada) unieważnia scenariusz.", tekst_en: "A daily close below 6,882.66 (the 20 November low) invalidates the setup." }
    ],
    tresc: [
      "S&P 500 spadł w piątek do 6 882,66, poniżej celu 7 080,72, więc poprzednia analiza spadkowa została rozliczona jako trafiona.",
      "Indeks wszedł w korektę po wyprzedaży spółek AI (Nvidia −22,9% w tydzień). W poniedziałek kontrakty odbijają o około 1,9%, a w tygodniu skróconym przez Święto Dziękczynienia najważniejsze będą środowe dane o PCE.",
      "Opory to 7 237,85 i 7 348,60 (FXEmpire), wsparcie piątkowe minimum 6 882,66 (CNBC). Pierwszą przeszkodą jest dolna granica strefy zniesień 7 080,72, tuż nad ceną."
    ],
    tresc_en: [
      "The S&P 500 fell to 6,882.66 on Friday, below the 7,080.72 target, so the previous bearish analysis was settled as a hit.",
      "The index entered a correction after the AI sell-off (Nvidia −22.9% on the week). On Monday futures rebound about 1.9%, and in a week shortened by Thanksgiving the key release is Wednesday's PCE data.",
      "Resistance is at 7,237.85 and 7,348.60 (FXEmpire); support is Friday's low of 6,882.66 (CNBC). The first hurdle is the 7,080.72 edge of the retracement zone, just above the price."
    ],
    zrodla: [
      { nazwa: "Trading Economics: kontrakty w USA odbijają po tygodniu spadków (23 lis 2026)", url: "https://tradingeconomics.com/united-states/stock-market" },
      { nazwa: "FXEmpire: Dow Jones and Nasdaq Index: US Stocks Give Up Gains Ahead of Anthropic Debut (19 lis 2026)", url: "https://www.fxempire.com/forecasts/article/dow-jones-and-nasdaq-index-us-stocks-give-up-gains-ahead-of-anthropic-debut-1645853" },
      { nazwa: "CNBC: świece dzienne S&P 500 (maksima, minima i średnie z danych wykresów na stronie)", url: "https://www.cnbc.com/quotes/.SPX" }
    ]
  },
  {
    id: "2026-11-23-nasdaq", instrument: "nasdaq", data: "2026-11-23", interwal: "D1",
    kierunek: "wzrostowy", ai: true, szkic: true,
    tytul: "Nasdaq 100 odbija o 3%, celem 26 140", tytul_en: "Nasdaq 100 rebounds 3%, eyeing 26,140",
    lead: "Nasdaq 100 stracił w zeszłym tygodniu około 10% i zamknął piątek na 25 029 (CNBC), a w poniedziałek kontrakty rosną o blisko 3%. Dopóki indeks jest nad piątkowym minimum 24 910, bazą jest powrót do 26 140.",
    lead_en: "The Nasdaq 100 lost about 10% last week and closed Friday at 25,029 (CNBC), and futures rise almost 3% on Monday. While the index stays above Friday's low of 24,910, a return to 26,140 is the base case.",
    poziomy: { cena: 25762.26, opory: [26140, 26429.1], wsparcia: [24910.5] },
    wynik: { status: "trafiona", data: "2026-11-24", komentarz: "23 lis Nasdaq 100 doszedł do 27 018,90, powyżej celu R1 26 140, bez zamknięcia poniżej S1 24 910,50. Źródło ceny: świece dzienne CNBC.", komentarz_en: "On 23 Nov the Nasdaq 100 reached 27,018.90, above the R1 target of 26,140, with no close below S1 24,910.50. Price source: CNBC daily candles." },
    scenariusze: [
      { typ: "wzrostowy", tekst: "Bazowo powrót do 26 140 (dawne wsparcie według Silvio Pascaliego), a wyżej do piątkowego maksimum 26 429,1.", tekst_en: "Base case: a return to 26,140 (former support according to Silvio Pascali), and higher to Friday's high of 26,429.1." },
      { typ: "spadkowy", tekst: "Zamknięcie dnia poniżej 24 910,5 (minimum z 20 listopada) unieważnia scenariusz; DailyForex wskazuje 23 000 jako możliwe dno.", tekst_en: "A daily close below 24,910.5 (the 20 November low) invalidates the setup; DailyForex points to 23,000 as a possible floor." }
    ],
    tresc: [
      "Nasdaq 100 spadł w piątek do 24 910,5, poniżej celu 26 140, więc poprzednia analiza spadkowa została rozliczona jako trafiona.",
      "Indeks stracił w tydzień około 10%, a Nvidia 22,9%. W poniedziałek kontrakty na Nasdaq 100 odbijają o blisko 3% (Trading Economics). We wtorek po sesji wyniki Della, test popytu na serwery AI.",
      "Opory to 26 140 i 26 429,1, wsparcie 24 910,5 (CNBC); niżej DailyForex wskazuje 23 000."
    ],
    tresc_en: [
      "The Nasdaq 100 fell to 24,910.5 on Friday, below the 26,140 target, so the previous bearish analysis was settled as a hit.",
      "The index lost about 10% on the week and Nvidia 22.9%. On Monday Nasdaq 100 futures rebound almost 3% (Trading Economics). Dell reports after Tuesday's close, a test of AI server demand.",
      "Resistance is at 26,140 and 26,429.1, support at 24,910.5 (CNBC); below that DailyForex points to 23,000."
    ],
    zrodla: [
      { nazwa: "Trading Economics: kontrakty w USA odbijają po tygodniu spadków (23 lis 2026)", url: "https://tradingeconomics.com/united-states/stock-market" },
      { nazwa: "Silvio Pascali: Daily Intermarket Analysis (20 lis 2026)", url: "https://silviopascali.substack.com/p/daily-intermarket-analysis-20november2026" },
      { nazwa: "DailyForex: Weekly Forex Forecast 23–27 lis 2026 (22 lis 2026)", url: "https://www.dailyforex.com/forex-technical-analysis/2026/11/23rd-to-27th-weekly-forex-forecast/252048" },
      { nazwa: "CNBC: świece dzienne Nasdaq 100 (maksima, minima i średnie z danych wykresów na stronie)", url: "https://www.cnbc.com/quotes/.NDX" }
    ]
  },
  {
    id: "2026-11-23-dax", instrument: "dax", data: "2026-11-23", interwal: "D1",
    kierunek: "spadkowy", ai: true, szkic: true,
    tytul: "DAX po najgorszym tygodniu od marca, celem 24 500", tytul_en: "DAX after its worst week since March, eyeing 24,500",
    lead: "DAX stracił w zeszłym tygodniu 7,1% i zamknął piątek na 24 803 (CNBC). W poniedziałek rano zyskuje tylko około 0,3% do 24 871, mimo mocniejszego odbicia w USA. Dopóki indeks jest pod piątkowym maksimum 25 195, bazą jest test 24 500.",
    lead_en: "The DAX lost 7.1% last week and closed Friday at 24,803 (CNBC). On Monday morning it gains only about 0.3% to 24,871, despite a stronger rebound in the US. While the index stays below Friday's high of 25,195, a test of 24,500 is the base case.",
    poziomy: { cena: 24871, opory: [25194.6, 25463.8], wsparcia: [24500, 23500] },
    wynik: { status: "nietrafiona", data: "2026-11-24", komentarz: "23 lis DAX zamknął się na 25 337,30, powyżej poziomu unieważnienia R1 25 194,60; minimum dnia 24 873,30 nie dotknęło celu S1 24 500. Źródło ceny: świece dzienne CNBC.", komentarz_en: "On 23 Nov the DAX closed at 25,337.30, above the R1 invalidation level of 25,194.60; the day's low of 24,873.30 did not touch the S1 target of 24,500. Price source: CNBC daily candles." },
    scenariusze: [
      { typ: "spadkowy", tekst: "Bazowo spadek do 24 500, a niżej do 23 500 (DailyForex).", tekst_en: "Base case: a drop to 24,500, and lower to 23,500 (DailyForex)." },
      { typ: "wzrostowy", tekst: "Zamknięcie dnia powyżej 25 194,6 (maksimum z 20 listopada) unieważnia scenariusz i otwiera drogę do 25 463,8.", tekst_en: "A daily close above 25,194.6 (the 20 November high) invalidates the setup and opens the way to 25,463.8." }
    ],
    tresc: [
      "DAX spadł w piątek do 24 801,2, poniżej celu 25 050,1, więc poprzednia analiza spadkowa została rozliczona jako trafiona.",
      "Indeks spadał sześć sesji z rzędu i jest najniżej od 8 października; najmocniej traciły Infineon, Scout24 i Siemens Energy (Trading Economics). Dziś wstępne PMI Niemiec, we wtorek Ifo.",
      "Wsparcia to 24 500 i 23 500 (DailyForex), opory piątkowe maksimum 25 194,6 i 25 463,8 (CNBC). Tuż pod ceną leży piątkowe minimum 24 801,2."
    ],
    tresc_en: [
      "The DAX fell to 24,801.2 on Friday, below the 25,050.1 target, so the previous bearish analysis was settled as a hit.",
      "The index fell for six sessions in a row and is at its lowest since 8 October; Infineon, Scout24 and Siemens Energy lost the most (Trading Economics). German flash PMIs today, Ifo on Tuesday.",
      "Support is at 24,500 and 23,500 (DailyForex); resistance is Friday's high of 25,194.6 and 25,463.8 (CNBC). Friday's low of 24,801.2 lies just below the price."
    ],
    zrodla: [
      { nazwa: "DailyForex: Weekly Forex Forecast 23–27 lis 2026 (22 lis 2026)", url: "https://www.dailyforex.com/forex-technical-analysis/2026/11/23rd-to-27th-weekly-forex-forecast/252048" },
      { nazwa: "Trading Economics: DAX (20–23 lis 2026)", url: "https://tradingeconomics.com/germany/stock-market" },
      { nazwa: "CNBC: świece dzienne DAX (maksima, minima i średnie z danych wykresów na stronie)", url: "https://www.cnbc.com/quotes/.GDAXI" }
    ]
  },
  {
    id: "2026-11-23-gbpusd", instrument: "gbpusd", data: "2026-11-23", interwal: "D1",
    kierunek: "wzrostowy", ai: true, szkic: true,
    tytul: "GBP/USD odbija po danych z handlu, celem 1,3174", tytul_en: "GBP/USD rebounds on retail data, eyeing 1.3174",
    lead: "Funt zamknął piątek na 1,3081 (CNBC), blisko rocznego minimum, a w poniedziałek rano zyskuje do 1,3122. Sprzedaż detaliczna w Wielkiej Brytanii wzrosła w październiku o 0,7% wobec oczekiwanego braku zmian, a dolar słabnie. Bazą jest odbicie do 1,3174.",
    lead_en: "Sterling closed Friday at 1.3081 (CNBC), near a one-year low, and gains to 1.3122 on Monday morning. UK retail sales rose 0.7% in October against no change expected, and the dollar weakens. A rebound to 1.3174 is the base case.",
    poziomy: { cena: 1.3122, opory: [1.3174, 1.3227], wsparcia: [1.3072] },
    wynik: { status: "nietrafiona", data: "2026-11-24", komentarz: "23 lis GBP/USD zamknął się na 1,3031, poniżej poziomu unieważnienia S1 1,3072; maksimum dnia 1,3144 nie dotknęło celu R1 1,3174. Źródło ceny: świece dzienne CNBC.", komentarz_en: "On 23 Nov GBP/USD closed at 1.3031, below the S1 invalidation level of 1.3072; the day's high of 1.3144 did not touch the R1 target of 1.3174. Price source: CNBC daily candles." },
    scenariusze: [
      { typ: "wzrostowy", tekst: "Bazowo odbicie do 1,3174 (maksimum z 19 listopada), a wyżej do 1,3227 (maksimum z 17 listopada).", tekst_en: "Base case: a rebound to 1.3174 (the 19 November high), and higher to 1.3227 (the 17 November high)." },
      { typ: "spadkowy", tekst: "Zamknięcie dnia poniżej 1,3072 (minimum z 20 listopada) unieważnia scenariusz i oznacza nowe roczne minimum.", tekst_en: "A daily close below 1.3072 (the 20 November low) invalidates the setup and means a new one-year low." }
    ],
    tresc: [
      "GBP/USD spadł w piątek do 1,3072, poniżej celu 1,3078, więc poprzednia analiza spadkowa została rozliczona jako trafiona.",
      "Sprzedaż detaliczna w Wielkiej Brytanii wzrosła w październiku o 0,7% (oczekiwano 0%), a rynek wycenia jeszcze co najmniej trzy podwyżki stóp BoE. Indeks dolara cofa się z 19-miesięcznego szczytu (Trading Economics).",
      "Opory to maksima z 19 i 17 listopada (1,3174 i 1,3227), wsparcie piątkowe minimum 1,3072 (CNBC). Średnia z 20 sesji, około 1,33, jest nad ceną."
    ],
    tresc_en: [
      "GBP/USD fell to 1.3072 on Friday, below the 1.3078 target, so the previous bearish analysis was settled as a hit.",
      "UK retail sales rose 0.7% in October (0% expected), and markets still price at least three more BoE hikes. The dollar index retreats from a 19-month high (Trading Economics).",
      "Resistance is the 19 and 17 November highs (1.3174 and 1.3227); support is Friday's low of 1.3072 (CNBC). The 20-session average, about 1.33, is above the price."
    ],
    zrodla: [
      { nazwa: "Trading Economics: funt i sprzedaż detaliczna w Wielkiej Brytanii (23 lis 2026)", url: "https://tradingeconomics.com/united-kingdom/currency" },
      { nazwa: "CNBC: świece dzienne GBP/USD (maksima, minima i średnie z danych wykresów na stronie)", url: "https://www.cnbc.com/quotes/GBP=" }
    ]
  },
  {
    id: "2026-11-23-bitcoin", instrument: "btcusd", data: "2026-11-23", interwal: "D1",
    kierunek: "wzrostowy", ai: true, szkic: true,
    tytul: "Bitcoin odbija od 55 000, celem 62 500", tytul_en: "Bitcoin rebounds from 55,000, eyeing 62,500",
    lead: "Bitcoin spadł w sobotę do 55 106 USD (Coinbase), a w poniedziałek rano kosztuje około 61 400. Dopóki kurs jest nad niedzielnym minimum 58 636, bazą jest test górnej granicy strefy oporu 61 900–62 500.",
    lead_en: "Bitcoin fell to $55,106 on Saturday (Coinbase) and costs around $61,400 on Monday morning. While the price stays above Sunday's low of $58,636, a test of the top of the $61,900–62,500 resistance zone is the base case.",
    poziomy: { cena: 61396.54, opory: [62500, 64500], wsparcia: [58636.2, 55106] },
    wynik: { status: "trafiona", data: "2026-11-24", komentarz: "23 lis bitcoin doszedł do 64 534 USD, powyżej celu R1 62 500, bez zamknięcia poniżej S1 58 636,20. Źródło ceny: świece dzienne Coinbase.", komentarz_en: "On 23 Nov bitcoin reached $64,534, above the R1 target of $62,500, with no close below S1 $58,636.20. Price source: Coinbase daily candles." },
    scenariusze: [
      { typ: "wzrostowy", tekst: "Bazowo wzrost do 62 500 USD (górna granica strefy oporu według MQL5), a wyżej do 64 500.", tekst_en: "Base case: a rise to $62,500 (the top of the resistance zone according to MQL5), and higher to $64,500." },
      { typ: "spadkowy", tekst: "Zamknięcie dnia poniżej 58 636,2 (minimum z 22 listopada) unieważnia scenariusz i otwiera drogę do 55 106 (minimum z 21 listopada).", tekst_en: "A daily close below $58,636.2 (the 22 November low) invalidates the setup and opens the way to $55,106 (the 21 November low)." }
    ],
    tresc: [
      "Bitcoin spadł w piątek do 57 655,2 USD, poniżej celu 61 250, więc poprzednia analiza spadkowa została rozliczona jako trafiona.",
      "W sobotę kurs spadł do 55 106 USD, ale od tego czasu odbija razem z kontraktami na akcje w USA. NordFX wskazuje opory 60 000 i 62 000 oraz wsparcie 55 000.",
      "Opory to 62 500 i 64 500 (MQL5), wsparcia 58 636,2 i 55 106 (Coinbase). Średnie z 20 i 50 sesji (69 297 i 76 652) są wysoko nad ceną."
    ],
    tresc_en: [
      "Bitcoin fell to $57,655.2 on Friday, below the $61,250 target, so the previous bearish analysis was settled as a hit.",
      "On Saturday the price fell to $55,106 but has since rebounded alongside US stock futures. NordFX points to resistance at $60,000 and $62,000 and support at $55,000.",
      "Resistance is at $62,500 and $64,500 (MQL5); support is at $58,636.2 and $55,106 (Coinbase). The 20- and 50-session averages ($69,297 and $76,652) are well above the price."
    ],
    zrodla: [
      { nazwa: "MQL5 (Sergey Ershov): Forex and Crypto Forecast for November 23 – 27, 2026 (21 lis 2026)", url: "https://www.mql5.com/en/blogs/post/781563" },
      { nazwa: "NordFX: Forex and Cryptocurrency Forecast for November 23–27, 2026", url: "https://nordfx.com/market-news/forex-cryptocurrency-forecast-november-23-27-2026" },
      { nazwa: "Gemini: notowanie BTC/USD (23 lis 2026)", url: "https://www.gemini.com/prices/bitcoin" },
      { nazwa: "Coinbase: świece dzienne BTC/USD (maksima, minima i średnie z danych wykresów na stronie)", url: "https://www.coinbase.com/price/bitcoin" }
    ]
  },
  {
    id: "2026-11-23-ropa", instrument: "wti", data: "2026-11-23", interwal: "D1",
    kierunek: "spadkowy", ai: true, szkic: true,
    tytul: "Ropa WTI po trzech tygodniach spadków, celem 81,55", tytul_en: "WTI crude after three weekly declines, eyeing 81.55",
    lead: "Ropa WTI zamknęła piątek na 83,98 USD (CNBC) po trzecim z rzędu tygodniu spadków, a w poniedziałek rano kosztuje około 83,27. Oczekiwania nadwyżki podaży przeważają nad napięciami wokół Iranu, więc bazą jest powrót do piątkowego minimum 81,55.",
    lead_en: "WTI crude closed Friday at $83.98 (CNBC) after a third straight weekly decline and costs around $83.27 on Monday morning. Expectations of a supply surplus outweigh tensions around Iran, so a return to Friday's low of $81.55 is the base case.",
    poziomy: { cena: 83.27, opory: [84.35, 85.95], wsparcia: [81.55, 80] },
    wynik: { status: "trafiona", data: "2026-11-24", komentarz: "23 lis ropa WTI spadła do 79,87 USD, poniżej celu S1 81,55, bez zamknięcia powyżej R1 84,35 (maksimum 83,95). Źródło ceny: świece dzienne CNBC.", komentarz_en: "On 23 Nov WTI crude fell to $79.87, below the S1 target of $81.55, with no close above R1 $84.35 (high 83.95). Price source: CNBC daily candles." },
    scenariusze: [
      { typ: "spadkowy", tekst: "Bazowo powrót do 81,55 USD (minimum z 20 listopada), a niżej do 80, które DailyForex wskazuje jako dno.", tekst_en: "Base case: a return to $81.55 (the 20 November low), and lower to $80, which DailyForex points to as a floor." },
      { typ: "wzrostowy", tekst: "Zamknięcie dnia powyżej 84,35 (maksimum z 20 listopada) unieważnia scenariusz i otwiera drogę do 85,95 (maksimum z 18 listopada).", tekst_en: "A daily close above $84.35 (the 20 November high) invalidates the setup and opens the way to $85.95 (the 18 November high)." }
    ],
    tresc: [
      "Ropa WTI spadła w piątek do 81,55 USD, poniżej celu 81,97, więc poprzednia analiza spadkowa została rozliczona jako trafiona.",
      "MAE przewiduje nadwyżkę około 2 mln baryłek dziennie w tym kwartale, a Goldman Sachs ostrzega przed nadpodażą w przyszłym roku. W weekend Iran zaatakował Bahrajn, ale dostawy przez Zatokę trwają (Trading Economics).",
      "Wsparcia to 81,55 i 80, opory 84,35 i 85,95 (CNBC, DailyForex). Średnie z 20 i 50 sesji (91,57 i 94,11) są wysoko nad ceną."
    ],
    tresc_en: [
      "WTI crude fell to $81.55 on Friday, below the $81.97 target, so the previous bearish analysis was settled as a hit.",
      "The IEA expects a surplus of about 2 million barrels a day this quarter, and Goldman Sachs warns of oversupply next year. Over the weekend Iran attacked Bahrain, but shipments through the Gulf continue (Trading Economics).",
      "Support is at $81.55 and $80, resistance at $84.35 and $85.95 (CNBC, DailyForex). The 20- and 50-session averages ($91.57 and $94.11) are well above the price."
    ],
    zrodla: [
      { nazwa: "Trading Economics: ropa po trzech tygodniach spadków (22–23 lis 2026)", url: "https://tradingeconomics.com/commodity/crude-oil" },
      { nazwa: "DailyForex: Weekly Forex Forecast 23–27 lis 2026 (22 lis 2026)", url: "https://www.dailyforex.com/forex-technical-analysis/2026/11/23rd-to-27th-weekly-forex-forecast/252048" },
      { nazwa: "CNBC: świece dzienne ropy WTI (maksima, minima i średnie z danych wykresów na stronie)", url: "https://www.cnbc.com/quotes/@CL.1" }
    ]
  },
  {
    id: "2026-11-23-usdjpy", instrument: "usdjpy", data: "2026-11-23", interwal: "D1",
    kierunek: "neutralny", ai: true, szkic: true,
    tytul: "USD/JPY w zakresie 157,21–160", tytul_en: "USD/JPY in a 157.21–160 range",
    lead: "USD/JPY zamknął piątek na 158,53 (CNBC), a rano kosztuje około 158,95. Poziom 160 zatrzymywał kurs przez cały zeszły tydzień, a rynek ogranicza zakłady na agresywne podwyżki Fed, więc bazą jest ruch w zakresie 157,21–160.",
    lead_en: "USD/JPY closed Friday at 158.53 (CNBC) and costs around 158.95 this morning. The 160 level capped the pair all last week, and markets trim bets on aggressive Fed hikes, so trading within the 157.21–160 range is the base case.",
    poziomy: { cena: 158.95, opory: [160], wsparcia: [157.21] },
    wynik: { status: "nietrafiona", data: "2026-12-01", komentarz: "1 gru USD/JPY zamknął się na 160,81, powyżej górnej granicy zakresu 160. Źródło ceny: świece dzienne CNBC.", komentarz_en: "On 1 Dec USD/JPY closed at 160.81, above the 160 upper bound of the range. Price source: CNBC daily candles." },
    scenariusze: [
      { typ: "neutralny", tekst: "Bazowo kurs zostaje między 157,21 (minimum z 6 listopada) a 160 (bariera według The Concept Trader) do końca horyzontu.", tekst_en: "Base case: the pair stays between 157.21 (the 6 November low) and 160 (the barrier according to The Concept Trader) until the end of the horizon." },
      { typ: "wzrostowy", tekst: "Zamknięcie dnia powyżej 160 albo poniżej 157,21 unieważnia scenariusz.", tekst_en: "A daily close above 160 or below 157.21 invalidates the setup." }
    ],
    tresc: [
      "USD/JPY zamknął się w piątek na 158,53, poniżej unieważnienia 158,64, zanim dotknął celu 160,39, więc poprzednia analiza wzrostowa została rozliczona jako nietrafiona.",
      "Jen zyskiwał w piątek na ucieczce od ryzyka po wyprzedaży spółek AI. W poniedziałek w Japonii święto, a w piątek inflacja z Tokio.",
      "Górną granicą zakresu jest 160, która według The Concept Trader zatrzymała kurs przez cały tydzień, dolną minimum z 6 listopada 157,21 (CNBC). Średnia z 20 sesji, 158,59, jest blisko ceny."
    ],
    tresc_en: [
      "USD/JPY closed on Friday at 158.53, below the 158.64 invalidation level, before reaching the 160.39 target, so the previous bullish analysis was settled as a miss.",
      "The yen gained on Friday on risk aversion after the AI sell-off. Japan has a holiday on Monday, and Tokyo inflation is due on Friday.",
      "The top of the range is 160, which according to The Concept Trader capped the pair all week; the bottom is the 6 November low of 157.21 (CNBC). The 20-session average, 158.59, is close to the price."
    ],
    zrodla: [
      { nazwa: "The Concept Trader: Market Snapshot November 23rd 2026", url: "https://prop.theconcepttrader.com/market-snapshot-november-23rd-2026/" },
      { nazwa: "Trading Economics: dolar i jen (23 lis 2026)", url: "https://tradingeconomics.com/united-states/currency" },
      { nazwa: "CNBC: świece dzienne USD/JPY (maksima, minima i średnie z danych wykresów na stronie)", url: "https://www.cnbc.com/quotes/JPY=" }
    ]
  },
  {
    id: "2026-11-20-zloto", instrument: "xauusd", data: "2026-11-20", interwal: "D1",
    kierunek: "spadkowy", ai: true, szkic: true,
    tytul: "Złoto zmierza po najgorszy tydzień od miesięcy, celem 3 518", tytul_en: "Gold heads for its worst week in months, eyeing 3,518",
    lead: "Złoto spadło w czwartek do 3 624 USD (CNBC), a w piątek rano kosztuje około 3 552 (−2%). Jest na drodze do tygodniowego spadku o blisko 9%, więc dopóki cena jest pod 3 597, bazą jest test 3 518.",
    lead_en: "Gold fell on Thursday to $3,624 (CNBC) and costs around $3,552 on Friday morning (−2%). It is on track for a weekly drop of nearly 9%, so while the price stays below $3,597, a test of $3,518 is the base case.",
    poziomy: { cena: 3551.71, opory: [3597, 3699], wsparcia: [3518, 3421] },
    wynik: { status: "trafiona", data: "2026-11-20", komentarz: "20 lis złoto spadło do 3 502,99 USD, poniżej celu S1 3 518, bez zamknięcia powyżej R1 3 597. Źródło ceny: świece dzienne CNBC.", komentarz_en: "On 20 Nov gold fell to $3,502.99, below the S1 target of $3,518, with no close above R1 $3,597. Price source: CNBC daily candles." },
    scenariusze: [
      { typ: "spadkowy", tekst: "Bazowo spadek do 3 518 USD (wsparcie według FXEmpire), a po zamknięciu dnia poniżej niego do 3 421.", tekst_en: "Base case: a drop to $3,518 (support according to FXEmpire), and after a daily close below it to $3,421." },
      { typ: "wzrostowy", tekst: "Zamknięcie dnia powyżej 3 597 (punkt pivot według FXEmpire) unieważnia scenariusz i otwiera drogę do 3 699.", tekst_en: "A daily close above $3,597 (the pivot according to FXEmpire) invalidates the setup and opens the way to $3,699." }
    ],
    tresc: [
      "Złoto spadło w czwartek do 3 621,27 USD, poniżej celu 3 700, więc poprzednia analiza spadkowa została rozliczona jako trafiona.",
      "Według Trading Economics złoto jest najtańsze od września 2025: dolar zyskuje na oczekiwaniach podwyżek stóp Fed, a inwestorzy sprzedają kruszec, by pokryć straty na akcjach po wyprzedaży spółek AI. Waller dopuszcza podwyżkę o 50 pb w grudniu.",
      "Wsparcia to 3 518 i 3 421, opory 3 597 i 3 699 (FXEmpire). Cena jest poniżej malejących średnich, ale rynek jest mocno wyprzedany, co grozi gwałtownym odbiciem."
    ],
    tresc_en: [
      "Gold fell to $3,621.27 on Thursday, below the $3,700 target, so the previous bearish analysis was settled as a hit.",
      "According to Trading Economics gold is the cheapest since September 2025: the dollar gains on expectations of Fed hikes, and investors sell bullion to cover losses on stocks after the AI sell-off. Waller allows for a 50 bp hike in December.",
      "Support is at $3,518 and $3,421, resistance at $3,597 and $3,699 (FXEmpire). The price is below falling averages, but the market is deeply oversold, which risks a sharp rebound."
    ],
    zrodla: [
      { nazwa: "FXEmpire: Gold (XAUUSD) & Silver Price Forecast: Gold Heads for Worst Week in Eight Months, Can $3,518 Hold? (20 lis 2026)", url: "https://www.fxempire.com/forecasts/article/gold-xauusd-silver-price-forecast-gold-heads-for-worst-week-in-eight-months-can-3518-hold-1645958" },
      { nazwa: "Trading Economics: Gold Set for Steepest Weekly Decline in Months (20 lis 2026)", url: "https://tradingeconomics.com/commodity/gold" },
      { nazwa: "CNBC: świece dzienne złota (maksima, minima i średnie z danych wykresów na stronie)", url: "https://www.cnbc.com/quotes/XAU=" }
    ]
  },
  {
    id: "2026-11-20-srebro", instrument: "xagusd", data: "2026-11-20", interwal: "D1",
    kierunek: "spadkowy", ai: true, szkic: true,
    tytul: "Srebro pod 42 USD, celem 41,01", tytul_en: "Silver below $42, eyeing 41.01",
    lead: "Srebro spadło w czwartek do 42,85 USD (CNBC), a w piątek rano kosztuje około 41,90. Dopóki cena jest pod pivotem 42,06, bazą jest spadek do 41,01.",
    lead_en: "Silver fell on Thursday to $42.85 (CNBC) and costs around $41.90 on Friday morning. While the price stays below the $42.06 pivot, a drop to $41.01 is the base case.",
    poziomy: { cena: 41.9, opory: [42.06, 42.78], wsparcia: [41.01, 40.29] },
    wynik: { status: "trafiona", data: "2026-11-20", komentarz: "20 lis srebro spadło do 40,76 USD, poniżej celu S1 41,01, bez zamknięcia powyżej R1 42,06. Źródło ceny: świece dzienne CNBC.", komentarz_en: "On 20 Nov silver fell to $40.76, below the S1 target of $41.01, with no close above R1 $42.06. Price source: CNBC daily candles." },
    scenariusze: [
      { typ: "spadkowy", tekst: "Bazowo spadek do 41,01 USD, a po zamknięciu dnia poniżej niego do 40,29 (FXEmpire).", tekst_en: "Base case: a drop to $41.01, and after a daily close below it to $40.29 (FXEmpire)." },
      { typ: "wzrostowy", tekst: "Zamknięcie dnia powyżej 42,06 (pivot według FXEmpire) unieważnia scenariusz i otwiera drogę do 42,78.", tekst_en: "A daily close above $42.06 (the pivot according to FXEmpire) invalidates the setup and opens the way to $42.78." }
    ],
    tresc: [
      "Srebro spadło w czwartek do 42,695 USD, poniżej celu 44,74, więc poprzednia analiza spadkowa została rozliczona jako trafiona.",
      "W ciągu miesiąca srebro straciło około 27,7% (Trading Economics). FXEmpire podaje RSI blisko 15, czyli skrajne wyprzedanie, ale trend i malejące średnie wciąż wskazują w dół.",
      "Wsparcia to 41,01 i 40,29, opory 42,06 i 42,78 (FXEmpire). Unieważnienie leży blisko ceny, więc scenariusz łatwo zanegować odbiciem."
    ],
    tresc_en: [
      "Silver fell to $42.695 on Thursday, below the $44.74 target, so the previous bearish analysis was settled as a hit.",
      "Over the month silver has lost about 27.7% (Trading Economics). FXEmpire puts the RSI near 15, extreme oversold territory, but the trend and falling averages still point down.",
      "Support is at $41.01 and $40.29, resistance at $42.06 and $42.78 (FXEmpire). The invalidation level is close to the price, so a rebound can easily negate the setup."
    ],
    zrodla: [
      { nazwa: "FXEmpire: Gold (XAUUSD) & Silver Price Forecast: Gold Heads for Worst Week in Eight Months, Can $3,518 Hold? (20 lis 2026)", url: "https://www.fxempire.com/forecasts/article/gold-xauusd-silver-price-forecast-gold-heads-for-worst-week-in-eight-months-can-3518-hold-1645958" },
      { nazwa: "Trading Economics: złoto i srebro (20 lis 2026)", url: "https://tradingeconomics.com/commodity/gold" },
      { nazwa: "CNBC: świece dzienne srebra (maksima, minima i średnie z danych wykresów na stronie)", url: "https://www.cnbc.com/quotes/XAG=" }
    ]
  },
  {
    id: "2026-11-20-sp500", instrument: "sp500", data: "2026-11-20", interwal: "D1",
    kierunek: "spadkowy", ai: true, szkic: true,
    tytul: "S&P 500 pod 200-sesyjną średnią, celem 7 081", tytul_en: "S&P 500 below its 200-day average, eyeing 7,081",
    lead: "S&P 500 stracił w czwartek 2% i zamknął się na 7 175,83 (CNBC), pod 200-sesyjną średnią, a kontrakty rano lekko spadają. Dopóki indeks jest pod czerwcowym minimum 7 237,85, bazą jest spadek do strefy zniesień 7 081–6 900.",
    lead_en: "The S&P 500 lost 2% on Thursday and closed at 7,175.83 (CNBC), below its 200-day average, and futures edge lower this morning. While the index stays below June's low of 7,237.85, a drop to the 7,081–6,900 retracement zone is the base case.",
    poziomy: { cena: 7134.61, opory: [7237.85, 7348.6], wsparcia: [7080.72, 6900.46] },
    wynik: { status: "trafiona", data: "2026-11-20", komentarz: "20 lis S&P 500 spadł do 6 882,66, poniżej celu S1 7 080,72, bez zamknięcia powyżej R1 7 237,85. Źródło ceny: świece dzienne CNBC.", komentarz_en: "On 20 Nov the S&P 500 fell to 6,882.66, below the S1 target of 7,080.72, with no close above R1 7,237.85. Price source: CNBC daily candles." },
    scenariusze: [
      { typ: "spadkowy", tekst: "Bazowo spadek do 7 080,72 (zniesienie 50% długoterminowego zakresu według FXEmpire), a niżej do 6 900,46 (61,8%).", tekst_en: "Base case: a drop to 7,080.72 (the 50% retracement of the long-term range according to FXEmpire), and lower to 6,900.46 (61.8%)." },
      { typ: "wzrostowy", tekst: "Zamknięcie dnia powyżej 7 237,85 (minimum z 9 czerwca) unieważnia scenariusz i otwiera drogę do 200-sesyjnej średniej 7 348,60.", tekst_en: "A daily close above 7,237.85 (the 9 June low) invalidates the setup and opens the way to the 200-day average of 7,348.60." }
    ],
    tresc: [
      "S&P 500 zamknął się w czwartek na 7 175,83, poniżej unieważnienia 7 288,34, zanim dotknął celu 7 501,56, więc poprzednia analiza wzrostowa została rozliczona jako nietrafiona.",
      "Indeks otworzył się mocno w górę po debiucie Anthropic, a potem odwrócił i stracił 2%, w najdłuższej serii spadków od kwietnia 2024 (Trading Economics). Rynek wątpi, czy boom AI zarobi na wysokie zadłużenie; Nvidia −3,3%, AMD −7,7%.",
      "Wsparcia to strefa 7 080,72–6 900,46, opory 7 237,85 i 200-sesyjna średnia 7 348,60 (FXEmpire). VIX wzrósł do 28,5, co oznacza duże wahania w obie strony."
    ],
    tresc_en: [
      "The S&P 500 closed on Thursday at 7,175.83, below the 7,288.34 invalidation level, before reaching the 7,501.56 target, so the previous bullish analysis was settled as a miss.",
      "The index opened sharply higher after Anthropic's debut, then reversed and lost 2%, in its longest losing streak since April 2024 (Trading Economics). Markets doubt the AI boom will earn enough to cover heavy borrowing; Nvidia −3.3%, AMD −7.7%.",
      "Support is the 7,080.72–6,900.46 zone; resistance is 7,237.85 and the 200-day average of 7,348.60 (FXEmpire). The VIX rose to 28.5, which means large swings in both directions."
    ],
    zrodla: [
      { nazwa: "Trading Economics: US Stocks Slide as Anthropic's IPO Enthusiasm Fades (19 lis 2026)", url: "https://tradingeconomics.com/united-states/stock-market" },
      { nazwa: "FXEmpire: Dow Jones and Nasdaq Index: US Stocks Give Up Gains Ahead of Anthropic Debut (19 lis 2026)", url: "https://www.fxempire.com/forecasts/article/dow-jones-and-nasdaq-index-us-stocks-give-up-gains-ahead-of-anthropic-debut-1645853" },
      { nazwa: "CNBC: świece dzienne S&P 500 (maksima, minima i średnie z danych wykresów na stronie)", url: "https://www.cnbc.com/quotes/.SPX" }
    ]
  },
  {
    id: "2026-11-20-nasdaq", instrument: "nasdaq", data: "2026-11-20", interwal: "D1",
    kierunek: "spadkowy", ai: true, szkic: true,
    tytul: "Nasdaq 100 traci impet AI, celem 26 140", tytul_en: "Nasdaq 100 loses its AI momentum, eyeing 26,140",
    lead: "Nasdaq 100 oddał w czwartek poranne zyski i zamknął się na 26 517,1 (CNBC), a rano notowany jest około 26 192. Dopóki indeks jest pod środowym minimum 26 848,9, bazą jest test wsparcia 26 140.",
    lead_en: "The Nasdaq 100 gave up its morning gains on Thursday and closed at 26,517.1 (CNBC), and trades around 26,192 this morning. While the index stays below Wednesday's low of 26,848.9, a test of 26,140 support is the base case.",
    poziomy: { cena: 26191.96, opory: [26848.9, 27749.3], wsparcia: [26140] },
    wynik: { status: "trafiona", data: "2026-11-20", komentarz: "20 lis Nasdaq 100 spadł do 24 910,5, poniżej celu S1 26 140, bez zamknięcia powyżej R1 26 848,9. Źródło ceny: świece dzienne CNBC.", komentarz_en: "On 20 Nov the Nasdaq 100 fell to 24,910.5, below the S1 target of 26,140, with no close above R1 26,848.9. Price source: CNBC daily candles." },
    scenariusze: [
      { typ: "spadkowy", tekst: "Bazowo spadek do okolic 26 140, które Silvio Pascali nazywa ważnym wsparciem.", tekst_en: "Base case: a drop to around 26,140, which Silvio Pascali calls an important support." },
      { typ: "wzrostowy", tekst: "Zamknięcie dnia powyżej 26 848,9 (minimum z 18 listopada) unieważnia scenariusz i otwiera drogę do 27 749,3 (maksimum z 19 listopada).", tekst_en: "A daily close above 26,848.9 (the 18 November low) invalidates the setup and opens the way to 27,749.3 (the 19 November high)." }
    ],
    tresc: [
      "Nasdaq 100 dotknął w czwartek rano celu 27 621,6, zanim sesja zamknęła się poniżej 26 580,9, więc poprzednia analiza wzrostowa została rozliczona jako trafiona.",
      "Po debiucie Anthropic indeks odwrócił się i stracił 2,2%. Nvidia −3,3%, AMD −7,7% po raporcie Hunterbrook o ekspozycji na Chiny, Amazon −3,9%, Meta −3,3% (Trading Economics). W nocy Nikkei stracił około 5%, a tajwański TAIEX ponad 6%.",
      "Wsparciem jest okolica 26 140 (Silvio Pascali), oporami minimum z 18 listopada 26 848,9 i czwartkowe maksimum 27 749,3 (CNBC). Wsparcie jest blisko ceny, a niżej źródła nie podają kolejnego poziomu."
    ],
    tresc_en: [
      "On Thursday morning the Nasdaq 100 touched the 27,621.6 target before the session closed below 26,580.9, so the previous bullish analysis was settled as a hit.",
      "After Anthropic's debut the index reversed and lost 2.2%. Nvidia −3.3%, AMD −7.7% after a Hunterbrook report on China exposure, Amazon −3.9%, Meta −3.3% (Trading Economics). Overnight the Nikkei lost about 5% and Taiwan's TAIEX more than 6%.",
      "Support is around 26,140 (Silvio Pascali); resistance is the 18 November low of 26,848.9 and Thursday's high of 27,749.3 (CNBC). Support is close to the price, and the sources give no further level below it."
    ],
    zrodla: [
      { nazwa: "Silvio Pascali: Daily Intermarket Analysis (20 lis 2026)", url: "https://silviopascali.substack.com/p/daily-intermarket-analysis-20november2026" },
      { nazwa: "Trading Economics: US Stocks Slide as Anthropic's IPO Enthusiasm Fades (19 lis 2026)", url: "https://tradingeconomics.com/united-states/stock-market" },
      { nazwa: "CNBC: świece dzienne Nasdaq 100 (maksima, minima i średnie z danych wykresów na stronie)", url: "https://www.cnbc.com/quotes/.NDX" }
    ]
  },
  {
    id: "2026-11-20-dax", instrument: "dax", data: "2026-11-20", interwal: "D1",
    kierunek: "spadkowy", ai: true, szkic: true,
    tytul: "DAX szósty dzień w dół, celem 25 050", tytul_en: "DAX down for a sixth day, eyeing 25,050",
    lead: "DAX zamknął czwartek na 25 463,8 (CNBC), po piątej spadkowej sesji z rzędu, a przed otwarciem kontrakty wskazują około 25 140. Dopóki indeks jest pod 25 463,8, bazą jest spadek do październikowego minimum 25 050.",
    lead_en: "The DAX closed Thursday at 25,463.8 (CNBC) after a fifth straight losing session, and futures point to around 25,140 before the open. While the index stays below 25,463.8, a drop to October's low of 25,050 is the base case.",
    poziomy: { cena: 25139.4, opory: [25463.8, 25627.1], wsparcia: [25050.1, 25013.5] },
    wynik: { status: "trafiona", data: "2026-11-20", komentarz: "20 lis DAX spadł do 24 801,2, poniżej celu S1 25 050,1, bez zamknięcia powyżej R1 25 463,8. Źródło ceny: świece dzienne CNBC.", komentarz_en: "On 20 Nov the DAX fell to 24,801.2, below the S1 target of 25,050.1, with no close above R1 25,463.8. Price source: CNBC daily candles." },
    scenariusze: [
      { typ: "spadkowy", tekst: "Bazowo spadek do 25 050,1 (minimum z 20 października), a niżej do 25 013,5 (minimum z 23 października).", tekst_en: "Base case: a drop to 25,050.1 (the 20 October low), and lower to 25,013.5 (the 23 October low)." },
      { typ: "wzrostowy", tekst: "Zamknięcie dnia powyżej 25 463,8 (czwartkowe zamknięcie i minimum) unieważnia scenariusz i otwiera drogę do średniej z 50 sesji 25 627,1.", tekst_en: "A daily close above 25,463.8 (Thursday's close and low) invalidates the setup and opens the way to the 50-session average of 25,627.1." }
    ],
    tresc: [
      "DAX spadł w czwartek do 25 463,8, poniżej celu 25 617,5, więc poprzednia analiza spadkowa została rozliczona jako trafiona.",
      "Indeks stracił 1,1%, a poranne odbicie do 25 900 nie utrzymało się po wzroście cen ropy przy napięciach między USA a Iranem; najmocniej traciły Fresenius Medical Care, SAP i Rheinmetall (Trading Economics). W nocy giełdy w Azji spadały o 2–5%.",
      "Wsparcia to październikowe minima 25 050,1 i 25 013,5, opory 25 463,8 i średnia z 50 sesji 25 627,1 (CNBC). Średnia z 20 sesji, 26 040,9, jest wyraźnie nad ceną."
    ],
    tresc_en: [
      "The DAX fell to 25,463.8 on Thursday, below the 25,617.5 target, so the previous bearish analysis was settled as a hit.",
      "The index lost 1.1%, and the morning rebound to 25,900 did not hold after oil rose on US-Iran tensions; Fresenius Medical Care, SAP and Rheinmetall lost the most (Trading Economics). Overnight Asian markets fell 2–5%.",
      "Support is October's lows of 25,050.1 and 25,013.5; resistance is 25,463.8 and the 50-session average of 25,627.1 (CNBC). The 20-session average, 26,040.9, is well above the price."
    ],
    zrodla: [
      { nazwa: "Trading Economics: The DAX Index Closes 1.06% Lower (19 lis 2026)", url: "https://tradingeconomics.com/germany/stock-market" },
      { nazwa: "Trading Economics: US Stocks Slide as Anthropic's IPO Enthusiasm Fades (19 lis 2026)", url: "https://tradingeconomics.com/united-states/stock-market" },
      { nazwa: "CNBC: świece dzienne DAX (maksima, minima i średnie z danych wykresów na stronie)", url: "https://www.cnbc.com/quotes/.GDAXI" }
    ]
  },
  {
    id: "2026-11-20-gbpusd", instrument: "gbpusd", data: "2026-11-20", interwal: "D1",
    kierunek: "spadkowy", ai: true, szkic: true,
    tytul: "GBP/USD na rocznym dnie, celem 1,3078", tytul_en: "GBP/USD at a one-year low, eyeing 1.3078",
    lead: "Funt zamknął czwartek na 1,3086 (CNBC), najniżej od roku, a rano odbija do około 1,3112. Dopóki para jest pod czwartkowym maksimum 1,3174, bazą jest powrót do czwartkowego minimum 1,3078.",
    lead_en: "Sterling closed Thursday at 1.3086 (CNBC), the lowest in a year, and rebounds to around 1.3112 this morning. While the pair stays below Thursday's high of 1.3174, a return to Thursday's low of 1.3078 is the base case.",
    poziomy: { cena: 1.3112, opory: [1.3174, 1.3227], wsparcia: [1.3078] },
    wynik: { status: "trafiona", data: "2026-11-20", komentarz: "20 lis GBP/USD spadł do 1,3072, poniżej celu S1 1,3078, bez zamknięcia powyżej R1 1,3174. Źródło ceny: świece dzienne CNBC.", komentarz_en: "On 20 Nov GBP/USD fell to 1.3072, below the S1 target of 1.3078, with no close above R1 1.3174. Price source: CNBC daily candles." },
    scenariusze: [
      { typ: "spadkowy", tekst: "Bazowo powrót do 1,3078 (minimum z 19 listopada).", tekst_en: "Base case: a return to 1.3078 (the 19 November low)." },
      { typ: "wzrostowy", tekst: "Zamknięcie dnia powyżej 1,3174 (maksimum z 19 listopada) unieważnia scenariusz i otwiera drogę do 1,3227 (maksimum z 17 listopada).", tekst_en: "A daily close above 1.3174 (the 19 November high) invalidates the setup and opens the way to 1.3227 (the 17 November high)." }
    ],
    tresc: [
      "GBP/USD zamknął się w czwartek na 1,3086, poniżej unieważnienia 1,3132, zanim dotknął celu 1,3227, więc poprzednia analiza wzrostowa została rozliczona jako nietrafiona.",
      "Dolar zmierza po czwarty z rzędu tydzień wzrostów dzięki popytowi na bezpieczne aktywa i oczekiwaniom podwyżek Fed. Szanse grudniowej podwyżki BoE spadły do około 80% (Trading Economics).",
      "Wsparciem jest czwartkowe minimum 1,3078, oporami maksima z 19 i 17 listopada (1,3174 i 1,3227). Średnia z 20 sesji, około 1,33, jest nad ceną (CNBC)."
    ],
    tresc_en: [
      "GBP/USD closed on Thursday at 1.3086, below the 1.3132 invalidation level, before reaching the 1.3227 target, so the previous bullish analysis was settled as a miss.",
      "The dollar is heading for a fourth straight weekly gain on safe-haven demand and expectations of Fed hikes. The odds of a December BoE hike fell to about 80% (Trading Economics).",
      "Support is Thursday's low of 1.3078; resistance is the 19 and 17 November highs (1.3174 and 1.3227). The 20-session average, about 1.33, is above the price (CNBC)."
    ],
    zrodla: [
      { nazwa: "Trading Economics: Pound Remains at One-Year Low (19 lis 2026)", url: "https://tradingeconomics.com/united-kingdom/currency" },
      { nazwa: "Trading Economics: Dollar Set for Fourth Consecutive Weekly Gain (20 lis 2026)", url: "https://tradingeconomics.com/united-states/currency" },
      { nazwa: "CNBC: świece dzienne GBP/USD (maksima, minima i średnie z danych wykresów na stronie)", url: "https://www.cnbc.com/quotes/GBP=" }
    ]
  },
  {
    id: "2026-11-20-bitcoin", instrument: "btcusd", data: "2026-11-20", interwal: "D1",
    kierunek: "spadkowy", ai: true, szkic: true,
    tytul: "Bitcoin przy 61 800 USD, celem 61 250", tytul_en: "Bitcoin near $61,800, eyeing 61,250",
    lead: "Bitcoin zamknął czwartek na 61 913 USD (Coinbase) i w piątek rano kosztuje około 61 800. Dopóki kurs jest pod piątkowym maksimum 62 562, bazą jest test lipcowego minimum 61 250.",
    lead_en: "Bitcoin closed Thursday at $61,913 (Coinbase) and costs around $61,800 on Friday morning. While the price stays below Friday's high of $62,562, a test of July's low of $61,250 is the base case.",
    poziomy: { cena: 61783.21, opory: [62562.2, 64023.7], wsparcia: [61250] },
    wynik: { status: "trafiona", data: "2026-11-20", komentarz: "20 lis bitcoin spadł do 57 655,2 USD, poniżej celu S1 61 250, bez zamknięcia powyżej R1 62 562,2. Źródło ceny: świece dzienne Coinbase.", komentarz_en: "On 20 Nov bitcoin fell to $57,655.2, below the S1 target of $61,250, with no close above R1 $62,562.2. Price source: Coinbase daily candles." },
    scenariusze: [
      { typ: "spadkowy", tekst: "Bazowo spadek do 61 250 USD (minimum z 6 lipca).", tekst_en: "Base case: a drop to $61,250 (the 6 July low)." },
      { typ: "wzrostowy", tekst: "Zamknięcie dnia powyżej 62 562,2 (maksimum z 20 listopada) unieważnia scenariusz i otwiera drogę do 64 023,7 (maksimum z 19 listopada).", tekst_en: "A daily close above $62,562.2 (the 20 November high) invalidates the setup and opens the way to $64,023.7 (the 19 November high)." }
    ],
    tresc: [
      "Bitcoin spadł w czwartek do 61 350 USD, poniżej celu 61 946,2, więc poprzednia analiza spadkowa została rozliczona jako trafiona.",
      "Kryptowaluty tracą razem ze spółkami technologicznymi po wyprzedaży AI; na Gemini kurs spadał w nocy do 61 000 USD.",
      "Wsparciem jest lipcowe minimum 61 250, oporami maksima z 20 i 19 listopada (62 562,2 i 64 023,7). Średnie z 20 i 50 sesji (71 159 i 77 684) są wysoko nad ceną (Coinbase)."
    ],
    tresc_en: [
      "Bitcoin fell to $61,350 on Thursday, below the $61,946.2 target, so the previous bearish analysis was settled as a hit.",
      "Crypto falls alongside tech stocks after the AI sell-off; on Gemini the price dropped to $61,000 overnight.",
      "Support is July's low of $61,250; resistance is the 20 and 19 November highs ($62,562.2 and $64,023.7). The 20- and 50-session averages ($71,159 and $77,684) are well above the price (Coinbase)."
    ],
    zrodla: [
      { nazwa: "Gemini: notowanie BTC/USD (20 lis 2026)", url: "https://www.gemini.com/prices/bitcoin" },
      { nazwa: "Coinbase: świece dzienne BTC/USD (maksima, minima i średnie z danych wykresów na stronie)", url: "https://www.coinbase.com/price/bitcoin" }
    ]
  },
  {
    id: "2026-11-19-zloto", instrument: "xauusd", data: "2026-11-19", interwal: "D1",
    kierunek: "spadkowy", ai: true, szkic: true,
    tytul: "Złoto na 14-miesięcznym dnie, celem 3 700", tytul_en: "Gold at a 14-month low, eyeing 3,700",
    lead: "Złoto spadło w środę o 3,2% do 3 723,71 USD (CNBC), a rano notowane jest około 3 735. Jastrzębi protokół Fed i dolar na 19-miesięcznym szczycie podtrzymują presję, więc bazą jest test 3 700.",
    lead_en: "Gold fell 3.2% on Wednesday to $3,723.71 (CNBC) and trades around $3,735 this morning. Hawkish Fed minutes and a dollar at a 19-month high keep up the pressure, so a test of $3,700 is the base case.",
    poziomy: { cena: 3734.91, opory: [3855.09, 3974.71], wsparcia: [3700] },
    wynik: { status: "trafiona", data: "2026-11-19", komentarz: "19 lis złoto spadło do 3 621,27 USD, poniżej celu S1 3 700, bez zamknięcia powyżej R1 3 855,09. Źródło ceny: świece dzienne CNBC.", komentarz_en: "On 19 Nov gold fell to $3,621.27, below the S1 target of $3,700, with no close above R1 $3,855.09. Price source: CNBC daily candles." },
    scenariusze: [
      { typ: "spadkowy", tekst: "Bazowo spadek do około 3 700 USD, najniżej od września 2025 (Trading Economics).", tekst_en: "Base case: a drop to around $3,700, the lowest since September 2025 (Trading Economics)." },
      { typ: "wzrostowy", tekst: "Zamknięcie dnia powyżej 3 855,09 (maksimum z 18 listopada) unieważnia scenariusz i otwiera drogę do średniej z 20 sesji (3 974,71).", tekst_en: "A daily close above $3,855.09 (the 18 November high) invalidates the setup and opens the way to the 20-session average ($3,974.71)." }
    ],
    tresc: [
      "Złoto spadło w środę do 3 720,09 USD, poniżej celu 3 730, więc poprzednia analiza spadkowa została rozliczona jako trafiona.",
      "Protokół Fed pokazał, że większość członków popiera dalsze podwyżki, a Waller nie wyklucza podwyżki o 50 pb w grudniu. Rynek wycenia około 90% szans na 25 pb, a indeks dolara zbliża się do 104.",
      "Wsparciem jest okolica 3 700 USD (Trading Economics), oporami środowe maksimum 3 855,09 i średnia z 20 sesji 3 974,71 (CNBC). Cena jest pod średnimi z 20 i 50 sesji."
    ],
    tresc_en: [
      "Gold fell to $3,720.09 on Wednesday, below the $3,730 target, so the previous bearish analysis was settled as a hit.",
      "The Fed minutes showed that most members back further hikes, and Waller does not rule out a 50 bp hike in December. Markets price about a 90% chance of 25 bp, and the dollar index is approaching 104.",
      "Support is around $3,700 (Trading Economics); resistance is Wednesday's high of $3,855.09 and the 20-session average of $3,974.71 (CNBC). The price is below the 20- and 50-session averages."
    ],
    zrodla: [
      { nazwa: "Trading Economics: Gold Prices Hover at 14-Month Lows (19 lis 2026)", url: "https://tradingeconomics.com/commodity/gold" },
      { nazwa: "Trading Economics: Dollar Extends Gains on Hawkish Fed Outlook (19 lis 2026)", url: "https://tradingeconomics.com/united-states/currency" },
      { nazwa: "CNBC: świece dzienne złota (maksima, minima i średnie z danych wykresów na stronie)", url: "https://www.cnbc.com/quotes/XAU=" }
    ]
  },
  {
    id: "2026-11-19-srebro", instrument: "xagusd", data: "2026-11-19", interwal: "D1",
    kierunek: "spadkowy", ai: true, szkic: true,
    tytul: "Srebro pod 46 USD, celem 44,74", tytul_en: "Silver below $46, eyeing 44.74",
    lead: "Srebro straciło w środę 4,9% do 45,03 USD (CNBC), a rano odbija do około 45,39. Dopóki cena jest pod środowym maksimum 47,69, bazą jest powrót do środowego minimum 44,74.",
    lead_en: "Silver lost 4.9% on Wednesday to $45.03 (CNBC) and rebounds to around $45.39 this morning. While the price stays below Wednesday's high of $47.69, a return to Wednesday's low of $44.74 is the base case.",
    poziomy: { cena: 45.39, opory: [47.69, 48], wsparcia: [44.74] },
    wynik: { status: "trafiona", data: "2026-11-19", komentarz: "19 lis srebro spadło do 42,695 USD, poniżej celu S1 44,74, bez zamknięcia powyżej R1 47,69. Źródło ceny: świece dzienne CNBC.", komentarz_en: "On 19 Nov silver fell to $42.695, below the S1 target of $44.74, with no close above R1 $47.69. Price source: CNBC daily candles." },
    scenariusze: [
      { typ: "spadkowy", tekst: "Bazowo powrót do 44,74 USD (minimum z 18 listopada).", tekst_en: "Base case: a return to $44.74 (the 18 November low)." },
      { typ: "wzrostowy", tekst: "Zamknięcie dnia powyżej 47,69 (maksimum z 18 listopada) unieważnia scenariusz i otwiera drogę do 48 (maksimum z 17 listopada).", tekst_en: "A daily close above $47.69 (the 18 November high) invalidates the setup and opens the way to $48 (the 17 November high)." }
    ],
    tresc: [
      "Srebro spadło w środę do 44,74 USD, poniżej celu 45, więc poprzednia analiza spadkowa została rozliczona jako trafiona.",
      "Srebro traci w ciągu miesiąca około 21,7% (Trading Economics) razem ze złotem, pod presją mocnego dolara i oczekiwań na kolejne podwyżki stóp Fed.",
      "Wsparciem jest środowe minimum 44,74, oporami maksima z 18 i 17 listopada (47,69 i 48). Średnie z 20 i 50 sesji (51,43 i 57,61) są daleko nad ceną (CNBC)."
    ],
    tresc_en: [
      "Silver fell to $44.74 on Wednesday, below the $45 target, so the previous bearish analysis was settled as a hit.",
      "Silver is down about 21.7% over the month (Trading Economics) alongside gold, under pressure from a strong dollar and expectations of further Fed hikes.",
      "Support is Wednesday's low of $44.74; resistance is the 18 and 17 November highs ($47.69 and $48). The 20- and 50-session averages ($51.43 and $57.61) are far above the price (CNBC)."
    ],
    zrodla: [
      { nazwa: "Trading Economics: złoto i srebro (19 lis 2026)", url: "https://tradingeconomics.com/commodity/gold" },
      { nazwa: "CNBC: świece dzienne srebra (maksima, minima i średnie z danych wykresów na stronie)", url: "https://www.cnbc.com/quotes/XAG=" }
    ]
  },
  {
    id: "2026-11-19-gbpusd", instrument: "gbpusd", data: "2026-11-19", interwal: "D1",
    kierunek: "wzrostowy", ai: true, szkic: true,
    tytul: "GBP/USD na podwójnym dnie 1,3132, celem 1,3227", tytul_en: "GBP/USD on a 1.3132 double bottom, eyeing 1.3227",
    lead: "Funt spadł w środę do 1,3132, czyli do minimum z 14 października, a rano notowany jest około 1,3144. Rynek wciąż wycenia grudniową podwyżkę BoE, więc dopóki para jest nad 1,3132, bazą jest odbicie do 1,3227.",
    lead_en: "Sterling fell on Wednesday to 1.3132, matching the 14 October low, and trades around 1.3144 this morning. Markets still price a December BoE hike, so while the pair stays above 1.3132, a rebound to 1.3227 is the base case.",
    poziomy: { cena: 1.3144, opory: [1.3227, 1.3304], wsparcia: [1.3132] },
    wynik: { status: "nietrafiona", data: "2026-11-19", komentarz: "19 lis GBP/USD zamknął dzień na 1,3086, poniżej S1 1,3132, zanim kurs dotknął celu R1 1,3227 (najwyżej 1,3174). Źródło ceny: świece dzienne CNBC.", komentarz_en: "On 19 Nov GBP/USD closed at 1.3086, below S1 1.3132, before reaching the R1 target of 1.3227 (high 1.3174). Price source: CNBC daily candles." },
    scenariusze: [
      { typ: "wzrostowy", tekst: "Bazowo odbicie do 1,3227 (maksimum z 17 listopada), a wyżej do 1,3304 (maksimum z 12 listopada).", tekst_en: "Base case: a rebound to 1.3227 (the 17 November high), and higher to 1.3304 (the 12 November high)." },
      { typ: "spadkowy", tekst: "Zamknięcie dnia poniżej 1,3132 (minima z 14 października i 18 listopada) unieważnia scenariusz i oznacza nowe roczne minimum.", tekst_en: "A daily close below 1.3132 (the 14 October and 18 November lows) invalidates the setup and means a new one-year low." }
    ],
    tresc: [
      "GBP/USD spadł w środę do 1,3132, dokładnie do celu, więc poprzednia analiza spadkowa została rozliczona jako trafiona.",
      "Inflacja CPI w Wielkiej Brytanii wzrosła w październiku do 3,6%, najwyżej od roku, choć poniżej oczekiwanych 3,7%. Rynek ocenia szanse grudniowej podwyżki BoE na około 80% i wycenia jeszcze trzy podwyżki do czerwca (Trading Economics).",
      "Wsparciem jest 1,3132, gdzie kurs zatrzymał się 14 października i 18 listopada; oporami maksima z 17 i 12 listopada (1,3227 i 1,3304), a średnia z 20 sesji to 1,3331 (CNBC). Ryzykiem jest dolar na 19-miesięcznym szczycie."
    ],
    tresc_en: [
      "GBP/USD fell to 1.3132 on Wednesday, exactly the target, so the previous bearish analysis was settled as a hit.",
      "UK CPI inflation rose to 3.6% in October, the highest in a year, though below the expected 3.7%. Markets put the odds of a December BoE hike at about 80% and price three more hikes by June (Trading Economics).",
      "Support is 1.3132, where the pair stopped on 14 October and 18 November; resistance is the 17 and 12 November highs (1.3227 and 1.3304), and the 20-session average is 1.3331 (CNBC). The risk is a dollar at a 19-month high."
    ],
    zrodla: [
      { nazwa: "Trading Economics: funt brytyjski, inflacja CPI i oczekiwania wobec BoE (18 lis 2026)", url: "https://tradingeconomics.com/united-kingdom/currency" },
      { nazwa: "CNBC: świece dzienne GBP/USD (maksima, minima i średnie z danych wykresów na stronie)", url: "https://www.cnbc.com/quotes/GBP=" }
    ]
  },
  {
    id: "2026-11-19-ropa", instrument: "wti", data: "2026-11-19", interwal: "D1",
    kierunek: "spadkowy", ai: true, szkic: true,
    tytul: "Ropa WTI przy 83 USD, celem 81,97", tytul_en: "WTI crude near $83, eyeing 81.97",
    lead: "Ropa WTI spadła w środę o około 3,2% do 83,26 USD (CNBC) po wzroście zapasów w USA i rano trzyma się około 83,33. Oczekiwania dużej podaży przeważają nad napięciami na Bliskim Wschodzie, więc bazą jest powrót do 81,97.",
    lead_en: "WTI crude fell about 3.2% on Wednesday to $83.26 (CNBC) after US inventories rose, and holds around $83.33 this morning. Expectations of ample supply outweigh Middle East tensions, so a return to $81.97 is the base case.",
    poziomy: { cena: 83.33, opory: [85.95, 89.64], wsparcia: [81.97, 80.23] },
    wynik: { status: "trafiona", data: "2026-11-20", komentarz: "20 lis ropa WTI spadła do 81,55 USD, poniżej celu S1 81,97, bez zamknięcia powyżej R1 85,95. Źródło ceny: świece dzienne CNBC.", komentarz_en: "On 20 Nov WTI crude fell to $81.55, below the S1 target of $81.97, with no close above R1 $85.95. Price source: CNBC daily candles." },
    scenariusze: [
      { typ: "spadkowy", tekst: "Bazowo powrót do 81,97 USD (minimum z 18 listopada), a niżej do 80,23 (minimum z 25 sierpnia).", tekst_en: "Base case: a return to $81.97 (the 18 November low), and lower to $80.23 (the 25 August low)." },
      { typ: "wzrostowy", tekst: "Zamknięcie dnia powyżej 85,95 (maksimum z 18 listopada) unieważnia scenariusz i otwiera drogę do 89,64 (maksimum z 13 listopada).", tekst_en: "A daily close above $85.95 (the 18 November high) invalidates the setup and opens the way to $89.64 (the 13 November high)." }
    ],
    tresc: [
      "Ropa WTI spadła w środę do 81,97 USD, poniżej celu 83,88, więc poprzednia analiza spadkowa została rozliczona jako trafiona.",
      "Ceny są najniżej od prawie trzech miesięcy, a w ciągu czterech tygodni straciły ponad 16% (Trading Economics). Środowe dane pokazały wzrost zapasów ropy i paliw w USA.",
      "Wsparcia to 81,97 i sierpniowe minimum 80,23, opory środowe maksimum 85,95 i 89,64 z 13 listopada. Średnie z 20 i 50 sesji (93,35 i 94,74) są wysoko nad ceną (CNBC)."
    ],
    tresc_en: [
      "WTI crude fell to $81.97 on Wednesday, below the $83.88 target, so the previous bearish analysis was settled as a hit.",
      "Prices are at their lowest in almost three months and have lost more than 16% in four weeks (Trading Economics). Wednesday's data showed rising US crude and fuel inventories.",
      "Support is $81.97 and August's low of $80.23; resistance is Wednesday's high of $85.95 and $89.64 from 13 November. The 20- and 50-session averages ($93.35 and $94.74) are well above the price (CNBC)."
    ],
    zrodla: [
      { nazwa: "Trading Economics: Oil Holds at Near Three-Month Low (19 lis 2026)", url: "https://tradingeconomics.com/commodity/crude-oil" },
      { nazwa: "CNBC: świece dzienne ropy WTI (maksima, minima i średnie z danych wykresów na stronie)", url: "https://www.cnbc.com/quotes/@CL.1" }
    ]
  },
  {
    id: "2026-11-19-dax", instrument: "dax", data: "2026-11-19", interwal: "D1",
    kierunek: "spadkowy", ai: true, szkic: true,
    tytul: "DAX pod średnią z 20 sesji, celem 25 618", tytul_en: "DAX below its 20-session average, eyeing 25,618",
    lead: "DAX stracił w środę 1,2% i zamknął się na 25 736,2 (CNBC), pod średnią z 20 sesji. Po jastrzębim protokole Fed i słabości SAP i banków bazą jest spadek do minimum z 6 listopada, 25 617,5.",
    lead_en: "The DAX lost 1.2% on Wednesday and closed at 25,736.2 (CNBC), below its 20-session average. After hawkish Fed minutes and weakness in SAP and banks, a drop to the 6 November low of 25,617.5 is the base case.",
    poziomy: { cena: 25820, opory: [26139.2, 26440.6], wsparcia: [25617.5, 25340.2] },
    wynik: { status: "trafiona", data: "2026-11-19", komentarz: "19 lis DAX spadł do 25 463,8, poniżej celu S1 25 617,5, bez zamknięcia powyżej R1 26 139,2. Źródło ceny: świece dzienne CNBC.", komentarz_en: "On 19 Nov the DAX fell to 25,463.8, below the S1 target of 25,617.5, with no close above R1 26,139.2. Price source: CNBC daily candles." },
    scenariusze: [
      { typ: "spadkowy", tekst: "Bazowo spadek do 25 617,5 (minimum z 6 listopada, blisko średniej z 50 sesji 25 625), a niżej do 25 340,2 (minimum z 27 października).", tekst_en: "Base case: a drop to 25,617.5 (the 6 November low, near the 50-session average of 25,625), and lower to 25,340.2 (the 27 October low)." },
      { typ: "wzrostowy", tekst: "Zamknięcie dnia powyżej 26 139,2 (maksimum z 18 listopada) unieważnia scenariusz i otwiera drogę do 26 440,6 (maksimum z 17 listopada).", tekst_en: "A daily close above 26,139.2 (the 18 November high) invalidates the setup and opens the way to 26,440.6 (the 17 November high)." }
    ],
    tresc: [
      "DAX zamknął się w środę na 25 736,2, poniżej dolnej granicy zakresu 25 793,1, więc poprzednia analiza neutralna została rozliczona jako nietrafiona.",
      "Indeks oddał wczesne zyski i spadł o 1,2%; najmocniej traciły SAP, Commerzbank i Deutsche Bank (Trading Economics). Rano kontrakty w USA rosną przed debiutem giełdowym Anthropic, co może dać krótkie odbicie.",
      "Wsparcia to 25 617,5 (minimum z 6 listopada) i 25 340,2 (27 października), opory 26 139,2 i 26 440,6 (maksima z 18 i 17 listopada). Średnia z 20 sesji to 26 036, z 50 sesji 25 625 (CNBC)."
    ],
    tresc_en: [
      "The DAX closed on Wednesday at 25,736.2, below the 25,793.1 lower bound, so the previous neutral analysis was settled as a miss.",
      "The index gave up early gains and fell 1.2%; SAP, Commerzbank and Deutsche Bank lost the most (Trading Economics). This morning US futures rise ahead of Anthropic's market debut, which may bring a short rebound.",
      "Support is 25,617.5 (the 6 November low) and 25,340.2 (27 October); resistance is 26,139.2 and 26,440.6 (the 18 and 17 November highs). The 20-session average is 26,036 and the 50-session one 25,625 (CNBC)."
    ],
    zrodla: [
      { nazwa: "Trading Economics: The DAX Index Closes 1.16% Lower (18 lis 2026)", url: "https://tradingeconomics.com/germany/stock-market" },
      { nazwa: "Trading Economics: US Futures Climb Ahead of Anthropic's Debut (19 lis 2026)", url: "https://tradingeconomics.com/united-states/stock-market" },
      { nazwa: "CNBC: świece dzienne DAX (maksima, minima i średnie z danych wykresów na stronie)", url: "https://www.cnbc.com/quotes/.GDAXI" }
    ]
  },
  {
    id: "2026-11-18-sp500", instrument: "sp500", data: "2026-11-18", interwal: "D1",
    kierunek: "wzrostowy", ai: true, szkic: true,
    tytul: "S&P 500 odbija po Nvidii, celem 7 502", tytul_en: "S&P 500 rebounds after Nvidia, eyeing 7,502",
    lead: "S&P 500 zamknął wtorek na 7 341 po czwartej spadkowej sesji, a po lepszych od oczekiwań wynikach Nvidii kontrakty rosną o około 0,7%. Dopóki indeks jest nad wtorkowym minimum 7 288, bazą jest odbicie do 7 502.",
    lead_en: "The S&P 500 closed Tuesday at 7,341 after a fourth losing session, and futures rise about 0.7% after Nvidia's better-than-expected results. While the index stays above Tuesday's low of 7,288, a rebound to 7,502 is the base case.",
    poziomy: { cena: 7340.53, opory: [7501.56, 7597.44], wsparcia: [7288.34, 7237.85] },
    wynik: { status: "nietrafiona", data: "2026-11-19", komentarz: "19 lis S&P 500 zamknął dzień na 7 175,83, poniżej S1 7 288,34, zanim indeks dotknął celu R1 7 501,56 (najwyżej 7 415,64). Źródło ceny: świece dzienne CNBC.", komentarz_en: "On 19 Nov the S&P 500 closed at 7,175.83, below S1 7,288.34, before reaching the R1 target of 7,501.56 (high 7,415.64). Price source: CNBC daily candles." },
    scenariusze: [
      { typ: "wzrostowy", tekst: "Bazowo odbicie do 7 501,56 (poziom 50% według FXEmpire), a wyżej do 7 597.", tekst_en: "Base case: a rebound to 7,501.56 (the 50% level according to FXEmpire), and higher to 7,597." },
      { typ: "spadkowy", tekst: "Zamknięcie dnia poniżej 7 288,34 (minimum z 17 listopada) unieważnia scenariusz i otwiera drogę do 7 237,85 (minimum z 9 czerwca).", tekst_en: "A daily close below 7,288.34 (the 17 November low) invalidates the setup and opens the way to 7,237.85 (the 9 June low)." }
    ],
    tresc: [
      "S&P 500 spadł we wtorek do 7 288,34, poniżej celu 7 350,35, więc poprzednia analiza spadkowa została rozliczona jako trafiona. Zamknięcie wypadło na 7 340,53 (CNBC).",
      "Nvidia podała po sesji przychód 115,8 mld USD wobec oczekiwanych około 109 mld i prognozę 130 mld na kolejny kwartał; jej akcje zyskiwały po sesji ponad 4%, a kontrakty na S&P 500 rano około 0,7%. Wieczorem protokół Fed, a rynek wycenia około 96% szans na grudniową podwyżkę.",
      "Opory to 7 501,56 i 7 597 (FXEmpire), wsparcia wtorkowe minimum 7 288,34 i czerwcowe 7 237,85. Średnie z 20 i 50 sesji (7 581 i 7 655) są nad ceną."
    ],
    tresc_en: [
      "The S&P 500 fell to 7,288.34 on Tuesday, below the 7,350.35 target, so the previous bearish analysis was settled as a hit. It closed at 7,340.53 (CNBC).",
      "After the close Nvidia reported revenue of $115.8B versus about $109B expected and a $130B outlook for next quarter; its shares rose more than 4% after hours and S&P 500 futures about 0.7% this morning. The Fed minutes are due tonight, and markets price about a 96% chance of a December hike.",
      "Resistance is at 7,501.56 and 7,597 (FXEmpire), support at Tuesday's low of 7,288.34 and June's 7,237.85. The 20- and 50-session averages (7,581 and 7,655) are above the price."
    ],
    zrodla: [
      { nazwa: "Trading Economics: US Stock Futures Rise After Nvidia Results (18 lis 2026)", url: "https://tradingeconomics.com/united-states/stock-market" },
      { nazwa: "NVIDIA: Financial Results for Third Quarter Fiscal 2027 (17 lis 2026)", url: "https://www.globenewswire.com/news-release/2026/11/17/3405200/0/en/nvidia-announces-financial-results-for-third-quarter-fiscal-2027.html" },
      { nazwa: "FXEmpire: S&P500: Nvidia Sell-Off Drags Index Toward 200-Day Moving Average (16 lis 2026)", url: "https://www.fxempire.com/forecasts/article/sp500-nvidia-sell-off-drags-index-toward-200-day-moving-average-1645014" },
      { nazwa: "CNBC: świece dzienne S&P 500 (maksima, minima i średnie z danych wykresów na stronie)", url: "https://www.cnbc.com/quotes/.SPX" }
    ]
  },
  {
    id: "2026-11-18-nasdaq", instrument: "nasdaq", data: "2026-11-18", interwal: "D1",
    kierunek: "wzrostowy", ai: true, szkic: true,
    tytul: "Nasdaq 100 odbija po Nvidii, celem 27 622", tytul_en: "Nasdaq 100 rebounds after Nvidia, eyeing 27,622",
    lead: "Nasdaq 100 zamknął wtorek na 27 002, a po wynikach Nvidii kontrakty rosną o ponad 1%. Dopóki indeks jest nad wtorkowym minimum 26 581, bazą jest odbicie do poniedziałkowego maksimum przy 27 622.",
    lead_en: "The Nasdaq 100 closed Tuesday at 27,002, and futures rise more than 1% after Nvidia's results. While the index stays above Tuesday's low of 26,581, a rebound to Monday's high near 27,622 is the base case.",
    poziomy: { cena: 27001.8, opory: [27621.6, 28025.8], wsparcia: [26580.9] },
    wynik: { status: "trafiona", data: "2026-11-19", komentarz: "19 lis Nasdaq 100 wzrósł na otwarciu do 27 749,3 i dotknął celu R1 27 621,6, zanim sesja zamknęła się na 26 517,1, poniżej S1 26 580,9. Cel padł w trakcie dnia, przed zamknięciem poniżej S1. Źródło ceny: świece dzienne CNBC.", komentarz_en: "On 19 Nov the Nasdaq 100 rose at the open to 27,749.3, touching the R1 target of 27,621.6, before the session closed at 26,517.1, below S1 26,580.9. The target was hit during the day, before the close below S1. Price source: CNBC daily candles." },
    scenariusze: [
      { typ: "wzrostowy", tekst: "Bazowo odbicie do 27 621,6 (maksimum z 16 listopada), a wyżej do 28 025,8 (maksimum z 9 listopada).", tekst_en: "Base case: a rebound to 27,621.6 (the 16 November high), and higher to 28,025.8 (the 9 November high)." },
      { typ: "spadkowy", tekst: "Zamknięcie dnia poniżej 26 580,9 (minimum z 17 listopada) unieważnia scenariusz i oznacza nowe minimum od lipca.", tekst_en: "A daily close below 26,580.9 (the 17 November low) invalidates the setup and marks a new low since July." }
    ],
    tresc: [
      "Nasdaq 100 spadł we wtorek do 26 580,9, poniżej celu 26 887,7, więc poprzednia analiza spadkowa została rozliczona jako trafiona. W miesiąc indeks stracił około 8%.",
      "Wyniki Nvidii były wyraźnie lepsze od oczekiwań (przychód 115,8 mld USD, centra danych 107,6 mld, prognoza 130 mld), a jej akcje zyskiwały po sesji ponad 4%. Kontrakty na Nasdaq 100 rosną rano o ponad 1%; w Azji Kospi i Nikkei w górę, Hongkong w dół przez ograniczenia USA dla Chin.",
      "Opory to 27 621,6 i 28 025,8, wsparcie wtorkowe minimum 26 580,9. Średnia z 20 sesji jest przy 28 347, z 50 sesji przy 29 409."
    ],
    tresc_en: [
      "The Nasdaq 100 fell to 26,580.9 on Tuesday, below the 26,887.7 target, so the previous bearish analysis was settled as a hit. The index has lost about 8% in a month.",
      "Nvidia's results clearly beat expectations (revenue $115.8B, data centre $107.6B, outlook $130B), and its shares rose more than 4% after hours. Nasdaq 100 futures rise more than 1% this morning; in Asia the Kospi and Nikkei are up, Hong Kong down on US curbs on China.",
      "Resistance is at 27,621.6 and 28,025.8, support at Tuesday's low of 26,580.9. The 20-session average is near 28,347, the 50-session average near 29,409."
    ],
    zrodla: [
      { nazwa: "Trading Economics: US Stock Futures Rise After Nvidia Results (18 lis 2026)", url: "https://tradingeconomics.com/united-states/stock-market" },
      { nazwa: "NVIDIA: Financial Results for Third Quarter Fiscal 2027 (17 lis 2026)", url: "https://www.globenewswire.com/news-release/2026/11/17/3405200/0/en/nvidia-announces-financial-results-for-third-quarter-fiscal-2027.html" },
      { nazwa: "CNBC: świece dzienne Nasdaq 100 (maksima, minima i średnie z danych wykresów na stronie)", url: "https://www.cnbc.com/quotes/.NDX" }
    ]
  },
  {
    id: "2026-11-18-zloto", instrument: "xauusd", data: "2026-11-18", interwal: "D1",
    kierunek: "spadkowy", ai: true, szkic: true,
    tytul: "Złoto pod 3 800, celem 3 730", tytul_en: "Gold below $3,800, eyeing $3,730",
    lead: "Złoto spadło w środę rano do około 3 779 USD, najniżej od ponad roku. Dopóki cena jest pod 3 881, bazą jest zejście do dolnej granicy strefy wsparcia 3 730–3 760 wskazanej przez FXEmpire.",
    lead_en: "Gold fell to around $3,779 on Wednesday morning, the lowest in over a year. While the price stays below $3,881, a drop to the lower edge of the $3,730–3,760 support zone named by FXEmpire is the base case.",
    poziomy: { cena: 3778.98, opory: [3880.93, 4000], wsparcia: [3730, 3600] },
    wynik: { status: "trafiona", data: "2026-11-18", komentarz: "18 lis złoto spadło do 3 720,09 USD, poniżej celu S1 3 730, bez zamknięcia powyżej R1 3 880,93. Źródło ceny: świece dzienne CNBC.", komentarz_en: "On 18 Nov gold fell to $3,720.09, below the S1 target of $3,730, with no close above R1 $3,880.93. Price source: CNBC daily candles." },
    scenariusze: [
      { typ: "spadkowy", tekst: "Bazowo spadek do 3 730 USD (dolna granica strefy wsparcia według FXEmpire), a niżej do 3 600 (górna granica głównego celu 3 500–3 600).", tekst_en: "Base case: a drop to $3,730 (the lower edge of the support zone according to FXEmpire), and lower to $3,600 (the top of the $3,500–3,600 main target)." },
      { typ: "wzrostowy", tekst: "Zamknięcie dnia powyżej 3 880,93 USD (opór R1 według FXEmpire) unieważnia scenariusz i otwiera drogę do 4 000.", tekst_en: "A daily close above $3,880.93 (R1 resistance according to FXEmpire) invalidates the setup and opens the way to $4,000." }
    ],
    tresc: [
      "Złoto zamknęło wtorek na 3 848,57 USD, poniżej dolnej granicy zakresu 3 852,84, więc poprzednia analiza neutralna została rozliczona jako nietrafiona. W środę rano cena spadła o 1,8% do około 3 779 USD (Trading Economics).",
      "Na złoto naciskają najmocniejszy od kwietnia 2025 dolar, wysokie rentowności obligacji i oczekiwania podwyżek stóp Fed (około 96% szans na podwyżkę w grudniu). Musalem i Williams z Fed popierają dalsze zacieśnianie; wieczorem protokół z posiedzenia.",
      "Wsparcia to strefa 3 730–3 760 i 3 600, opory 3 880,93 i 4 000 (FXEmpire). Średnia z 20 dni jest przy 3 996."
    ],
    tresc_en: [
      "Gold closed Tuesday at $3,848.57, below the $3,852.84 lower bound, so the previous neutral analysis was settled as a miss. On Wednesday morning the price fell 1.8% to around $3,779 (Trading Economics).",
      "Gold is pressured by the strongest dollar since April 2025, high bond yields and expectations of Fed hikes (about a 96% chance of a December hike). The Fed's Musalem and Williams back further tightening; the meeting minutes are due tonight.",
      "Support is the $3,730–3,760 zone and $3,600, resistance $3,880.93 and $4,000 (FXEmpire). The 20-day average is near $3,996."
    ],
    zrodla: [
      { nazwa: "FXEmpire: Gold and Silver Price Forecast: Selloff Deepens Before Fed Minutes (18 lis 2026)", url: "https://www.fxempire.com/forecasts/article/gold-and-silver-price-forecast-selloff-deepens-before-fed-minutes-1645327" },
      { nazwa: "Trading Economics: złoto (18 lis 2026)", url: "https://tradingeconomics.com/commodity/gold" },
      { nazwa: "CNBC: świece dzienne złota (maksima, minima i średnie z danych wykresów na stronie)", url: "https://www.cnbc.com/quotes/XAU=" }
    ]
  },
  {
    id: "2026-11-18-dax", instrument: "dax", data: "2026-11-18", interwal: "D1",
    kierunek: "neutralny", ai: true, szkic: true,
    tytul: "DAX w zakresie 25 793–26 600", tytul_en: "DAX in a 25,793–26,600 range",
    lead: "DAX spadł we wtorek o 2,1% do 26 045, prawie do wsparcia 26 000. Po wynikach Nvidii nastroje się poprawiają, dlatego bazą jest ruch między minimum z 9 listopada przy 25 793 a oporem 26 600.",
    lead_en: "The DAX fell 2.1% on Tuesday to 26,045, almost to 26,000 support. Sentiment improves after Nvidia's results, so trading between the 9 November low near 25,793 and resistance at 26,600 is the base case.",
    poziomy: { cena: 26045.4, opory: [26600], wsparcia: [25793.1] },
    wynik: { status: "nietrafiona", data: "2026-11-18", komentarz: "18 lis DAX zamknął dzień na 25 736,2, poniżej dolnej granicy zakresu S1 25 793,1. Świeca dzienna zamknęła się poza zakresem S1–R1. Źródło ceny: świece dzienne CNBC.", komentarz_en: "On 18 Nov the DAX closed at 25,736.2, below the S1 lower bound of 25,793.1. The daily candle closed outside the S1–R1 range. Price source: CNBC daily candles." },
    scenariusze: [
      { typ: "neutralny", tekst: "Bazowo ruch w zakresie 25 793,1–26 600 przez najbliższe 10 sesji.", tekst_en: "Base case: trading within the 25,793.1–26,600 range over the next 10 sessions." },
      { typ: "spadkowy", tekst: "Zamknięcie dnia poniżej 25 793,1 (minimum z 9 listopada) unieważnia scenariusz i otwiera drogę do 25 617,5 (minimum z 6 listopada).", tekst_en: "A daily close below 25,793.1 (the 9 November low) invalidates the setup and opens the way to 25,617.5 (the 6 November low)." },
      { typ: "wzrostowy", tekst: "Zamknięcie dnia powyżej 26 600 (opór według ActionForex) unieważnia scenariusz i otwiera drogę do 27 001,7 (rekord z 12 listopada).", tekst_en: "A daily close above 26,600 (resistance according to ActionForex) invalidates the setup and opens the way to 27,001.7 (the 12 November record)." }
    ],
    tresc: [
      "DAX zamknął wtorek na 26 045,4, poniżej 26 491,8, więc poprzednia analiza wzrostowa została rozliczona jako nietrafiona. Spadek prowadziły Deutsche Bank (−5,9%) i SAP (−5,7%).",
      "Wyniki Nvidii lepsze od oczekiwań podniosły rano kontrakty w USA i giełdy w Japonii i Korei, co może wesprzeć spółki technologiczne w Europie. Wieczorem protokół Fed.",
      "Wsparcie 26 000 (ActionForex) jest tuż pod ceną, dlatego dolną granicą zakresu jest minimum z 9 listopada (25 793,1); górną granicą opór 26 600. Średnia z 20 sesji jest przy 26 032."
    ],
    tresc_en: [
      "The DAX closed Tuesday at 26,045.4, below 26,491.8, so the previous bullish analysis was settled as a miss. Deutsche Bank (−5.9%) and SAP (−5.7%) led the drop.",
      "Nvidia's better-than-expected results lifted US futures and Japanese and Korean stocks this morning, which may support European tech. The Fed minutes are due tonight.",
      "The 26,000 support (ActionForex) sits just below the price, so the range's lower bound is the 9 November low (25,793.1); the upper bound is resistance at 26,600. The 20-session average is near 26,032."
    ],
    zrodla: [
      { nazwa: "ActionForex: DAX Index Wave Analysis (6 lis 2026)", url: "https://www.actionforex.com/contributors/technical-analysis/659983-dax-index-wave-analysis-7/" },
      { nazwa: "Trading Economics: DAX (17 lis 2026)", url: "https://tradingeconomics.com/germany/stock-market" },
      { nazwa: "CNBC: świece dzienne DAX (maksima, minima i średnie z danych wykresów na stronie)", url: "https://www.cnbc.com/quotes/.GDAXI" }
    ]
  },
  {
    id: "2026-11-17-sp500", instrument: "sp500", data: "2026-11-17", interwal: "D1",
    kierunek: "spadkowy", ai: true, szkic: true,
    tytul: "S&P 500 pod 7 500, celem 7 350", tytul_en: "S&P 500 below 7,500, eyeing 7,350",
    lead: "S&P 500 spadł w poniedziałek o 1,9%, trzecią sesję z rzędu, i zamknął się na 7 417. Dopóki indeks jest pod 7 502, bazą jest zejście do minimum z 5 listopada przy 7 350, tuż nad średnią z 200 dni.",
    lead_en: "The S&P 500 fell 1.9% on Monday, a third straight loss, and closed at 7,417. While the index stays below 7,502, a drop to the 5 November low near 7,350, just above the 200-day average, is the base case.",
    poziomy: { cena: 7400.89, opory: [7501.56, 7597.44], wsparcia: [7350.35, 7342.71] },
    wynik: { status: "trafiona", data: "2026-11-17", komentarz: "17 lis S&P 500 spadł do 7 288,34, poniżej celu S1 7 350,35, bez zamknięcia powyżej R1 7 501,56. Źródło ceny: świece dzienne CNBC.", komentarz_en: "On 17 Nov the S&P 500 fell to 7,288.34, below the S1 target of 7,350.35, with no close above R1 7,501.56. Price source: CNBC daily candles." },
    scenariusze: [
      { typ: "spadkowy", tekst: "Bazowo spadek do 7 350,35 (minimum z 5 listopada), a niżej do 7 342,71 (średnia z 200 dni według FXEmpire).", tekst_en: "Base case: a drop to 7,350.35 (the 5 November low), and lower to 7,342.71 (the 200-day average according to FXEmpire)." },
      { typ: "wzrostowy", tekst: "Zamknięcie dnia powyżej 7 501,56 (poziom 50% według FXEmpire) unieważnia scenariusz i otwiera drogę do 7 597.", tekst_en: "A daily close above 7,501.56 (the 50% level according to FXEmpire) invalidates the setup and opens the way to 7,597." }
    ],
    tresc: [
      "S&P 500 zamknął poniedziałek na 7 416,59, poniżej 7 422,24, więc poprzednia analiza wzrostowa została rozliczona jako nietrafiona. Spadek prowadziły spółki półprzewodnikowe: Nvidia −4%, Micron −7,6%, AMD −5,6%.",
      "Dziś po sesji wyniki Nvidii, pierwsze po rezygnacji prezesa Jensena Huanga; na rynki działają też nowe ograniczenia USA dla zdalnego dostępu Chin do zaawansowanych chipów. Kontrakty rano są mieszane.",
      "Wsparcia to 7 350,35 i średnia z 200 dni przy 7 342,71, opory 7 501,56 i strefa 7 597–7 656 (FXEmpire). Średnie z 20 i 50 sesji są nad ceną."
    ],
    tresc_en: [
      "The S&P 500 closed Monday at 7,416.59, below 7,422.24, so the previous bullish analysis was settled as a miss. Chipmakers led the drop: Nvidia −4%, Micron −7.6%, AMD −5.6%.",
      "Nvidia reports after today's close, its first results since CEO Jensen Huang's resignation; new US limits on China's remote access to advanced chips also weigh. Futures are mixed this morning.",
      "Support is at 7,350.35 and the 200-day average near 7,342.71, resistance at 7,501.56 and the 7,597–7,656 zone (FXEmpire). The 20- and 50-session averages are above the price."
    ],
    zrodla: [
      { nazwa: "FXEmpire: S&P500: Nvidia Sell-Off Drags Index Toward 200-Day Moving Average (16 lis 2026)", url: "https://www.fxempire.com/forecasts/article/sp500-nvidia-sell-off-drags-index-toward-200-day-moving-average-1645014" },
      { nazwa: "Trading Economics: US Stock Futures Mixed Ahead of Nvidia Earnings (17 lis 2026)", url: "https://tradingeconomics.com/united-states/stock-market" },
      { nazwa: "CNBC: świece dzienne S&P 500 (maksima i minima z danych wykresów na stronie)", url: "https://www.cnbc.com/quotes/.SPX" }
    ]
  },
  {
    id: "2026-11-17-nasdaq", instrument: "nasdaq", data: "2026-11-17", interwal: "D1",
    kierunek: "spadkowy", ai: true, szkic: true,
    tytul: "Nasdaq 100 pod 28 000, celem 26 888", tytul_en: "Nasdaq 100 below 28,000, eyeing 26,888",
    lead: "Nasdaq 100 stracił w poniedziałek 2,7% i zamknął się na 27 197. Dopóki indeks jest pod maksimum z 9 listopada przy 28 026, bazą jest zejście do minimum z 6 listopada przy 26 888.",
    lead_en: "The Nasdaq 100 lost 2.7% on Monday and closed at 27,197. While the index stays below the 9 November high near 28,026, a drop to the 6 November low near 26,888 is the base case.",
    poziomy: { cena: 27183.67, opory: [28025.8, 28548.5], wsparcia: [26887.7, 26606.4] },
    wynik: { status: "trafiona", data: "2026-11-17", komentarz: "17 lis Nasdaq 100 spadł do 26 580,9, poniżej celu S1 26 887,7, bez zamknięcia powyżej R1 28 025,8. Źródło ceny: świece dzienne CNBC.", komentarz_en: "On 17 Nov the Nasdaq 100 fell to 26,580.9, below the S1 target of 26,887.7, with no close above R1 28,025.8. Price source: CNBC daily candles." },
    scenariusze: [
      { typ: "spadkowy", tekst: "Bazowo spadek do 26 887,7 (minimum z 6 listopada), a niżej do 26 606,4 (minimum z 5 listopada).", tekst_en: "Base case: a drop to 26,887.7 (the 6 November low), and lower to 26,606.4 (the 5 November low)." },
      { typ: "wzrostowy", tekst: "Zamknięcie dnia powyżej 28 025,8 (maksimum z 9 listopada) unieważnia scenariusz i otwiera drogę do 28 548,5 (maksimum z 12 listopada).", tekst_en: "A daily close above 28,025.8 (the 9 November high) invalidates the setup and opens the way to 28,548.5 (the 12 November high)." }
    ],
    tresc: [
      "Nasdaq 100 zamknął poniedziałek na 27 197,2, poniżej dolnej granicy zakresu 27 421,2, więc poprzednia analiza neutralna została rozliczona jako nietrafiona. W miesiąc indeks stracił około 8%.",
      "Dziś po sesji wyniki Nvidii; analitycy oczekują około 109 mld USD przychodu. Spółki AI tracą też przez nowe ograniczenia USA dla Chin. Rano kontrakty na Nasdaq 100 lekko rosną, a giełdy w Azji spadają o około 1%.",
      "Opory to 28 025,8 i 28 548,5, wsparcia listopadowe minima 26 887,7 i 26 606,4. Średnia z 20 sesji jest przy 28 472, z 50 sesji przy 29 459."
    ],
    tresc_en: [
      "The Nasdaq 100 closed Monday at 27,197.2, below the 27,421.2 lower bound, so the previous neutral analysis was settled as a miss. The index has lost about 8% in a month.",
      "Nvidia reports after today's close; analysts expect revenue of about $109B. AI stocks also fall on new US limits for China. This morning Nasdaq 100 futures edge higher while Asian markets fall about 1%.",
      "Resistance is at 28,025.8 and 28,548.5, support at the November lows of 26,887.7 and 26,606.4. The 20-session average is near 28,472, the 50-session average near 29,459."
    ],
    zrodla: [
      { nazwa: "Trading Economics: US Stock Futures Mixed Ahead of Nvidia Earnings (17 lis 2026)", url: "https://tradingeconomics.com/united-states/stock-market" },
      { nazwa: "CNBC: świece dzienne Nasdaq 100 (maksima, minima i średnie z danych wykresów na stronie)", url: "https://www.cnbc.com/quotes/.NDX" },
      { nazwa: "News4JAX / AP: Asian shares decline following stocks tumbled on Wall Street (17 lis 2026)", url: "https://www.news4jax.com/business/2026/11/17/asian-shares-decline-following-stocks-tumbled-on-wall-street/" }
    ]
  },
  {
    id: "2026-11-17-gbpusd", instrument: "gbpusd", data: "2026-11-17", interwal: "D1",
    kierunek: "spadkowy", ai: true, szkic: true,
    tytul: "GBP/USD pod 1,33, celem 1,3132", tytul_en: "GBP/USD below 1.33, eyeing 1.3132",
    lead: "GBP/USD spadł w poniedziałek do 1,3174, najniżej od czerwca. Dopóki kurs jest pod maksimum z 12 listopada przy 1,3304, bazą jest zejście do minimum z 14 października przy 1,3132.",
    lead_en: "GBP/USD fell to 1.3174 on Monday, the lowest since June. While the pair stays below the 12 November high near 1.3304, a drop to the 14 October low near 1.3132 is the base case.",
    poziomy: { cena: 1.3194, opory: [1.3304, 1.3385], wsparcia: [1.3132] },
    wynik: { status: "trafiona", data: "2026-11-18", komentarz: "18 lis GBP/USD spadł do 1,3132 i dotknął celu S1 1,3132, bez zamknięcia powyżej R1 1,3304. Źródło ceny: świece dzienne CNBC.", komentarz_en: "On 18 Nov GBP/USD fell to 1.3132, touching the S1 target of 1.3132, with no close above R1 1.3304. Price source: CNBC daily candles." },
    scenariusze: [
      { typ: "spadkowy", tekst: "Bazowo spadek do 1,3132 (minimum z 14 października).", tekst_en: "Base case: a drop to 1.3132 (the 14 October low)." },
      { typ: "wzrostowy", tekst: "Zamknięcie dnia powyżej 1,3304 (maksimum z 12 listopada) unieważnia scenariusz i otwiera drogę do 1,3385 (maksimum z 11 listopada).", tekst_en: "A daily close above 1.3304 (the 12 November high) invalidates the setup and opens the way to 1.3385 (the 11 November high)." }
    ],
    tresc: [
      "GBP/USD spadł w poniedziałek do 1,3174, poniżej celu 1,3177, więc poprzednia analiza spadkowa została rozliczona jako trafiona. Rano kurs jest przy 1,3194 (Trading Economics).",
      "Dolar trzyma się najwyżej od prawie 20 miesięcy (indeks około 103,5) po wysokiej inflacji w USA i jastrzębich wypowiedziach członków Fed, m.in. Beth Hammack. Rynek wycenia ponad 90% szans na grudniową podwyżkę stóp.",
      "Wsparciem jest minimum z 14 października (1,3132), oporami 1,3304 i 1,3385. Dziś o 14:30 sprzedaż detaliczna w USA, w środę protokół Fed."
    ],
    tresc_en: [
      "GBP/USD fell to 1.3174 on Monday, below the 1.3177 target, so the previous bearish analysis was settled as a hit. This morning the pair is near 1.3194 (Trading Economics).",
      "The dollar holds at its highest in almost 20 months (index around 103.5) after high US inflation and hawkish remarks from Fed officials, including Beth Hammack. Markets price more than a 90% chance of a December hike.",
      "Support is the 14 October low (1.3132), resistance 1.3304 and 1.3385. US retail sales are due today at 14:30, the Fed minutes on Wednesday."
    ],
    zrodla: [
      { nazwa: "Trading Economics: dolar i kursy walut (17 lis 2026)", url: "https://tradingeconomics.com/united-states/currency" },
      { nazwa: "CNBC: świece dzienne GBP/USD (maksima i minima z danych wykresów na stronie)", url: "https://www.cnbc.com/quotes/GBP=" }
    ]
  },
  {
    id: "2026-11-17-usdpln", instrument: "usdpln", data: "2026-11-17", interwal: "D1",
    kierunek: "wzrostowy", ai: true, szkic: true,
    tytul: "USD/PLN nad 4,00, celem 4,08", tytul_en: "USD/PLN above 4.00, eyeing 4.08",
    lead: "Dolar przekroczył w poniedziałek 4,00 zł, po raz pierwszy od marca 2025, i zamknął się na 4,0002. Dopóki kurs jest nad piątkowym minimum 3,9775, bazą jest dalszy wzrost w stronę 4,08 zł.",
    lead_en: "The dollar rose above 4.00 zlotys on Monday for the first time since March 2025 and closed at 4.0002. While the rate stays above Friday's low of 3.9775, a further rise towards 4.08 is the base case.",
    poziomy: { cena: 4.0002, opory: [4.08], wsparcia: [3.9775, 3.9621] },
    wynik: { status: "trafiona", data: "2026-11-24", komentarz: "23 lis USD/PLN doszedł do 4,0864, powyżej celu R1 4,08, bez zamknięcia poniżej S1 3,9775. Źródło ceny: świece dzienne CNBC.", komentarz_en: "On 23 Nov USD/PLN reached 4.0864, above the R1 target of 4.08, with no close below S1 3.9775. Price source: CNBC daily candles." },
    scenariusze: [
      { typ: "wzrostowy", tekst: "Bazowo wzrost do 4,08 zł; według wyliczenia MyBank taki kurs odpowiada spadkowi EUR/USD do 1,08 przy niezmienionym EUR/PLN.", tekst_en: "Base case: a rise to 4.08 zlotys; according to MyBank's calculation that rate matches EUR/USD falling to 1.08 with EUR/PLN unchanged." },
      { typ: "spadkowy", tekst: "Zamknięcie dnia poniżej 3,9775 (minimum z 13 listopada) unieważnia scenariusz i otwiera drogę do 3,9621 (minimum z 12 listopada).", tekst_en: "A daily close below 3.9775 (the 13 November low) invalidates the setup and opens the way to 3.9621 (the 12 November low)." }
    ],
    tresc: [
      "USD/PLN wzrósł w poniedziałek do 4,0055, powyżej celu 4,00, więc poprzednia analiza wzrostowa została rozliczona jako trafiona. Średni kurs NBP z 16 listopada to 4,0007 zł. Świeże notowanie z wtorku rano nie było dostępne, dlatego analiza wychodzi od poniedziałkowego zamknięcia (CNBC).",
      "Złoty słabnie, bo dolar jest najmocniejszy od prawie 20 miesięcy, a rynek oczekuje grudniowej podwyżki stóp Fed. Nad ceną nie ma w danych wykresu wyższych poziomów, dlatego cel to wyliczenie MyBank, a nie poziom techniczny.",
      "Wsparcia to minima z 13 i 12 listopada: 3,9775 i 3,9621. Średnia z 20 sesji jest przy 3,9363."
    ],
    tresc_en: [
      "USD/PLN rose to 4.0055 on Monday, above the 4.00 target, so the previous bullish analysis was settled as a hit. The NBP average rate on 16 November was 4.0007 zlotys. No fresh Tuesday-morning quote was available, so the analysis starts from Monday's close (CNBC).",
      "The zloty weakens as the dollar is the strongest in almost 20 months and markets expect a December Fed hike. There are no higher levels in the chart data above the price, so the target is MyBank's calculation rather than a technical level.",
      "Support is the 13 and 12 November lows: 3.9775 and 3.9621. The 20-session average is near 3.9363."
    ],
    zrodla: [
      { nazwa: "MyBank: Dolar ponad 4 zł. Fed wspiera USD (16 lis 2026)", url: "https://mybank.pl/news/35898-dolar-ponad-4-zl-fed-wspiera-usd-zloty-czeka-na-dane-o-inflacji.html" },
      { nazwa: "Bankier.pl: Dolar już po 4 zł i jest najdroższy od 19 miesięcy", url: "https://www.bankier.pl/wiadomosc/Dolar-juz-po-4-zl-i-jest-najdrozszy-od-19-miesiecy-Euro-tez-slabnie-wobec-amerykanskiej-waluty-9229240.html" },
      { nazwa: "CNBC: świece dzienne USD/PLN (maksima, minima i średnie z danych wykresów na stronie)", url: "https://www.cnbc.com/quotes/PLN=" }
    ]
  },
  {
    id: "2026-11-16-eurusd", instrument: "eurusd", data: "2026-11-16", interwal: "D1",
    kierunek: "spadkowy", ai: true, szkic: true,
    tytul: "EUR/USD pod 1,1044, celem 1,0950", tytul_en: "EUR/USD below 1.1044, eyeing 1.0950",
    lead: "EUR/USD zamknął piątek na 1,1021, poniżej wsparcia 1,1044, i w poniedziałek rano jest przy 1,1018. Dopóki kurs jest pod 1,1140, bazą jest zejście do 1,0950, celu wskazanego przez RoboForex.",
    lead_en: "EUR/USD closed Friday at 1.1021, below 1.1044 support, and is near 1.1018 on Monday morning. While the pair stays below 1.1140, a drop to 1.0950, the target named by RoboForex, is the base case.",
    poziomy: { cena: 1.1018, opory: [1.114, 1.12], wsparcia: [1.095] },
    wynik: { status: "trafiona", data: "2026-11-24", komentarz: "23 lis EUR/USD spadł do 1,0880, poniżej celu S1 1,0950, bez zamknięcia powyżej R1 1,1140. Źródło ceny: świece dzienne CNBC.", komentarz_en: "On 23 Nov EUR/USD fell to 1.0880, below the S1 target of 1.0950, with no close above R1 1.1140. Price source: CNBC daily candles." },
    scenariusze: [
      { typ: "spadkowy", tekst: "Bazowo spadek do 1,0950 (cel RoboForex po przełamaniu 1,1044), po drodze test psychologicznego poziomu 1,1000.", tekst_en: "Base case: a drop to 1.0950 (RoboForex's target after the 1.1044 break), with a test of the psychological 1.1000 on the way." },
      { typ: "wzrostowy", tekst: "Zamknięcie dnia powyżej 1,1140 (najbliższy opór według RoboForex) unieważnia scenariusz i otwiera drogę do 1,1200.", tekst_en: "A daily close above 1.1140 (the nearest resistance according to RoboForex) invalidates the setup and opens the way to 1.1200." }
    ],
    tresc: [
      "EUR/USD zamknął piątek na 1,1021, poniżej dolnej granicy zakresu 1,1044, więc poprzednia analiza neutralna została rozliczona jako nietrafiona. To najniższy kurs w danych wykresu od maja.",
      "Dolar trzyma się najwyżej od kwietnia 2025 (indeks około 103,4). Rynek wycenia około 92% szans na grudniową podwyżkę stóp Fed o 25 pb i 8% na 50 pb; w tym tygodniu przemówienie prezesa Fed Kevina Warsha i protokół z październikowego posiedzenia (środa).",
      "Wsparcia to 1,1000 i 1,0950, opory 1,1140 i 1,1200 (RoboForex). Średnia z 20 sesji jest przy 1,1170, z 50 sesji przy 1,1293."
    ],
    tresc_en: [
      "EUR/USD closed Friday at 1.1021, below the 1.1044 lower bound, so the previous neutral analysis was settled as a miss. That is the lowest in the chart data since May.",
      "The dollar holds at its highest since April 2025 (index around 103.4). Markets price about a 92% chance of a 25 bp Fed hike in December and 8% for 50 bp; this week brings a speech by Fed Chair Kevin Warsh and the minutes of the October meeting (Wednesday).",
      "Support is at 1.1000 and 1.0950, resistance at 1.1140 and 1.1200 (RoboForex). The 20-session average is near 1.1170, the 50-session average near 1.1293."
    ],
    zrodla: [
      { nazwa: "RoboForex: EUR/USD, poziomy na 16–20 lis 2026", url: "https://roboforex.com/beginners/analytics/forex-forecast/currencies/eur-usd-weekly-forecast-2026-11-13/" },
      { nazwa: "Trading Economics: Dollar Holds Near 19-Month High (16 lis 2026)", url: "https://tradingeconomics.com/united-states/currency" },
      { nazwa: "CNBC: świece dzienne EUR/USD (maksima, minima i średnie z danych wykresów na stronie)", url: "https://www.cnbc.com/quotes/EUR=" }
    ]
  },
  {
    id: "2026-11-16-srebro", instrument: "xagusd", data: "2026-11-16", interwal: "D1",
    kierunek: "spadkowy", ai: true, szkic: true,
    tytul: "Srebro na minimum roku, celem 45", tytul_en: "Silver at a yearly low, eyeing $45",
    lead: "Srebro spadło w poniedziałek rano do około 47,5 USD, najniżej w tym roku. Dopóki cena jest pod 50,43, bazą jest zejście do długoterminowego wsparcia przy 45 USD, wskazanego przez FXEmpire.",
    lead_en: "Silver fell to around $47.5 on Monday morning, the lowest this year. While the price stays below $50.43, a drop to long-term support at $45, named by FXEmpire, is the base case.",
    poziomy: { cena: 47.57, opory: [50.43, 51.955], wsparcia: [45] },
    wynik: { status: "trafiona", data: "2026-11-18", komentarz: "18 lis srebro spadło do 44,74 USD, poniżej celu S1 45, bez zamknięcia powyżej R1 50,43. Źródło ceny: świece dzienne CNBC.", komentarz_en: "On 18 Nov silver fell to $44.74, below the S1 target of $45, with no close above R1 $50.43. Price source: CNBC daily candles." },
    scenariusze: [
      { typ: "spadkowy", tekst: "Bazowo spadek do 45 USD (długoterminowe wsparcie według FXEmpire).", tekst_en: "Base case: a drop to $45 (long-term support according to FXEmpire)." },
      { typ: "wzrostowy", tekst: "Zamknięcie dnia powyżej 50,43 USD (9-okresowa średnia wykładnicza według FXStreet) unieważnia scenariusz i otwiera drogę do 51,96 (maksimum z 12 listopada).", tekst_en: "A daily close above $50.43 (the 9-period EMA according to FXStreet) invalidates the setup and opens the way to $51.96 (the 12 November high)." }
    ],
    tresc: [
      "Srebro spadło w piątek do 48,47 USD, poniżej celu 48,53, więc poprzednia analiza spadkowa została rozliczona jako trafiona. W poniedziałek rano cena zeszła do 47,57 USD (Trading Economics), a minimum roku według FXStreet to 47,34.",
      "Metale tracą przez mocnego dolara, wysokie rentowności obligacji i zakłady na szybsze podwyżki stóp Fed. RSI z 14 dni jest przy 30, co oznacza mocne wyprzedanie, ale bez sygnału odwrotu.",
      "Najbliższy opór to 50,43 (średnia wykładnicza), wyżej 51,96; wsparcie 45 USD. Jutro sprzedaż detaliczna w USA, w środę protokół Fed."
    ],
    tresc_en: [
      "Silver fell to $48.47 on Friday, below the $48.53 target, so the previous bearish analysis was settled as a hit. On Monday morning the price dropped to $47.57 (Trading Economics), and the yearly low according to FXStreet is $47.34.",
      "Metals fall on the strong dollar, high bond yields and bets on faster Fed hikes. The 14-day RSI is near 30, deeply oversold but with no reversal signal.",
      "The nearest resistance is $50.43 (the exponential average), then $51.96; support is $45. US retail sales are due tomorrow, Fed minutes on Wednesday."
    ],
    zrodla: [
      { nazwa: "FXEmpire: Silver Price Forecast: Tech Sell-Off Raises Risk of a Drop to $45", url: "https://www.fxempire.com/forecasts/article/silver-price-forecast-tech-sell-off-raises-risk-of-a-drop-to-45-1641801" },
      { nazwa: "FXStreet (Mitrade): XAG/USD hits yearly lows below $47.50 (16 lis 2026)", url: "https://www.mitrade.com/insights/commodity-analysis/metal/fxstreet-XAGUSDXAUUSDUSDOLLARF-202611161345" },
      { nazwa: "Trading Economics: złoto i srebro (16 lis 2026)", url: "https://tradingeconomics.com/commodity/gold" }
    ]
  },
  {
    id: "2026-11-16-bitcoin", instrument: "btcusd", data: "2026-11-16", interwal: "D1",
    kierunek: "spadkowy", ai: true, szkic: true,
    tytul: "Bitcoin pod 68 380, celem 61 946", tytul_en: "Bitcoin below $68,380, eyeing $61,946",
    lead: "Bitcoin spadł w weekend do 61 946 USD i w poniedziałek rano jest przy 64 580. Dopóki cena jest pod sobotnim maksimum 68 380, bazą jest powrót do niedzielnego minimum przy 61 946.",
    lead_en: "Bitcoin fell to $61,946 over the weekend and is near $64,580 on Monday morning. While the price stays below Saturday's high of $68,380, a return to Sunday's low near $61,946 is the base case.",
    poziomy: { cena: 64580, opory: [68380, 71429.5], wsparcia: [61946.2, 61750.9] },
    wynik: { status: "trafiona", data: "2026-11-19", komentarz: "19 lis bitcoin spadł do 61 350 USD, poniżej celu S1 61 946,2, bez zamknięcia powyżej R1 68 380. Źródło ceny: świece dzienne Coinbase.", komentarz_en: "On 19 Nov bitcoin fell to $61,350, below the S1 target of $61,946.2, with no close above R1 $68,380. Price source: Coinbase daily candles." },
    scenariusze: [
      { typ: "spadkowy", tekst: "Bazowo spadek do 61 946 USD (minimum z 15 listopada), a niżej do 61 751 (minimum z 13 lipca).", tekst_en: "Base case: a drop to $61,946 (the 15 November low), and lower to $61,751 (the 13 July low)." },
      { typ: "wzrostowy", tekst: "Zamknięcie dnia powyżej 68 380 USD (maksimum z 14 listopada) unieważnia scenariusz i otwiera drogę do 71 430 (maksimum z 13 listopada).", tekst_en: "A daily close above $68,380 (the 14 November high) invalidates the setup and opens the way to $71,430 (the 13 November high)." }
    ],
    tresc: [
      "Bitcoin spadł w sobotę do 63 270 USD, poniżej celu 64 112, więc poprzednia analiza spadkowa została rozliczona jako trafiona. W niedzielę cena zeszła do 61 946, najniżej od lipca (świece Coinbase).",
      "Kryptowaluty tracą razem ze spółkami AI przed wynikami Nvidii (wtorek po sesji) i przy najmocniejszym od kwietnia 2025 dolarze. Od 4 listopada bitcoin stracił około 20%.",
      "Opory to 68 380 i 71 430, wsparcia 61 946 i lipcowe minimum 61 751. Średnia z 20 dni jest przy 74 250."
    ],
    tresc_en: [
      "Bitcoin fell to $63,270 on Saturday, below the $64,112 target, so the previous bearish analysis was settled as a hit. On Sunday the price dropped to $61,946, the lowest since July (Coinbase candles).",
      "Crypto falls along with AI stocks ahead of Nvidia's results (Tuesday after the close) and with the strongest dollar since April 2025. Since 4 November bitcoin has lost about 20%.",
      "Resistance is at $68,380 and $71,430, support at $61,946 and the July low of $61,751. The 20-day average is near $74,250."
    ],
    zrodla: [
      { nazwa: "Coinbase: świece dzienne BTC/USD (maksima i minima z danych wykresów na stronie)", url: "https://www.coinbase.com/price/bitcoin" },
      { nazwa: "Gemini: notowanie BTC/USD (16 lis 2026)", url: "https://www.gemini.com/prices/bitcoin" }
    ]
  },
  {
    id: "2026-11-16-usdpln", instrument: "usdpln", data: "2026-11-16", interwal: "D1",
    kierunek: "wzrostowy", ai: true, szkic: true,
    tytul: "USD/PLN przy 3,99, celem 4,00", tytul_en: "USD/PLN near 3.99, eyeing 4.00",
    lead: "Dolar zamknął piątek na 3,9931 zł, najwyżej w danych wykresu od maja. Dopóki kurs jest nad czwartkowym minimum 3,9621, bazą jest test poziomu 4,00 zł, o którym piszą Comparic i Bithub.",
    lead_en: "The dollar closed Friday at 3.9931 zlotys, the highest in the chart data since May. While the rate stays above Thursday's low of 3.9621, a test of the 4.00 level, discussed by Comparic and Bithub, is the base case.",
    poziomy: { cena: 3.9931, opory: [4.0], wsparcia: [3.9621, 3.9308] },
    wynik: { status: "trafiona", data: "2026-11-16", komentarz: "16 lis USD/PLN wzrósł do 4,0055, powyżej celu R1 4,00, bez zamknięcia poniżej S1 3,9621. Źródło ceny: świece dzienne CNBC.", komentarz_en: "On 16 Nov USD/PLN rose to 4.0055, above the R1 target of 4.00, with no close below S1 3.9621. Price source: CNBC daily candles." },
    scenariusze: [
      { typ: "wzrostowy", tekst: "Bazowo wzrost do 4,00 zł (poziom psychologiczny wskazywany w komentarzach rynkowych).", tekst_en: "Base case: a rise to 4.00 zlotys (the psychological level cited in market commentary)." },
      { typ: "spadkowy", tekst: "Zamknięcie dnia poniżej 3,9621 (minimum z 12 listopada) unieważnia scenariusz i otwiera drogę do 3,9308 (minimum z 11 listopada).", tekst_en: "A daily close below 3.9621 (the 12 November low) invalidates the setup and opens the way to 3.9308 (the 11 November low)." }
    ],
    tresc: [
      "USD/PLN zamknął piątek na 3,9931, powyżej górnej granicy zakresu 3,9833, więc poprzednia analiza neutralna została rozliczona jako nietrafiona. Świeże notowanie z poniedziałku rano nie było dostępne, dlatego analiza wychodzi od piątkowego zamknięcia (CNBC).",
      "Złoty traci, bo dolar jest najmocniejszy od kwietnia 2025, a rynek oczekuje grudniowej podwyżki stóp Fed; stopy w USA są już wyższe niż w Polsce.",
      "Oporem jest 4,00 zł, wsparciami minima z 12 i 11 listopada: 3,9621 i 3,9308. Średnia z 20 sesji jest przy 3,9311."
    ],
    tresc_en: [
      "USD/PLN closed Friday at 3.9931, above the 3.9833 upper bound, so the previous neutral analysis was settled as a miss. No fresh Monday-morning quote was available, so the analysis starts from Friday's close (CNBC).",
      "The zloty weakens as the dollar is the strongest since April 2025 and markets expect a December Fed hike; US rates are already higher than Poland's.",
      "Resistance is 4.00 zlotys, support the 12 and 11 November lows: 3.9621 and 3.9308. The 20-session average is near 3.9311."
    ],
    zrodla: [
      { nazwa: "Comparic: Kurs USD/PLN wystrzelił do 3,98. Dlaczego Fed może wysłać dolara powyżej 4,00 PLN", url: "https://comparic.pl/kurs-usd-pln-wystrzelil-do-398-dlaczego-fed-moze-wyslac-dolara-powyzej-400-pln/" },
      { nazwa: "Bithub: Kurs dolara o krok od 4 zł. Stopy w USA już wyższe niż w Polsce", url: "https://bithub.pl/gieldy/kurs-dolara-o-krok-od-4-zl-stopy-w-usa-juz-wyzsze-niz-w-polsce/" },
      { nazwa: "CNBC: świece dzienne USD/PLN (maksima, minima i średnie z danych wykresów na stronie)", url: "https://www.cnbc.com/quotes/PLN=" }
    ]
  },
  {
    id: "2026-11-13-zloto", instrument: "xauusd", data: "2026-11-13", interwal: "D1",
    kierunek: "neutralny", ai: true, szkic: true,
    tytul: "Złoto w zakresie 3 853–3 999", tytul_en: "Gold in a $3,853–3,999 range",
    lead: "Złoto spadło w czwartek do 3 853 USD i w piątek rano odbija do około 3 895. Po spadku o ponad 6% w tydzień bazą jest ruch między czwartkowym minimum 3 853 a maksimum 3 999.",
    lead_en: "Gold fell to $3,853 on Thursday and rebounds to around $3,895 on Friday morning. After a drop of more than 6% in a week, trading between Thursday's low of $3,853 and high of $3,999 is the base case.",
    poziomy: { cena: 3895.34, opory: [3998.91], wsparcia: [3852.84] },
    wynik: { status: "nietrafiona", data: "2026-11-17", komentarz: "17 lis złoto zamknęło dzień na 3 848,57 USD, poniżej dolnej granicy zakresu S1 3 852,84. Świeca dzienna zamknęła się poza zakresem S1–R1. Źródło ceny: świece dzienne CNBC.", komentarz_en: "On 17 Nov gold closed at $3,848.57, below the S1 lower bound of $3,852.84. The daily candle closed outside the S1–R1 range. Price source: CNBC daily candles." },
    scenariusze: [
      { typ: "neutralny", tekst: "Bazowo ruch w zakresie 3 852,84–3 998,91 USD przez najbliższe 10 sesji.", tekst_en: "Base case: trading within the $3,852.84–3,998.91 range over the next 10 sessions." },
      { typ: "spadkowy", tekst: "Zamknięcie dnia poniżej 3 852,84 USD unieważnia scenariusz i oznacza nowe minimum od maja w danych wykresu.", tekst_en: "A daily close below $3,852.84 invalidates the setup and marks a new low since May in the chart data." },
      { typ: "wzrostowy", tekst: "Zamknięcie dnia powyżej 3 998,91 USD unieważnia scenariusz i otwiera drogę do 4 065,58 (maksimum z 11 listopada).", tekst_en: "A daily close above $3,998.91 invalidates the setup and opens the way to $4,065.58 (the 11 November high)." }
    ],
    tresc: [
      "Złoto spadło w czwartek do 3 852,84 USD, poniżej celu 3 886, więc poprzednia analiza spadkowa została rozliczona jako trafiona. W piątek rano odbija do około 3 895 USD (+0,5% według Trading Economics), ale zmierza do mocnego spadku w skali tygodnia.",
      "Na złoto naciskają najmocniejszy od kwietnia 2025 dolar, rosnące rentowności obligacji i zakłady na kolejne podwyżki stóp Fed. Średnie z 20 i 50 dni są wyraźnie nad ceną.",
      "Dziś o 14:30 ceny producentów PPI w USA. Granice zakresu to czwartkowe minimum 3 852,84 i maksimum 3 998,91; wyżej opór 4 065,58."
    ],
    tresc_en: [
      "Gold fell to $3,852.84 on Thursday, below the $3,886 target, so the previous bearish analysis was settled as a hit. On Friday morning it rebounds to around $3,895 (+0.5% according to Trading Economics), but is heading for a sharp weekly loss.",
      "Gold is pressured by the strongest dollar since April 2025, rising bond yields and bets on further Fed hikes. The 20- and 50-day averages are well above the price.",
      "US producer prices (PPI) are due today at 14:30. The range bounds are Thursday's low of $3,852.84 and high of $3,998.91; resistance above is $4,065.58."
    ],
    zrodla: [
      { nazwa: "Trading Economics: Gold Set for Weekly Drop; srebro (13 lis 2026)", url: "https://tradingeconomics.com/commodity/gold" },
      { nazwa: "CNBC: świece dzienne złota (maksima i minima z danych wykresów na stronie)", url: "https://www.cnbc.com/quotes/XAU=" }
    ]
  },
  {
    id: "2026-11-13-eurusd", instrument: "eurusd", data: "2026-11-13", interwal: "D1",
    kierunek: "neutralny", ai: true, szkic: true,
    tytul: "EUR/USD w zakresie 1,1044–1,1170", tytul_en: "EUR/USD in a 1.1044–1.1170 range",
    lead: "EUR/USD spadł w czwartek do 1,1044, najniżej w danych wykresu od maja, i w piątek rano jest przy 1,1059. Bazą jest ruch między czwartkowym minimum 1,1044 a środowym maksimum 1,1170.",
    lead_en: "EUR/USD fell to 1.1044 on Thursday, the lowest in the chart data since May, and is near 1.1059 on Friday morning. Trading between Thursday's low of 1.1044 and Wednesday's high of 1.1170 is the base case.",
    poziomy: { cena: 1.1059, opory: [1.117], wsparcia: [1.1044] },
    wynik: { status: "nietrafiona", data: "2026-11-13", komentarz: "13 lis EUR/USD zamknął dzień na 1,1021, poniżej dolnej granicy zakresu S1 1,1044. Świeca dzienna zamknęła się poza zakresem S1–R1. Źródło ceny: świece dzienne CNBC.", komentarz_en: "On 13 Nov EUR/USD closed at 1.1021, below the S1 lower bound of 1.1044. The daily candle closed outside the S1–R1 range. Price source: CNBC daily candles." },
    scenariusze: [
      { typ: "neutralny", tekst: "Bazowo ruch w zakresie 1,1044–1,1170 przez najbliższe 10 sesji.", tekst_en: "Base case: trading within the 1.1044–1.1170 range over the next 10 sessions." },
      { typ: "spadkowy", tekst: "Zamknięcie dnia poniżej 1,1044 unieważnia scenariusz i oznacza nowe minimum od maja w danych wykresu.", tekst_en: "A daily close below 1.1044 invalidates the setup and marks a new low since May in the chart data." },
      { typ: "wzrostowy", tekst: "Zamknięcie dnia powyżej 1,1170 unieważnia scenariusz i otwiera drogę do 1,1200 (poziom przełamania według Continuum Economics).", tekst_en: "A daily close above 1.1170 invalidates the setup and opens the way to 1.1200 (the break level according to Continuum Economics)." }
    ],
    tresc: [
      "EUR/USD spadł w czwartek do 1,1044, poniżej celu 1,1065, więc poprzednia analiza spadkowa została rozliczona jako trafiona. Indeks dolara utrzymuje się powyżej 103, najwyżej od kwietnia 2025.",
      "Dolar zyskuje na oczekiwaniach kolejnych podwyżek stóp Fed po wysokiej inflacji; wsparciem dla niego jest też popyt na bezpieczne aktywa po słowach Trumpa, że USA nie potrzebują już porozumienia z Iranem.",
      "Pod ceną nie ma w danych wykresu niższych poziomów, dlatego analiza zakłada konsolidację po szybkim spadku. Dziś o 14:30 ceny producentów PPI w USA."
    ],
    tresc_en: [
      "EUR/USD fell to 1.1044 on Thursday, below the 1.1065 target, so the previous bearish analysis was settled as a hit. The dollar index holds above 103, the highest since April 2025.",
      "The dollar gains on expectations of further Fed hikes after high inflation; safe-haven demand after Trump said the US no longer needs a deal with Iran also supports it.",
      "There are no lower levels in the chart data below the price, so the analysis assumes consolidation after a fast drop. US producer prices (PPI) are due today at 14:30."
    ],
    zrodla: [
      { nazwa: "Trading Economics: Dollar Holds at 19-Month High (13 lis 2026)", url: "https://tradingeconomics.com/united-states/currency" },
      { nazwa: "Continuum Economics: EUR/USD update (9 lis 2026)", url: "https://continuumeconomics.com/a/42baf40b/chart-eurusd-update-choppy-in-broad-range" },
      { nazwa: "CNBC: świece dzienne EUR/USD (maksima i minima z danych wykresów na stronie)", url: "https://www.cnbc.com/quotes/EUR=" }
    ]
  },
  {
    id: "2026-11-13-bitcoin", instrument: "btcusd", data: "2026-11-13", interwal: "D1",
    kierunek: "spadkowy", ai: true, szkic: true,
    tytul: "Bitcoin pod 70 000, celem 64 112", tytul_en: "Bitcoin below $70,000, eyeing $64,112",
    lead: "Bitcoin spadł w piątek do 67 555 USD, najniżej od sierpnia. Dopóki cena jest pod minimum z 10 listopada przy 72 644, bazą jest zejście do minimum z 19 sierpnia przy 64 112.",
    lead_en: "Bitcoin fell to $67,555 on Friday, the lowest since August. While the price stays below the 10 November low near $72,644, a drop to the 19 August low near $64,112 is the base case.",
    poziomy: { cena: 68233.4, opory: [72643.5, 76306.3], wsparcia: [64112, 62631.2] },
    wynik: { status: "trafiona", data: "2026-11-14", komentarz: "14 lis bitcoin spadł do 63 270 USD, poniżej celu S1 64 112, bez zamknięcia powyżej R1 72 643,5 (najwyżej 71 429,5). Źródło ceny: świece dzienne Coinbase.", komentarz_en: "On 14 Nov bitcoin fell to $63,270, below the S1 target of $64,112, with no close above R1 $72,643.5 (high $71,429.5). Price source: Coinbase daily candles." },
    scenariusze: [
      { typ: "spadkowy", tekst: "Bazowo spadek do 64 112 USD (minimum z 19 sierpnia), a niżej do 62 631 (minimum z 16 sierpnia).", tekst_en: "Base case: a drop to $64,112 (the 19 August low), and lower to $62,631 (the 16 August low)." },
      { typ: "wzrostowy", tekst: "Zamknięcie dnia powyżej 72 643,5 USD (minimum z 10 listopada) unieważnia scenariusz i otwiera drogę do 76 306 (maksimum z 6 listopada).", tekst_en: "A daily close above $72,643.5 (the 10 November low) invalidates the setup and opens the way to $76,306 (the 6 November high)." }
    ],
    tresc: [
      "Bitcoin zamknął czwartek na 71 370 USD, poniżej 72 643,5, więc poprzednia analiza neutralna została rozliczona jako nietrafiona. W piątek rano cena spadła do 67 555 i jest przy 68 233 (świece Coinbase).",
      "Kryptowaluty tracą razem z akcjami spółek AI i przy najmocniejszym od kwietnia 2025 dolarze. Od 4 listopada bitcoin stracił około 16%.",
      "Opory to 72 643,5 i 76 306, wsparcia sierpniowe minima 64 112 i 62 631. Dziś o 14:30 ceny producentów PPI w USA."
    ],
    tresc_en: [
      "Bitcoin closed Thursday at $71,370, below $72,643.5, so the previous neutral analysis was settled as a miss. On Friday morning the price fell to $67,555 and is near $68,233 (Coinbase candles).",
      "Crypto falls along with AI stocks and the strongest dollar since April 2025. Since 4 November bitcoin has lost about 16%.",
      "Resistance is at $72,643.5 and $76,306, support at the August lows of $64,112 and $62,631. US producer prices (PPI) are due today at 14:30."
    ],
    zrodla: [
      { nazwa: "Coinbase: świece dzienne BTC/USD (maksima i minima z danych wykresów na stronie)", url: "https://www.coinbase.com/price/bitcoin" },
      { nazwa: "Gemini: notowanie BTC/USD (13 lis 2026)", url: "https://www.gemini.com/prices/bitcoin" }
    ]
  },
  {
    id: "2026-11-13-srebro", instrument: "xagusd", data: "2026-11-13", interwal: "D1",
    kierunek: "spadkowy", ai: true, szkic: true,
    tytul: "Srebro przy 50, celem 48,53", tytul_en: "Silver near $50, eyeing $48.53",
    lead: "Srebro spadło w czwartek o ponad 3% i zamknęło dzień na 50,02 USD. Dopóki cena jest pod czwartkowym maksimum 51,96, bazą jest zejście do minimum z 3 listopada przy 48,53.",
    lead_en: "Silver fell more than 3% on Thursday and closed at $50.02. While the price stays below Thursday's high of $51.96, a drop to the 3 November low near $48.53 is the base case.",
    poziomy: { cena: 49.92, opory: [51.955, 53.715], wsparcia: [48.53] },
    wynik: { status: "trafiona", data: "2026-11-13", komentarz: "13 lis srebro spadło do 48,47 USD, poniżej celu S1 48,53, bez zamknięcia powyżej R1 51,955 (najwyżej 50,78). Źródło ceny: świece dzienne CNBC.", komentarz_en: "On 13 Nov silver fell to $48.47, below the S1 target of $48.53, with no close above R1 $51.955 (high $50.78). Price source: CNBC daily candles." },
    scenariusze: [
      { typ: "spadkowy", tekst: "Bazowo spadek do 48,53 USD (minimum z 3 listopada).", tekst_en: "Base case: a drop to $48.53 (the 3 November low)." },
      { typ: "wzrostowy", tekst: "Zamknięcie dnia powyżej 51,96 USD (maksimum z 12 listopada) unieważnia scenariusz i otwiera drogę do 53,72 (maksimum z 10 listopada).", tekst_en: "A daily close above $51.96 (the 12 November high) invalidates the setup and opens the way to $53.72 (the 10 November high)." }
    ],
    tresc: [
      "Srebro zamknęło czwartek na 50,02 USD, poniżej 51,38, więc poprzednia analiza wzrostowa została rozliczona jako nietrafiona. W piątek rano kosztuje około 49,92 USD (Trading Economics).",
      "Metale tracą przez mocnego dolara, wyższe rentowności obligacji i zakłady na kolejne podwyżki stóp Fed. Złoto spadło w tym tygodniu o ponad 6%.",
      "Wsparciem jest minimum z 3 listopada (48,53), oporami 51,96 i 53,72. Dziś o 14:30 ceny producentów PPI w USA."
    ],
    tresc_en: [
      "Silver closed Thursday at $50.02, below $51.38, so the previous bullish analysis was settled as a miss. On Friday morning it trades around $49.92 (Trading Economics).",
      "Metals fall on the strong dollar, higher bond yields and bets on further Fed hikes. Gold has lost more than 6% this week.",
      "Support is the 3 November low ($48.53), resistance $51.96 and $53.72. US producer prices (PPI) are due today at 14:30."
    ],
    zrodla: [
      { nazwa: "Trading Economics: Gold Set for Weekly Drop; srebro (13 lis 2026)", url: "https://tradingeconomics.com/commodity/gold" },
      { nazwa: "CNBC: świece dzienne srebra (maksima i minima z danych wykresów na stronie)", url: "https://www.cnbc.com/quotes/XAG=" }
    ]
  },
  {
    id: "2026-11-12-dax", instrument: "dax", data: "2026-11-12", interwal: "D1",
    kierunek: "wzrostowy", ai: true, szkic: true,
    tytul: "DAX na rekordzie, celem 27 011", tytul_en: "DAX at a record, eyeing 27,011",
    lead: "DAX czwartą sesję z rzędu bije rekord i przekroczył 26 900 pkt. Dopóki indeks nie zamknie dnia poniżej środowego minimum 26 492, bazą jest wzrost do 27 011, które Trading Economics podaje jako maksimum wszech czasów.",
    lead_en: "The DAX set a record for a fourth straight session and passed 26,900. Unless the index closes a day below Wednesday's low of 26,492, a rise to 27,011, which Trading Economics lists as the all-time high, is the base case.",
    poziomy: { cena: 26848, opory: [27011], wsparcia: [26491.8, 26347.5] },
    wynik: { status: "nietrafiona", data: "2026-11-17", komentarz: "17 lis DAX zamknął dzień na 26 045,4, poniżej S1 26 491,8, zanim indeks dotknął celu R1 27 011 (najwyżej 27 001,7). Źródło ceny: świece dzienne CNBC.", komentarz_en: "On 17 Nov the DAX closed at 26,045.4, below S1 26,491.8, before reaching the R1 target of 27,011 (high 27,001.7). Price source: CNBC daily candles." },
    scenariusze: [
      { typ: "wzrostowy", tekst: "Bazowo wzrost do 27 011 (maksimum wszech czasów według Trading Economics).", tekst_en: "Base case: a rise to 27,011 (the all-time high according to Trading Economics)." },
      { typ: "spadkowy", tekst: "Zamknięcie dnia poniżej 26 491,8 (minimum z 11 listopada) unieważnia scenariusz i otwiera drogę do 26 347,5 (minimum z 10 listopada).", tekst_en: "A daily close below 26,491.8 (the 11 November low) invalidates the setup and opens the way to 26,347.5 (the 10 November low)." }
    ],
    tresc: [
      "DAX przekroczył w czwartek 26 900 pkt, powyżej celu 26 692,9, więc poprzednia analiza wzrostowa została rozliczona jako trafiona. Indeks zyskuje czwartą sesję z rzędu.",
      "Prowadzi Siemens (+4,5%) po wynikach lepszych od oczekiwań, Merck rośnie o około 3% po podniesieniu prognozy, Allianz o 2,2%. Tańsza ropa wspiera nastroje mimo spadków Nvidii w USA; Infineon traci prawie 2%.",
      "Oporem jest 27 011 (maksimum wszech czasów według Trading Economics), wsparciami minima z 11 i 10 listopada (26 491,8 i 26 347,5). W piątek ceny producentów PPI w USA."
    ],
    tresc_en: [
      "The DAX passed 26,900 on Thursday, above the 26,692.9 target, so the previous bullish analysis was settled as a hit. The index is gaining for a fourth straight session.",
      "Siemens leads (+4.5%) after beating expectations, Merck rises about 3% after raising guidance, Allianz 2.2%. Cheaper oil supports sentiment despite Nvidia's drop in the US; Infineon falls almost 2%.",
      "Resistance is 27,011 (the all-time high according to Trading Economics), support the 11 and 10 November lows (26,491.8 and 26,347.5). US producer prices (PPI) are due Friday."
    ],
    zrodla: [
      { nazwa: "Trading Economics: DAX bije rekord (12 lis 2026)", url: "https://tradingeconomics.com/germany/stock-market" },
      { nazwa: "CNBC: świece dzienne DAX (minima z danych wykresów na stronie)", url: "https://www.cnbc.com/quotes/.GDAXI" }
    ]
  },
  {
    id: "2026-11-12-usdjpy", instrument: "usdjpy", data: "2026-11-12", interwal: "D1",
    kierunek: "wzrostowy", ai: true, szkic: true,
    tytul: "USD/JPY blisko 160, celem 160,39", tytul_en: "USD/JPY near 160, eyeing 160.39",
    lead: "USD/JPY doszedł w środę do 159,93, najwyżej od sierpnia. Dopóki kurs nie zamknie dnia poniżej środowego minimum 158,64, bazą jest wzrost do maksimum z 2 września przy 160,39.",
    lead_en: "USD/JPY reached 159.93 on Wednesday, the highest since August. Unless the pair closes a day below Wednesday's low of 158.64, a rise to the 2 September high near 160.39 is the base case.",
    poziomy: { cena: 159.77, opory: [160.39], wsparcia: [158.64, 157.85] },
    wynik: { status: "nietrafiona", data: "2026-11-20", komentarz: "20 lis USD/JPY zamknął dzień na 158,53, poniżej S1 158,64, zanim kurs dotknął celu R1 160,39 (najwyżej 160,18 13 listopada). Źródło ceny: świece dzienne CNBC.", komentarz_en: "On 20 Nov USD/JPY closed at 158.53, below S1 158.64, before reaching the R1 target of 160.39 (high 160.18 on 13 November). Price source: CNBC daily candles." },
    scenariusze: [
      { typ: "wzrostowy", tekst: "Bazowo wzrost do 160,39 (maksimum z 2 września).", tekst_en: "Base case: a rise to 160.39 (the 2 September high)." },
      { typ: "spadkowy", tekst: "Zamknięcie dnia poniżej 158,64 (minimum z 11 listopada) unieważnia scenariusz i otwiera drogę do 157,85 (minimum z 10 listopada).", tekst_en: "A daily close below 158.64 (the 11 November low) invalidates the setup and opens the way to 157.85 (the 10 November low)." }
    ],
    tresc: [
      "USD/JPY doszedł w środę do 159,93, powyżej celu 159,52, więc poprzednia analiza wzrostowa została rozliczona jako trafiona. Dolar jest najmocniejszy od kwietnia 2025, a indeks dolara jest tuż pod 103.",
      "Po wyższej od prognoz inflacji CPI rynek wycenia około 91% szans na grudniową podwyżkę stóp Fed. Różnica stóp między USA a Japonią wspiera dolara wobec jena.",
      "Oporem jest maksimum z 2 września (160,39), wsparciami minima z 11 i 10 listopada (158,64 i 157,85). Ryzykiem jest interwencja władz Japonii w okolicy 160. W piątek ceny producentów PPI w USA."
    ],
    tresc_en: [
      "USD/JPY reached 159.93 on Wednesday, above the 159.52 target, so the previous bullish analysis was settled as a hit. The dollar is the strongest since April 2025, and the dollar index is just below 103.",
      "After the hotter-than-expected CPI, markets price about 91% odds of a December Fed hike. The rate gap between the US and Japan supports the dollar against the yen.",
      "Resistance is the 2 September high (160.39), support the 11 and 10 November lows (158.64 and 157.85). The risk is intervention by Japanese authorities near 160. US producer prices (PPI) are due Friday."
    ],
    zrodla: [
      { nazwa: "Trading Economics: Dollar Holds Gains on Hawkish Fed Bets (12 lis 2026)", url: "https://tradingeconomics.com/united-states/currency" },
      { nazwa: "CNBC: świece dzienne USD/JPY (maksima i minima z danych wykresów na stronie)", url: "https://www.cnbc.com/quotes/JPY=" }
    ]
  },
  {
    id: "2026-11-12-zloto", instrument: "xauusd", data: "2026-11-12", interwal: "D1",
    kierunek: "spadkowy", ai: true, szkic: true,
    tytul: "Złoto pod 4 000, celem 3 886", tytul_en: "Gold below $4,000, eyeing $3,886",
    lead: "Złoto spadło dwa dni z rzędu i jest poniżej 4 000 USD. Dopóki cena jest pod środowym maksimum 4 066, bazą jest zejście do 3 886, poziomu, który według Standard Chartered musi się utrzymać.",
    lead_en: "Gold has fallen two days in a row and is below $4,000. While the price stays below Wednesday's high of $4,066, a drop to $3,886, a level Standard Chartered says must hold, is the base case.",
    poziomy: { cena: 3974.14, opory: [4065.58, 4147.29], wsparcia: [3886, 3870.41] },
    wynik: { status: "trafiona", data: "2026-11-12", komentarz: "12 lis złoto spadło do 3 852,84 USD, poniżej celu S1 3 886, bez zamknięcia powyżej R1 4 065,58. Źródło ceny: świece dzienne CNBC.", komentarz_en: "On 12 Nov gold fell to $3,852.84, below the S1 target of $3,886, with no close above R1 $4,065.58. Price source: CNBC daily candles." },
    scenariusze: [
      { typ: "spadkowy", tekst: "Bazowo spadek do 3 886 USD (poziom wskazany przez Standard Chartered), a niżej do 3 870,41 (minimum z 30 października).", tekst_en: "Base case: a drop to $3,886 (the level named by Standard Chartered), and lower to $3,870.41 (the 30 October low)." },
      { typ: "wzrostowy", tekst: "Zamknięcie dnia powyżej 4 065,58 USD (maksimum z 11 listopada) unieważnia scenariusz i otwiera drogę do 4 147,29 (maksimum z 9 listopada).", tekst_en: "A daily close above $4,065.58 (the 11 November high) invalidates the setup and opens the way to $4,147.29 (the 9 November high)." }
    ],
    tresc: [
      "Złoto zamknęło środę na 3 987,22 USD, poniżej 4 031,06, więc poprzednia analiza wzrostowa została rozliczona jako nietrafiona. W czwartek rano kosztuje około 3 974 USD (Trading Economics).",
      "Najmocniejszy od kwietnia 2025 dolar i zakłady na grudniową podwyżkę stóp Fed (około 91%) zwiększają koszt trzymania złota, które nie daje odsetek.",
      "Średnie z 20 i 50 dni (4 052 i 4 177) są nad ceną. Wsparciami są 3 886 (Standard Chartered) i minimum z 30 października 3 870,41, oporami 4 065,58 i 4 147,29."
    ],
    tresc_en: [
      "Gold closed Wednesday at $3,987.22, below $4,031.06, so the previous bullish analysis was settled as a miss. On Thursday morning it trades around $3,974 (Trading Economics).",
      "The strongest dollar since April 2025 and bets on a December Fed hike (about 91%) raise the cost of holding gold, which pays no interest.",
      "The 20- and 50-day averages ($4,052 and $4,177) are above the price. Support is at $3,886 (Standard Chartered) and the 30 October low of $3,870.41, resistance at $4,065.58 and $4,147.29."
    ],
    zrodla: [
      { nazwa: "Trading Economics: Gold Holds Decline on Hawkish Fed View (12 lis 2026)", url: "https://tradingeconomics.com/commodity/gold" },
      { nazwa: "investingLive: Standard Chartered, złoto musi utrzymać 3 886 USD", url: "https://investinglive.com/commodities/standard-chartered-gold-must-hold-3-886-or-risk-deeper-correction-as-oil-fuels-hike-bets/" },
      { nazwa: "CNBC: świece dzienne złota (maksima, minima i średnie z danych wykresów na stronie)", url: "https://www.cnbc.com/quotes/XAU=" }
    ]
  },
  {
    id: "2026-11-12-gbpusd", instrument: "gbpusd", data: "2026-11-12", interwal: "D1",
    kierunek: "spadkowy", ai: true, szkic: true,
    tytul: "Funt przy 1,326, celem 1,3177", tytul_en: "Sterling near 1.326, eyeing 1.3177",
    lead: "GBP/USD spadł w środę do 1,3263, najniżej od 28 października. Dopóki kurs jest pod środowym maksimum 1,3385, bazą jest zejście do minimum z 1 października przy 1,3177.",
    lead_en: "GBP/USD fell to 1.3263 on Wednesday, the lowest since 28 October. While the pair stays below Wednesday's high of 1.3385, a drop to the 1 October low near 1.3177 is the base case.",
    poziomy: { cena: 1.3258, opory: [1.3385, 1.3463], wsparcia: [1.3177, 1.3132] },
    wynik: { status: "trafiona", data: "2026-11-16", komentarz: "16 lis GBP/USD spadł do 1,3174, poniżej celu S1 1,3177, bez zamknięcia powyżej R1 1,3385. Źródło ceny: świece dzienne CNBC.", komentarz_en: "On 16 Nov GBP/USD fell to 1.3174, below the S1 target of 1.3177, with no close above R1 1.3385. Price source: CNBC daily candles." },
    scenariusze: [
      { typ: "spadkowy", tekst: "Bazowo spadek do 1,3177 (minimum z 1 października), a niżej do 1,3132 (minimum z 14 października).", tekst_en: "Base case: a drop to 1.3177 (the 1 October low), and lower to 1.3132 (the 14 October low)." },
      { typ: "wzrostowy", tekst: "Zamknięcie dnia powyżej 1,3385 (maksimum z 11 listopada) unieważnia scenariusz i otwiera drogę do 1,3463 (maksimum z 6 listopada).", tekst_en: "A daily close above 1.3385 (the 11 November high) invalidates the setup and opens the way to 1.3463 (the 6 November high)." }
    ],
    tresc: [
      "GBP/USD spadł w środę do 1,3263, poniżej celu 1,3269, więc poprzednia analiza spadkowa została rozliczona jako trafiona. W czwartek rano kurs jest przy 1,3258 (Trading Economics).",
      "Dolar zyskał w dwa dni ponad 1% po wyższej od prognoz inflacji w USA i jastrzębich wypowiedziach Fed. Średnie z 20 i 50 dni (1,3366 i 1,3350) są nad ceną.",
      "Wsparciami są minima z 1 i 14 października (1,3177 i 1,3132), oporami 1,3385 i 1,3463. W piątek ceny producentów PPI w USA."
    ],
    tresc_en: [
      "GBP/USD fell to 1.3263 on Wednesday, below the 1.3269 target, so the previous bearish analysis was settled as a hit. On Thursday morning the pair is at 1.3258 (Trading Economics).",
      "The dollar gained more than 1% in two days after hotter-than-expected US inflation and hawkish Fed comments. The 20- and 50-day averages (1.3366 and 1.3350) are above the price.",
      "Support is at the 1 and 14 October lows (1.3177 and 1.3132), resistance at 1.3385 and 1.3463. US producer prices (PPI) are due Friday."
    ],
    zrodla: [
      { nazwa: "Trading Economics: Dollar Holds Gains on Hawkish Fed Bets (12 lis 2026)", url: "https://tradingeconomics.com/united-states/currency" },
      { nazwa: "CNBC: świece dzienne GBP/USD (maksima, minima i średnie z danych wykresów na stronie)", url: "https://www.cnbc.com/quotes/GBP=" }
    ]
  },
  {
    id: "2026-11-12-nasdaq", instrument: "nasdaq", data: "2026-11-12", interwal: "D1",
    kierunek: "neutralny", ai: true, szkic: true,
    tytul: "Nasdaq 100 w zakresie 27 421–28 830", tytul_en: "Nasdaq 100 in a 27,421–28,830 range",
    lead: "Nasdaq 100 zyskał w środę 2,3% dzięki CoreWeave, ale w czwartek kontrakty tracą przez doniesienia o Nvidii. Bazą jest ruch między wtorkowym minimum 27 421 a maksimum z 4 listopada przy 28 830.",
    lead_en: "The Nasdaq 100 gained 2.3% on Wednesday on CoreWeave, but futures fall on Thursday on reports about Nvidia. Trading between Tuesday's low of 27,421 and the 4 November high near 28,830 is the base case.",
    poziomy: { cena: 28085.83, opory: [28829.7], wsparcia: [27421.2] },
    wynik: { status: "nietrafiona", data: "2026-11-16", komentarz: "16 lis Nasdaq 100 zamknął dzień na 27 197,2, poniżej dolnej granicy zakresu S1 27 421,2. Świeca dzienna zamknęła się poza zakresem S1–R1. Źródło ceny: świece dzienne CNBC.", komentarz_en: "On 16 Nov the Nasdaq 100 closed at 27,197.2, below the S1 lower bound of 27,421.2. The daily candle closed outside the S1–R1 range. Price source: CNBC daily candles." },
    scenariusze: [
      { typ: "neutralny", tekst: "Bazowo ruch w zakresie 27 421,2–28 829,7 przez najbliższe 10 sesji.", tekst_en: "Base case: trading within the 27,421.2–28,829.7 range over the next 10 sessions." },
      { typ: "spadkowy", tekst: "Zamknięcie dnia poniżej 27 421,2 unieważnia scenariusz i otwiera drogę do minimum z 5 listopada (26 606,4).", tekst_en: "A daily close below 27,421.2 invalidates the setup and opens the way to the 5 November low (26,606.4)." },
      { typ: "wzrostowy", tekst: "Zamknięcie dnia powyżej 28 829,7 unieważnia scenariusz i otwiera drogę w stronę średniej z 50 sesji (około 29 554).", tekst_en: "A daily close above 28,829.7 invalidates the setup and opens the way toward the 50-session average (around 29,554)." }
    ],
    tresc: [
      "Nasdaq 100 zamknął środę na 28 374,3, powyżej 27 967,4, więc poprzednia analiza neutralna została rozliczona jako nietrafiona. Wzrosty prowadził CoreWeave (+15%) oraz producenci chipów.",
      "W czwartek rano kontrakty na Nasdaq 100 tracą około 0,9% (CFD około 28 086). Akcje Nvidii spadały po sesji nawet o 10% po doniesieniach, że rada nadzorcza przygotowuje odwołanie prezesa Jensena Huanga.",
      "Średnie z 20 i 50 sesji (28 733 i 29 554) są nad ceną. Granice zakresu to minimum z 10 listopada (27 421,2) i maksimum z 4 listopada (28 829,7). W piątek ceny producentów PPI w USA."
    ],
    tresc_en: [
      "The Nasdaq 100 closed Wednesday at 28,374.3, above 27,967.4, so the previous neutral analysis was settled as a miss. CoreWeave (+15%) and chipmakers led the gains.",
      "On Thursday morning Nasdaq 100 futures fall about 0.9% (CFD around 28,086). Nvidia shares fell as much as 10% after hours on reports that its board is preparing to remove CEO Jensen Huang.",
      "The 20- and 50-session averages (28,733 and 29,554) are above the price. The range bounds are the 10 November low (27,421.2) and the 4 November high (28,829.7). US producer prices (PPI) are due Friday."
    ],
    zrodla: [
      { nazwa: "Trading Economics: US Stock Futures Slide as Nvidia Drags (12 lis 2026)", url: "https://tradingeconomics.com/united-states/stock-market" },
      { nazwa: "CNBC: świece dzienne Nasdaq 100 (maksima, minima i średnie z danych wykresów na stronie)", url: "https://www.cnbc.com/quotes/.NDX" }
    ]
  },
  {
    id: "2026-11-12-ropa", instrument: "wti", data: "2026-11-12", interwal: "D1",
    kierunek: "spadkowy", ai: true, szkic: true,
    tytul: "Ropa WTI przy 86, celem 83,88", tytul_en: "WTI crude near $86, eyeing $83.88",
    lead: "WTI spadła we wtorek do 83,88 USD, najniżej od 10 tygodni, i odbiła do około 86. Dopóki cena jest pod maksimum z 6 listopada przy 92,53, bazą jest powrót do wtorkowego minimum.",
    lead_en: "WTI fell to $83.88 on Tuesday, a 10-week low, and rebounded to around $86. While the price stays below the 6 November high near $92.53, a return to Tuesday's low is the base case.",
    poziomy: { cena: 86.27, opory: [92.53, 97.15], wsparcia: [83.88, 80.23] },
    wynik: { status: "trafiona", data: "2026-11-18", komentarz: "18 lis ropa WTI spadła do 81,97 USD, poniżej celu S1 83,88, bez zamknięcia powyżej R1 92,53. Źródło ceny: świece dzienne CNBC.", komentarz_en: "On 18 Nov WTI crude fell to $81.97, below the S1 target of $83.88, with no close above R1 $92.53. Price source: CNBC daily candles." },
    scenariusze: [
      { typ: "spadkowy", tekst: "Bazowo spadek do 83,88 USD (minimum z 10 listopada), a niżej do 80,23 (minimum z 25 sierpnia).", tekst_en: "Base case: a drop to $83.88 (the 10 November low), and lower to $80.23 (the 25 August low)." },
      { typ: "wzrostowy", tekst: "Zamknięcie dnia powyżej 92,53 USD (maksimum z 6 listopada) unieważnia scenariusz i otwiera drogę do 97,15 (maksimum z 4 listopada).", tekst_en: "A daily close above $92.53 (the 6 November high) invalidates the setup and opens the way to $97.15 (the 4 November high)." }
    ],
    tresc: [
      "WTI spadła we wtorek do 83,88 USD, poniżej celu 84,11, więc poprzednia analiza spadkowa została rozliczona jako trafiona. Od 30 października ropa straciła około 17%.",
      "Ceny obniżają nadzieje na porozumienie USA z Iranem. W czwartek rano WTI kosztuje około 86,3 USD, a Brent około 92,5 USD (Trading Economics). Średnie z 20 i 50 dni (96,5 i 95,2) są wyraźnie nad ceną.",
      "Wsparciami są minima z 10 listopada i 25 sierpnia (83,88 i 80,23), oporami maksima z 6 i 4 listopada (92,53 i 97,15)."
    ],
    tresc_en: [
      "WTI fell to $83.88 on Tuesday, below the $84.11 target, so the previous bearish analysis was settled as a hit. Since 30 October crude has lost about 17%.",
      "Hopes of a US-Iran deal weigh on prices. On Thursday morning WTI trades around $86.3 and Brent around $92.5 (Trading Economics). The 20- and 50-day averages ($96.5 and $95.2) are well above the price.",
      "Support is at the 10 November and 25 August lows ($83.88 and $80.23), resistance at the 6 and 4 November highs ($92.53 and $97.15)."
    ],
    zrodla: [
      { nazwa: "Trading Economics: ropa WTI i Brent (12 lis 2026)", url: "https://tradingeconomics.com/commodity/gold" },
      { nazwa: "CNBC: świece dzienne WTI (maksima, minima i średnie z danych wykresów na stronie)", url: "https://www.cnbc.com/quotes/@CL.1" }
    ]
  },
  {
    id: "2026-11-12-usdpln", instrument: "usdpln", data: "2026-11-12", interwal: "D1",
    kierunek: "neutralny", ai: true, szkic: true,
    tytul: "USD/PLN w zakresie 3,9308–3,9833", tytul_en: "USD/PLN in a 3.9308–3.9833 range",
    lead: "USD/PLN wzrósł w środę o 1% do 3,9768, blisko maksimum dnia 3,9833, najwyższego w danych wykresu od maja. Bazą jest ruch między środowym minimum 3,9308 a tym maksimum.",
    lead_en: "USD/PLN rose 1% on Wednesday to 3.9768, close to the day's high of 3.9833, the highest in the chart data since May. Trading between Wednesday's low of 3.9308 and that high is the base case.",
    poziomy: { cena: 3.9768, opory: [3.9833], wsparcia: [3.9308] },
    wynik: { status: "nietrafiona", data: "2026-11-13", komentarz: "13 lis USD/PLN zamknął dzień na 3,9931, powyżej górnej granicy zakresu R1 3,9833. Świeca dzienna zamknęła się poza zakresem S1–R1. Źródło ceny: świece dzienne CNBC.", komentarz_en: "On 13 Nov USD/PLN closed at 3.9931, above the R1 upper bound of 3.9833. The daily candle closed outside the S1–R1 range. Price source: CNBC daily candles." },
    scenariusze: [
      { typ: "neutralny", tekst: "Bazowo ruch w zakresie 3,9308–3,9833 przez najbliższe 10 sesji.", tekst_en: "Base case: trading within the 3.9308–3.9833 range over the next 10 sessions." },
      { typ: "wzrostowy", tekst: "Zamknięcie dnia powyżej 3,9833 unieważnia scenariusz i oznacza nowe maksimum od maja.", tekst_en: "A daily close above 3.9833 invalidates the setup and marks a new high since May." },
      { typ: "spadkowy", tekst: "Zamknięcie dnia poniżej 3,9308 unieważnia scenariusz i otwiera drogę do 3,8946 (minimum z 10 listopada).", tekst_en: "A daily close below 3.9308 invalidates the setup and opens the way to 3.8946 (the 10 November low)." }
    ],
    tresc: [
      "USD/PLN zamknął środę na 3,9768, powyżej 3,9423, więc poprzednia analiza spadkowa została rozliczona jako nietrafiona. Złoty traci, bo dolar zyskał w dwa dni ponad 1%.",
      "Po wyższej od prognoz inflacji w USA rynek wycenia około 91% szans na grudniową podwyżkę stóp Fed. Średnie z 20 i 50 dni (3,9211 i 3,8599) są pod ceną.",
      "Kurs jest blisko górnej granicy zakresu, więc analiza zakłada wyhamowanie wzrostu po szybkim ruchu. W piątek ceny producentów PPI w USA."
    ],
    tresc_en: [
      "USD/PLN closed Wednesday at 3.9768, above 3.9423, so the previous bearish analysis was settled as a miss. The zloty weakens as the dollar gained more than 1% in two days.",
      "After the hotter-than-expected US inflation, markets price about 91% odds of a December Fed hike. The 20- and 50-day averages (3.9211 and 3.8599) are below the price.",
      "The rate is close to the upper bound of the range, so the analysis assumes the rise pauses after a fast move. US producer prices (PPI) are due Friday."
    ],
    zrodla: [
      { nazwa: "Trading Economics: złoty, USD/PLN 3,9708 (11 lis 2026)", url: "https://tradingeconomics.com/poland/currency" },
      { nazwa: "CNBC: świece dzienne USD/PLN (maksima, minima i średnie z danych wykresów na stronie)", url: "https://www.cnbc.com/quotes/PLN=" }
    ]
  },
  {
    id: "2026-11-12-eurusd", instrument: "eurusd", data: "2026-11-12", interwal: "D1",
    kierunek: "spadkowy", ai: true, szkic: true,
    tytul: "EUR/USD pod 1,11, celem 1,1065", tytul_en: "EUR/USD below 1.11, eyeing 1.1065",
    lead: "EUR/USD spadł w środę do 1,1082, najniżej w danych wykresu od maja. Dopóki kurs jest pod środowym maksimum 1,1170, bazą jest zejście do minimum z maja 2025 przy 1,1065.",
    lead_en: "EUR/USD fell to 1.1082 on Wednesday, the lowest in the chart data since May. While the pair stays below Wednesday's high of 1.1170, a drop to the May 2025 low near 1.1065 is the base case.",
    poziomy: { cena: 1.1078, opory: [1.117, 1.12], wsparcia: [1.1065] },
    wynik: { status: "trafiona", data: "2026-11-12", komentarz: "12 lis EUR/USD spadł do 1,1044, poniżej celu S1 1,1065, bez zamknięcia powyżej R1 1,1170. Źródło ceny: świece dzienne CNBC.", komentarz_en: "On 12 Nov EUR/USD fell to 1.1044, below the S1 target of 1.1065, with no close above R1 1.1170. Price source: CNBC daily candles." },
    scenariusze: [
      { typ: "spadkowy", tekst: "Bazowo spadek do 1,1065 (minimum z maja 2025 według Continuum Economics).", tekst_en: "Base case: a drop to 1.1065 (the May 2025 low according to Continuum Economics)." },
      { typ: "wzrostowy", tekst: "Zamknięcie dnia powyżej 1,1170 (maksimum z 11 listopada) unieważnia scenariusz i otwiera drogę do 1,1200 (poziom przełamania według Continuum Economics).", tekst_en: "A daily close above 1.1170 (the 11 November high) invalidates the setup and opens the way to 1.1200 (the break level according to Continuum Economics)." }
    ],
    tresc: [
      "EUR/USD zamknął środę na 1,1089, poniżej 1,1113, więc poprzednia analiza neutralna została rozliczona jako nietrafiona. Kurs wyszedł dołem z zakresu, w którym poruszał się od października.",
      "Dolar jest najmocniejszy od kwietnia 2025 po wyższej od prognoz inflacji w USA; rynek wycenia około 91% szans na grudniową podwyżkę stóp Fed. W czwartek rano kurs jest przy 1,1078 (Trading Economics).",
      "Według Continuum Economics wsparciem jest minimum z maja 2025 przy 1,1065, a oporem poziom 1,1200. Bliższym oporem jest środowe maksimum 1,1170. W piątek ceny producentów PPI w USA."
    ],
    tresc_en: [
      "EUR/USD closed Wednesday at 1.1089, below 1.1113, so the previous neutral analysis was settled as a miss. The pair broke out below the range it had held since October.",
      "The dollar is the strongest since April 2025 after hotter-than-expected US inflation; markets price about 91% odds of a December Fed hike. On Thursday morning the pair is at 1.1078 (Trading Economics).",
      "According to Continuum Economics, support is the May 2025 low near 1.1065 and resistance is 1.1200. Nearer resistance is Wednesday's high of 1.1170. US producer prices (PPI) are due Friday."
    ],
    zrodla: [
      { nazwa: "Trading Economics: Dollar Holds Gains on Hawkish Fed Bets (12 lis 2026)", url: "https://tradingeconomics.com/united-states/currency" },
      { nazwa: "Continuum Economics: EUR/USD update, choppy in broad range (9 lis 2026)", url: "https://continuumeconomics.com/a/42baf40b/chart-eurusd-update-choppy-in-broad-range" },
      { nazwa: "CNBC: świece dzienne EUR/USD (maksima i minima z danych wykresów na stronie)", url: "https://www.cnbc.com/quotes/EUR=" }
    ]
  },
  {
    id: "2026-11-11-bitcoin", instrument: "btcusd", data: "2026-11-11", interwal: "D1",
    kierunek: "neutralny", ai: true, szkic: true,
    tytul: "Bitcoin w zakresie 72 600–76 300", tytul_en: "Bitcoin in a $72,600–76,300 range",
    lead: "Bitcoin dotarł we wtorek do 72 644 USD i wrócił nad 73 700. Po spadku z 81 000 na początku listopada bazą jest ruch boczny między wtorkowym minimum 72 644 a maksimum z 6 listopada przy 76 306.",
    lead_en: "Bitcoin reached $72,644 on Tuesday and returned above $73,700. After the drop from $81,000 in early November, sideways trading between Tuesday's low of $72,644 and the 6 November high near $76,306 is the base case.",
    poziomy: { cena: 73742.9, opory: [76306.3], wsparcia: [72643.5] },
    wynik: { status: "nietrafiona", data: "2026-11-12", komentarz: "12 lis bitcoin zamknął dzień na 71 369,9 USD, poniżej dolnej granicy zakresu S1 72 643,5. Świeca dzienna zamknęła się poza zakresem S1–R1. Źródło ceny: świece dzienne Coinbase.", komentarz_en: "On 12 Nov bitcoin closed at $71,369.9, below the S1 lower bound of $72,643.5. The daily candle closed outside the S1–R1 range. Price source: Coinbase daily candles." },
    scenariusze: [
      { typ: "neutralny", tekst: "Bazowo ruch w zakresie 72 643,5–76 306,3 USD przez najbliższe 10 dni.", tekst_en: "Base case: trading within the $72,643.5–76,306.3 range over the next 10 days." },
      { typ: "spadkowy", tekst: "Zamknięcie dnia poniżej 72 643,5 USD unieważnia scenariusz i otwiera drogę do sierpniowego minimum 68 853.", tekst_en: "A daily close below $72,643.5 invalidates the setup and opens the way to the August low of $68,853." },
      { typ: "wzrostowy", tekst: "Zamknięcie dnia powyżej 76 306,3 USD unieważnia scenariusz i otwiera drogę do 77 699 (minimum z 29 października).", tekst_en: "A daily close above $76,306.3 invalidates the setup and opens the way to $77,699 (the 29 October low)." }
    ],
    tresc: [
      "Bitcoin spadł we wtorek do 72 643,5 USD, poniżej celu 73 004,7, więc poprzednia analiza spadkowa została rozliczona jako trafiona. W środę rano cena jest przy 73 743 (świece Coinbase).",
      "Wyższa od prognoz inflacja w USA i jastrzębie wypowiedzi Fed wzmocniły dolara; rynek wycenia około 91% szans na grudniową podwyżkę stóp. Z drugiej strony dobre wyniki CoreWeave poprawiają nastroje wokół AI.",
      "Średnie z 20 i 50 dni (77 696 i 81 117) są wyraźnie nad ceną, więc trend pozostaje spadkowy, ale od tygodnia cena porusza się między 72 600 a 76 300. W piątek ceny producentów PPI w USA."
    ],
    tresc_en: [
      "Bitcoin fell to $72,643.5 on Tuesday, below the $73,004.7 target, so the previous bearish analysis was settled as a hit. On Wednesday morning the price is near $73,743 (Coinbase candles).",
      "Hotter-than-expected US inflation and hawkish Fed comments lifted the dollar; markets price about 91% odds of a December hike. On the other hand, strong CoreWeave results improve sentiment around AI.",
      "The 20- and 50-day averages ($77,696 and $81,117) are well above the price, so the trend stays bearish, but for a week the price has moved between $72,600 and $76,300. US producer prices (PPI) are due Friday."
    ],
    zrodla: [
      { nazwa: "Coinbase: świece dzienne BTC/USD (maksima, minima i średnie z danych wykresów na stronie)", url: "https://www.coinbase.com/price/bitcoin" },
      { nazwa: "Trading Economics: Dollar Holds Gains on Hawkish Fed Outlook (11 lis 2026)", url: "https://tradingeconomics.com/united-states/currency" }
    ]
  },
  {
    id: "2026-11-11-usdjpy", instrument: "usdjpy", data: "2026-11-11", interwal: "D1",
    kierunek: "wzrostowy", ai: true, szkic: true,
    tytul: "USD/JPY przy 158,8, celem 159,52", tytul_en: "USD/JPY near 158.8, eyeing 159.52",
    lead: "Po wyższej od prognoz inflacji w USA dolar zyskuje, a USD/JPY doszedł do 158,85. Dopóki kurs nie zamknie dnia poniżej wtorkowego minimum 157,85, bazą jest wzrost do maksimum z 27 sierpnia przy 159,52.",
    lead_en: "After hotter-than-expected US inflation the dollar gains, and USD/JPY reached 158.85. Unless the pair closes a day below Tuesday's low of 157.85, a rise to the 27 August high near 159.52 is the base case.",
    poziomy: { cena: 158.82, opory: [159.52, 160.39], wsparcia: [157.85, 157.21] },
    wynik: { status: "trafiona", data: "2026-11-11", komentarz: "11 lis USD/JPY doszedł do 159,93, powyżej celu R1 159,52, bez zamknięcia poniżej S1 157,85. Źródło ceny: świece dzienne CNBC.", komentarz_en: "On 11 Nov USD/JPY reached 159.93, above the R1 target of 159.52, with no close below S1 157.85. Price source: CNBC daily candles." },
    scenariusze: [
      { typ: "wzrostowy", tekst: "Bazowo wzrost do 159,52 (maksimum z 27 sierpnia), a wyżej do 160,39 (maksimum z 2 września).", tekst_en: "Base case: a rise to 159.52 (the 27 August high), and higher to 160.39 (the 2 September high)." },
      { typ: "spadkowy", tekst: "Zamknięcie dnia poniżej 157,85 (minimum z 10 listopada) unieważnia scenariusz i otwiera drogę do 157,21 (minimum z 6 listopada).", tekst_en: "A daily close below 157.85 (the 10 November low) invalidates the setup and opens the way to 157.21 (the 6 November low)." }
    ],
    tresc: [
      "Przez 10 sesji USD/JPY zamykał się w zakresie 156,75–159,05, więc poprzednia analiza neutralna została rozliczona jako trafiona. We wtorek kurs zamknął się na 158,73, najwyżej od początku tego okresu.",
      "Inflacja CPI w USA wzrosła w październiku o 0,4% m/m, bazowa o 0,3%, powyżej prognoz. Rynek wycenia około 91% szans na grudniową podwyżkę stóp Fed, a BoJ trzyma stopy na 1,25%, co wspiera dolara wobec jena.",
      "Średnie z 20 i 50 dni (157,95 i 157,24) są pod ceną. Opory to 159,52 i 160,39 (maksima z przełomu sierpnia i września), wsparcia 157,85 i 157,21. Ryzykiem jest interwencja władz Japonii przy 160."
    ],
    tresc_en: [
      "Over 10 sessions USD/JPY closed within the 156.75–159.05 range, so the previous neutral analysis was settled as a hit. On Tuesday the pair closed at 158.73, the highest of that period.",
      "US CPI inflation rose 0.4% m/m in October, core 0.3%, above forecasts. Markets price about 91% odds of a December Fed hike, while the BoJ keeps rates at 1.25%, which supports the dollar against the yen.",
      "The 20- and 50-day averages (157.95 and 157.24) are below the price. Resistance is at 159.52 and 160.39 (late August and early September highs), support at 157.85 and 157.21. The risk is intervention by Japanese authorities near 160."
    ],
    zrodla: [
      { nazwa: "Trading Economics: Dollar Holds Gains on Hawkish Fed Outlook (11 lis 2026)", url: "https://tradingeconomics.com/united-states/currency" },
      { nazwa: "CNBC: świece dzienne USD/JPY (maksima, minima i średnie z danych wykresów na stronie)", url: "https://www.cnbc.com/quotes/JPY=" }
    ]
  },
  {
    id: "2026-11-10-srebro", instrument: "xagusd", data: "2026-11-10", interwal: "D1",
    kierunek: "wzrostowy", ai: true, szkic: true,
    tytul: "Srebro nad 53, celem 54,73", tytul_en: "Silver above $53, eyeing $54.73",
    lead: "Srebro zamknęło poniedziałek na 53,40 USD, najwyżej od 28 października. Dopóki cena nie zamknie dnia poniżej poniedziałkowego minimum 51,38, bazą jest wzrost do maksimum z 23 października przy 54,73.",
    lead_en: "Silver closed Monday at $53.40, the highest since 28 October. Unless the price closes a day below Monday's low of $51.38, a rise to the 23 October high near $54.73 is the base case.",
    poziomy: { cena: 53.22, opory: [54.73, 57.97], wsparcia: [51.38, 48.53] },
    wynik: { status: "nietrafiona", data: "2026-11-12", komentarz: "12 lis srebro zamknęło dzień na 50,02 USD, poniżej S1 51,38, zanim cena dotknęła celu R1 54,73 (najwyżej 53,72). Źródło ceny: świece dzienne CNBC.", komentarz_en: "On 12 Nov silver closed at $50.02, below S1 $51.38, before reaching the R1 target of $54.73 (high $53.72). Price source: CNBC daily candles." },
    scenariusze: [
      { typ: "wzrostowy", tekst: "Bazowo wzrost do 54,73 USD (maksimum z 23 października), a wyżej do 57,97 (maksimum z 22 października).", tekst_en: "Base case: a rise to $54.73 (the 23 October high), and higher to $57.97 (the 22 October high)." },
      { typ: "spadkowy", tekst: "Zamknięcie dnia poniżej 51,38 USD (minimum z 9 listopada) unieważnia scenariusz i otwiera drogę do 48,53 (minimum z 3 listopada).", tekst_en: "A daily close below $51.38 (the 9 November low) invalidates the setup and opens the way to $48.53 (the 3 November low)." }
    ],
    tresc: [
      "Srebro zamknęło poniedziałek na 53,40 USD, powyżej 52,50, więc poprzednia analiza spadkowa została rozliczona jako nietrafiona. Metal zyskał w poniedziałek około 2,7%, razem ze złotem, które doszło do najwyższego poziomu od 21 października.",
      "Tańsza ropa po nadziejach na porozumienie USA z Iranem zmniejsza obawy inflacyjne, a słabszy dolar wspiera metale. We wtorek rano srebro kosztuje około 53,22 USD (−0,3% według Trading Economics).",
      "Dziś o 14:30 inflacja CPI w USA; rynek wycenia około 84% szans na grudniową podwyżkę stóp Fed. Średnia z 20 dni jest przy 54,60. Opory to 54,73 i 57,97, wsparcia 51,38 i 48,53."
    ],
    tresc_en: [
      "Silver closed Monday at $53.40, above $52.50, so the previous bearish analysis was settled as a miss. The metal gained about 2.7% on Monday, together with gold, which reached its highest level since 21 October.",
      "Cheaper oil on hopes of a US-Iran deal eases inflation fears, and a weaker dollar supports metals. On Tuesday morning silver trades around $53.22 (−0.3% according to Trading Economics).",
      "US CPI inflation is due today at 14:30; markets price about 84% odds of a December Fed hike. The 20-day average is near $54.60. Resistance is at $54.73 and $57.97, support at $51.38 and $48.53."
    ],
    zrodla: [
      { nazwa: "Trading Economics: złoto i srebro przed odczytem CPI (10 lis 2026)", url: "https://tradingeconomics.com/commodity/gold" },
      { nazwa: "CNBC: świece dzienne srebra (maksima i minima z danych wykresów na stronie)", url: "https://www.cnbc.com/quotes/XAG=" }
    ]
  },
  {
    id: "2026-11-10-dax", instrument: "dax", data: "2026-11-10", interwal: "D1",
    kierunek: "wzrostowy", ai: true, szkic: true,
    tytul: "DAX nad 26 200, celem rekord 26 693", tytul_en: "DAX above 26,200, eyeing the 26,693 record",
    lead: "DAX zyskał w poniedziałek 1,7% i zamknął się na 26 267. Dopóki indeks nie zamknie dnia poniżej poniedziałkowego minimum 25 793, bazą jest powrót do maksimum z 5 listopada przy 26 693.",
    lead_en: "The DAX gained 1.7% on Monday and closed at 26,267. Unless the index closes a day below Monday's low of 25,793, a return to the 5 November high near 26,693 is the base case.",
    poziomy: { cena: 26267.2, opory: [26692.9], wsparcia: [25793.1, 25617.5] },
    wynik: { status: "trafiona", data: "2026-11-12", komentarz: "12 lis DAX wzrósł w ciągu sesji powyżej 26 900 pkt, nad cel R1 26 692,9, bez zamknięcia poniżej S1 25 793,1. Źródło ceny: Trading Economics (DAX Hits Record High, 12 lis 2026).", komentarz_en: "On 12 Nov the DAX rose above 26,900 intraday, past the R1 target of 26,692.9, with no close below S1 25,793.1. Price source: Trading Economics (DAX record high, 12 Nov 2026)." },
    scenariusze: [
      { typ: "wzrostowy", tekst: "Bazowo wzrost do 26 692,9 (maksimum z 5 listopada, najwyższe w danych wykresu).", tekst_en: "Base case: a rise to 26,692.9 (the 5 November high, the highest in the chart data)." },
      { typ: "spadkowy", tekst: "Zamknięcie dnia poniżej 25 793,1 (minimum z 9 listopada) unieważnia scenariusz i otwiera drogę do 25 617,5 (minimum z 6 listopada).", tekst_en: "A daily close below 25,793.1 (the 9 November low) invalidates the setup and opens the way to 25,617.5 (the 6 November low)." }
    ],
    tresc: [
      "DAX zamknął poniedziałek na 26 267, powyżej 26 223, więc poprzednia analiza spadkowa została rozliczona jako nietrafiona. Indeks odrobił piątkowe straty dzięki tańszej ropie i odbiciu spółek technologicznych; Infineon zyskał 6,3%, Siemens Energy 5,1%.",
      "Wall Street miała w poniedziałek najlepszy dzień od kwietnia, a w Azji Kospi wzrósł o ponad 5%, a Nikkei o około 3%. Średnie z 20 i 50 dni (25 682 i 25 556) są pod ceną.",
      "Dziś o 14:30 inflacja CPI w USA. Oporem jest maksimum z 5 listopada (26 692,9), wsparciami minima z 9 i 6 listopada (25 793,1 i 25 617,5)."
    ],
    tresc_en: [
      "The DAX closed Monday at 26,267, above 26,223, so the previous bearish analysis was settled as a miss. The index recovered Friday's losses on cheaper oil and a tech rebound; Infineon gained 6.3%, Siemens Energy 5.1%.",
      "Wall Street had its best day since April on Monday, and in Asia the Kospi rose more than 5% and the Nikkei about 3%. The 20- and 50-day averages (25,682 and 25,556) are below the price.",
      "US CPI inflation is due today at 14:30. Resistance is the 5 November high (26,692.9), support the 9 and 6 November lows (25,793.1 and 25,617.5)."
    ],
    zrodla: [
      { nazwa: "Trading Economics: DAX, zamknięcie 9 lis 2026", url: "https://tradingeconomics.com/germany/stock-market" },
      { nazwa: "CNBC: świece dzienne DAX (maksima, minima i średnie z danych wykresów na stronie)", url: "https://www.cnbc.com/quotes/.GDAXI" }
    ]
  },
  {
    id: "2026-11-10-sp500", instrument: "sp500", data: "2026-11-10", interwal: "D1",
    kierunek: "wzrostowy", ai: true, szkic: true,
    tytul: "S&P 500 odbija, celem 7 716", tytul_en: "S&P 500 rebounds, eyeing 7,716",
    lead: "S&P 500 zyskał w poniedziałek 2,3%, najwięcej od kwietnia, i zamknął się na 7 550. Dopóki indeks nie zamknie dnia poniżej poniedziałkowego minimum 7 422, bazą jest wzrost do maksimum z 4 listopada przy 7 716.",
    lead_en: "The S&P 500 gained 2.3% on Monday, the most since April, and closed at 7,550. Unless the index closes a day below Monday's low of 7,422, a rise to the 4 November high near 7,716 is the base case.",
    poziomy: { cena: 7568.12, opory: [7715.57, 7758.43], wsparcia: [7422.24, 7350.35] },
    wynik: { status: "nietrafiona", data: "2026-11-16", komentarz: "16 lis S&P 500 zamknął dzień na 7 416,59, poniżej S1 7 422,24, zanim cena dotknęła celu R1 7 715,57 (najwyżej 7 652,76). Źródło ceny: świece dzienne CNBC.", komentarz_en: "On 16 Nov the S&P 500 closed at 7,416.59, below S1 7,422.24, before reaching the R1 target of 7,715.57 (high 7,652.76). Price source: CNBC daily candles." },
    scenariusze: [
      { typ: "wzrostowy", tekst: "Bazowo wzrost do 7 715,57 (maksimum z 4 listopada), a wyżej do 7 758,43 (maksimum z 28 października).", tekst_en: "Base case: a rise to 7,715.57 (the 4 November high), and higher to 7,758.43 (the 28 October high)." },
      { typ: "spadkowy", tekst: "Zamknięcie dnia poniżej 7 422,24 (minimum z 9 listopada) unieważnia scenariusz i otwiera drogę do 7 350,35 (minimum z 5 listopada).", tekst_en: "A daily close below 7,422.24 (the 9 November low) invalidates the setup and opens the way to 7,350.35 (the 5 November low)." }
    ],
    tresc: [
      "S&P 500 zamknął poniedziałek na 7 549,94, powyżej 7 545,39, więc poprzednia analiza spadkowa została rozliczona jako nietrafiona. Inwestorzy odkupili spadki po wyprzedaży spółek AI; AMD zyskało 13%, Applied Materials 11,5%, Broadcom i Lam Research blisko 9%. Nvidia straciła około 5%.",
      "We wtorek rano kontrakty są stabilne (CFD około 7 568). Średnia z 20 dni (7 645) jest nad ceną, więc odbicie musi jeszcze ją pokonać.",
      "Dziś o 14:30 inflacja CPI w USA; prognoza to 0,3% m/m, a rynek wycenia około 84% szans na grudniową podwyżkę stóp Fed. Opory to 7 715,57 i 7 758,43, wsparcia 7 422,24 i 7 350,35."
    ],
    tresc_en: [
      "The S&P 500 closed Monday at 7,549.94, above 7,545.39, so the previous bearish analysis was settled as a miss. Investors bought the dip after the AI selloff; AMD gained 13%, Applied Materials 11.5%, Broadcom and Lam Research near 9%. Nvidia fell about 5%.",
      "On Tuesday morning futures are steady (CFD around 7,568). The 20-day average (7,645) is above the price, so the rebound still has to clear it.",
      "US CPI inflation is due today at 14:30; the forecast is 0.3% m/m, and markets price about 84% odds of a December Fed hike. Resistance is at 7,715.57 and 7,758.43, support at 7,422.24 and 7,350.35."
    ],
    zrodla: [
      { nazwa: "Trading Economics: rynek akcji USA, zamknięcie 9 lis i kontrakty 10 lis 2026", url: "https://tradingeconomics.com/united-states/stock-market" },
      { nazwa: "CNBC: świece dzienne S&P 500 (maksima, minima i średnie z danych wykresów na stronie)", url: "https://www.cnbc.com/quotes/.SPX" }
    ]
  },
  {
    id: "2026-11-09-zloto", instrument: "xauusd", data: "2026-11-09", interwal: "D1",
    kierunek: "wzrostowy", ai: true, szkic: true,
    tytul: "Złoto znów nad 4 100, celem 4 205", tytul_en: "Gold above $4,100 again, eyeing $4,205",
    lead: "Złoto zamknęło piątek na 4 066 USD po danych z rynku pracy, ale w poniedziałek rano wraca nad 4 100. Dopóki cena nie zamknie dnia poniżej piątkowego minimum 4 031, bazą jest wzrost do maksimum z 9 października przy 4 205.",
    lead_en: "Gold closed Friday at $4,066 after the jobs data, but returns above $4,100 on Monday morning. Unless the price closes a day below Friday's low of $4,031, a rise to the 9 October high near $4,205 is the base case.",
    poziomy: { cena: 4110.93, opory: [4205.61, 4223.95], wsparcia: [4031.06, 3978.13] },
    wynik: { status: "nietrafiona", data: "2026-11-11", komentarz: "11 lis złoto zamknęło dzień na 3 987,22 USD, poniżej S1 4 031,06, zanim cena dotknęła celu R1 4 205,61 (najwyżej 4 147,29). Źródło ceny: świece dzienne CNBC.", komentarz_en: "On 11 Nov gold closed at $3,987.22, below S1 $4,031.06, before reaching the R1 target of $4,205.61 (high $4,147.29). Price source: CNBC daily candles." },
    scenariusze: [
      { typ: "wzrostowy", tekst: "Bazowo wzrost do 4 205,61 USD (maksimum z 9 października), a wyżej do 4 223,95 (maksimum z 2 października).", tekst_en: "Base case: a rise to $4,205.61 (the 9 October high), and higher to $4,223.95 (the 2 October high)." },
      { typ: "spadkowy", tekst: "Zamknięcie dnia poniżej 4 031,06 USD (minimum z 6 listopada) unieważnia scenariusz i otwiera drogę do 3 978,13 (minimum z 23 października).", tekst_en: "A daily close below $4,031.06 (the 6 November low) invalidates the setup and opens the way to $3,978.13 (the 23 October low)." }
    ],
    tresc: [
      "Złoto zamknęło piątek na 4 066,28 USD, poniżej 4 074,90, więc poprzednia analiza wzrostowa została rozliczona jako nietrafiona. Mocny raport z rynku pracy (165 tys. miejsc pracy) wzmocnił dolara i oczekiwania podwyżki stóp Fed.",
      "W poniedziałek rano złoto kosztuje około 4 111 USD (+1,0% według Trading Economics). Tańsza ropa po słowach Trumpa o małym prawdopodobieństwie nowych uderzeń na Iran zmniejsza obawy inflacyjne. W ubiegłym tygodniu złoto zyskało około 5%.",
      "We wtorek inflacja CPI w USA, w piątek ceny producentów. Oporami są maksima z 9 i 2 października (4 205,61 i 4 223,95), wsparciami piątkowe minimum 4 031,06 i 3 978,13."
    ],
    tresc_en: [
      "Gold closed Friday at $4,066.28, below $4,074.90, so the previous bullish analysis was settled as a miss. The strong jobs report (165k jobs) lifted the dollar and expectations of a Fed hike.",
      "On Monday morning gold trades around $4,111 (+1.0% according to Trading Economics). Cheaper oil after Trump said new strikes on Iran are unlikely eases inflation fears. Last week gold gained about 5%.",
      "US CPI inflation is due Tuesday and producer prices on Friday. Resistance is at the 9 and 2 October highs ($4,205.61 and $4,223.95), support at Friday's low of $4,031.06 and $3,978.13."
    ],
    zrodla: [
      { nazwa: "Trading Economics: złoto w poniedziałek nad 4 100 USD (9 lis 2026)", url: "https://tradingeconomics.com/commodity/gold" },
      { nazwa: "CNBC: świece dzienne złota (maksima i minima z danych wykresów na stronie)", url: "https://www.cnbc.com/quotes/XAU=" }
    ]
  },
  {
    id: "2026-11-09-gbpusd", instrument: "gbpusd", data: "2026-11-09", interwal: "D1",
    kierunek: "spadkowy", ai: true, szkic: true,
    tytul: "Funt pod 1,34 po danych z USA, celem 1,3269", tytul_en: "Sterling below 1.34 after US data, eyeing 1.3269",
    lead: "GBP/USD spadł w piątek do 1,3339 po mocnym raporcie z rynku pracy w USA. Dopóki kurs jest pod piątkowym maksimum 1,3463, bazą jest zejście do minimum z 28 października przy 1,3269.",
    lead_en: "GBP/USD fell to 1.3339 on Friday after the strong US jobs report. While the pair stays below Friday's high of 1.3463, a drop to the 28 October low near 1.3269 is the base case.",
    poziomy: { cena: 1.3379, opory: [1.3463, 1.3506], wsparcia: [1.3269, 1.3132] },
    wynik: { status: "trafiona", data: "2026-11-11", komentarz: "11 lis GBP/USD spadł do 1,3263, poniżej celu S1 1,3269, bez zamknięcia powyżej R1 1,3463. Źródło ceny: świece dzienne CNBC.", komentarz_en: "On 11 Nov GBP/USD fell to 1.3263, below the S1 target of 1.3269, with no close above R1 1.3463. Price source: CNBC daily candles." },
    scenariusze: [
      { typ: "spadkowy", tekst: "Bazowo spadek do 1,3269 (minimum z 28 października), a niżej do 1,3132 (minimum z 14 października).", tekst_en: "Base case: a drop to 1.3269 (the 28 October low), and lower to 1.3132 (the 14 October low)." },
      { typ: "wzrostowy", tekst: "Zamknięcie dnia powyżej 1,3463 (maksimum z 6 listopada) unieważnia scenariusz i otwiera drogę do 1,3506 (maksimum z 5 listopada).", tekst_en: "A daily close above 1.3463 (the 6 November high) invalidates the setup and opens the way to 1.3506 (the 5 November high)." }
    ],
    tresc: [
      "GBP/USD zamknął piątek na 1,3349, poniżej 1,3376, więc poprzednia analiza wzrostowa została rozliczona jako nietrafiona. Po podwyżce BoE do 4,00% funt doszedł do 1,3506, ale mocne dane z USA odwróciły ruch.",
      "Dolar zyskał w piątek około 0,7%, bo rynek mocniej wycenia grudniową podwyżkę stóp Fed. W poniedziałek rano kurs jest przy 1,3379 (Trading Economics).",
      "We wtorek inflacja CPI w USA. Opory to 1,3463 i 1,3506 (maksima z 6 i 5 listopada), wsparcia 1,3269 i 1,3132 (minima z października)."
    ],
    tresc_en: [
      "GBP/USD closed Friday at 1.3349, below 1.3376, so the previous bullish analysis was settled as a miss. After the BoE hike to 4.00% sterling reached 1.3506, but the strong US data reversed the move.",
      "The dollar gained about 0.7% on Friday as markets priced a December Fed hike more strongly. On Monday morning the pair is at 1.3379 (Trading Economics).",
      "US CPI inflation is due Tuesday. Resistance is at 1.3463 and 1.3506 (the 6 and 5 November highs), support at 1.3269 and 1.3132 (October lows)."
    ],
    zrodla: [
      { nazwa: "Trading Economics: waluty, 9 lis 2026", url: "https://tradingeconomics.com/currencies" },
      { nazwa: "CNBC: świece dzienne GBP/USD (maksima i minima z danych wykresów na stronie)", url: "https://www.cnbc.com/quotes/GBP=" }
    ]
  },
  {
    id: "2026-11-09-bitcoin", instrument: "btcusd", data: "2026-11-09", interwal: "D1",
    kierunek: "spadkowy", ai: true, szkic: true,
    tytul: "Bitcoin przy 74 000, celem 73 005", tytul_en: "Bitcoin near $74,000, eyeing $73,005",
    lead: "Bitcoin spadł w weekend do 73 477 USD i w poniedziałek rano kosztuje około 74 250. Dopóki cena jest pod piątkowym maksimum 76 306, bazą jest zejście do sierpniowego minimum przy 73 005.",
    lead_en: "Bitcoin fell to $73,477 over the weekend and trades around $74,250 on Monday morning. While the price stays below Friday's high of $76,306, a drop to the August low near $73,005 is the base case.",
    poziomy: { cena: 74249.8, opory: [76306.3, 77699], wsparcia: [73004.7, 68853.2] },
    wynik: { status: "trafiona", data: "2026-11-10", komentarz: "10 lis bitcoin spadł do 72 643,5 USD, poniżej celu S1 73 004,7, bez zamknięcia powyżej R1 76 306,3. Źródło ceny: świece dzienne Coinbase.", komentarz_en: "On 10 Nov bitcoin fell to $72,643.5, below the S1 target of $73,004.7, with no close above R1 $76,306.3. Price source: Coinbase daily candles." },
    scenariusze: [
      { typ: "spadkowy", tekst: "Bazowo spadek do 73 004,7 USD (minimum z 21 sierpnia), a niżej do 68 853 (minimum z 20 sierpnia).", tekst_en: "Base case: a drop to $73,004.7 (the 21 August low), and lower to $68,853 (the 20 August low)." },
      { typ: "wzrostowy", tekst: "Zamknięcie dnia powyżej 76 306 USD (maksimum z 6 listopada) unieważnia scenariusz i otwiera drogę do 77 699 (minimum z 29 października).", tekst_en: "A daily close above $76,306 (the 6 November high) invalidates the setup and opens the way to $77,699 (the 29 October low)." }
    ],
    tresc: [
      "Bitcoin spadł w piątek do 74 722 USD, poniżej celu 74 888, więc poprzednia analiza spadkowa została rozliczona jako trafiona. W niedzielę cena zeszła do 73 477, a w poniedziałek rano jest przy 74 250 (świece Coinbase).",
      "Słabość kryptowalut trwa od wyprzedaży spółek AI po wyborach w USA, a mocne dane z rynku pracy wzmocniły dolara. Średnia z 20 dni jest przy 78 540, wyraźnie nad ceną.",
      "We wtorek inflacja CPI w USA. Opory to 76 306 i 77 699, wsparcia sierpniowe minima 73 005 i 68 853."
    ],
    tresc_en: [
      "Bitcoin fell to $74,722 on Friday, below the $74,888 target, so the previous bearish analysis was settled as a hit. On Sunday the price dropped to $73,477, and on Monday morning it is near $74,250 (Coinbase candles).",
      "Crypto weakness has lasted since the AI stock selloff after the US elections, and strong jobs data lifted the dollar. The 20-day average is near $78,540, well above the price.",
      "US CPI inflation is due Tuesday. Resistance is at $76,306 and $77,699, support at the August lows of $73,005 and $68,853."
    ],
    zrodla: [
      { nazwa: "Coinbase: świece dzienne BTC/USD (maksima i minima z danych wykresów na stronie)", url: "https://www.coinbase.com/price/bitcoin" }
    ]
  },
  {
    id: "2026-11-06-dax", instrument: "dax", data: "2026-11-06", interwal: "D1",
    kierunek: "spadkowy", ai: true, szkic: true,
    tytul: "DAX drugi dzień w dół, celem 25 340", tytul_en: "DAX down for a second day, eyeing 25,340",
    lead: "DAX traci w piątek ponad 2% i jest przy 25 720 pkt, bo wyprzedaż spółek technologicznych rozlała się na inne sektory. Dopóki indeks jest pod czwartkowym minimum 26 223, bazą jest zejście do dołka z 27 października przy 25 340.",
    lead_en: "The DAX loses more than 2% on Friday and stands near 25,720, as the tech selloff spreads to other sectors. While the index stays below Thursday's low of 26,223, a drop to the 27 October low near 25,340 is the base case.",
    poziomy: { cena: 25720, opory: [26223.3], wsparcia: [25340.2, 25013.5] },
    wynik: { status: "nietrafiona", data: "2026-11-09", komentarz: "9 lis DAX zamknął dzień na 26 267, powyżej R1 26 223, zanim indeks dotknął celu S1 25 340 (najniżej 25 617). Źródło ceny: świece dzienne CNBC.", komentarz_en: "On 9 Nov the DAX closed at 26,267, above R1 26,223, before reaching the S1 target of 25,340 (low 25,617). Price source: CNBC daily candles." },
    scenariusze: [
      { typ: "spadkowy", tekst: "Bazowo spadek do 25 340,2 pkt (minimum z 27 października), a niżej do 25 013,5 (minimum z 23 października).", tekst_en: "Base case: a drop to 25,340.2 (the 27 October low), and lower to 25,013.5 (the 23 October low)." },
      { typ: "wzrostowy", tekst: "Zamknięcie dnia powyżej 26 223,3 (minimum z 5 listopada) unieważnia scenariusz.", tekst_en: "A daily close above 26,223.3 (the 5 November low) invalidates the setup." }
    ],
    tresc: [
      "DAX spadł w piątek poniżej 25 877, więc czwartkowa analiza spadkowa została rozliczona jako trafiona. Według Trading Economics indeks traci ponad 2%, a obawy o ostrzejsze zasady dla AI w USA najpierw uderzyły w spółki technologiczne, a potem w inne sektory; najmocniej tracą Deutsche Post, Rheinmetall i Bayer.",
      "W czwartek Wall Street zaliczyła najgorszy dzień od kwietnia 2025, a w piątek Nikkei stracił prawie 6%. Kontrakty w USA odbijają przed raportem z rynku pracy (Nasdaq 100 +1,5%).",
      "O 14:30 raport z rynku pracy w USA (prognoza 65 tys.). Wsparcia to październikowe minima 25 340 i 25 014, a oporem czwartkowe minimum 26 223."
    ],
    tresc_en: [
      "The DAX fell below 25,877 on Friday, so Thursday's bearish analysis was settled as a hit. According to Trading Economics the index loses more than 2%: fears of tighter US AI rules first hit tech stocks and then spread to other sectors, with Deutsche Post, Rheinmetall and Bayer among the biggest decliners.",
      "On Thursday Wall Street had its worst day since April 2025, and on Friday the Nikkei lost almost 6%. US futures rebound ahead of the jobs report (Nasdaq 100 +1.5%).",
      "The US jobs report is due at 14:30 (forecast 65k). Support is at the October lows of 25,340 and 25,014, resistance at Thursday's low of 26,223."
    ],
    zrodla: [
      { nazwa: "Trading Economics: DAX Slips for 2nd Day (6 lis 2026)", url: "https://tradingeconomics.com/germany/stock-market" },
      { nazwa: "CNBC: świece dzienne DAX (minima z danych wykresów na stronie)", url: "https://www.cnbc.com/quotes/.GDAXI" }
    ]
  },
  {
    id: "2026-11-06-sp500", instrument: "sp500", data: "2026-11-06", interwal: "D1",
    kierunek: "spadkowy", ai: true, szkic: true,
    tytul: "S&P 500 po najgorszym dniu od 2025 roku, celem 7 238", tytul_en: "S&P 500 after its worst day since 2025, eyeing 7,238",
    lead: "S&P 500 stracił w czwartek 4,3% i zamknął się na 7 354 pkt. Dopóki indeks jest pod przełamanym wsparciem 7 545 (minimum z 3 listopada), bazą jest zejście do czerwcowego dołka przy 7 238.",
    lead_en: "The S&P 500 lost 4.3% on Thursday and closed at 7,354. While the index stays below the broken 7,545 support (the 3 November low), a drop to the June low near 7,238 is the base case.",
    poziomy: { cena: 7347.18, opory: [7545.39, 7622.1], wsparcia: [7237.85, 7174.12] },
    wynik: { status: "nietrafiona", data: "2026-11-09", komentarz: "9 lis S&P 500 zamknął dzień na 7 549,94, powyżej R1 7 545,39, zanim indeks dotknął celu S1 7 237,85 (najniżej 7 369,55). Źródło ceny: świece dzienne CNBC.", komentarz_en: "On 9 Nov the S&P 500 closed at 7,549.94, above R1 7,545.39, before reaching the S1 target of 7,237.85 (low 7,369.55). Price source: CNBC daily candles." },
    scenariusze: [
      { typ: "spadkowy", tekst: "Bazowo spadek do 7 237,85 pkt (minimum z 9 czerwca), a niżej do 7 174,12 (minimum z 4 maja).", tekst_en: "Base case: a drop to 7,237.85 (the 9 June low), and lower to 7,174.12 (the 4 May low)." },
      { typ: "wzrostowy", tekst: "Zamknięcie dnia powyżej 7 545,39 (minimum z 3 listopada) unieważnia scenariusz i otwiera drogę do 7 622 (średnia ze 100 sesji).", tekst_en: "A daily close above 7,545.39 (the 3 November low) invalidates the setup and opens the way to 7,622 (the 100-session average)." }
    ],
    tresc: [
      "S&P 500 zamknął czwartek na 7 353,73 (−4,3%), a poprzednia analiza spadkowa z celem 7 500 została rozliczona jako trafiona. To najgorszy dzień od zawirowań celnych z kwietnia 2025.",
      "Wyprzedaż prowadziły spółki chipowe i AI (indeks PHLX −11%) na obawach, że Kongres z większością Demokratów zaostrzy zasady dla centrów danych. VIX wzrósł o ponad 60%. W piątek rano kontrakty lekko odbijają, prawdopodobnie technicznie.",
      "Dziś o 14:30 raport z rynku pracy w USA (prognoza 65 tys.). Po tak dużym spadku możliwe są gwałtowne odbicia, więc unieważnienie leży na przełamanym wsparciu 7 545."
    ],
    tresc_en: [
      "The S&P 500 closed Thursday at 7,353.73 (−4.3%), and the previous bearish analysis with a 7,500 target was settled as a hit. It was the worst day since the tariff turmoil of April 2025.",
      "Chip and AI stocks led the selloff (PHLX index −11%) on fears that a Democratic-majority Congress will tighten rules for data centres. The VIX jumped more than 60%. On Friday morning futures rebound slightly, probably on technical buying.",
      "The US jobs report is due today at 14:30 (forecast 65k). After such a big drop sharp rebounds are possible, so the invalidation sits at the broken 7,545 support."
    ],
    zrodla: [
      { nazwa: "Trading Economics: kontrakty w USA po najgorszym dniu od kwietnia 2025 (6 lis 2026)", url: "https://tradingeconomics.com/united-states/stock-market" },
      { nazwa: "Yahoo Finance: Dow plunges 1,800 points, Nasdaq enters correction in AI trade meltdown (5 lis 2026)", url: "https://finance.yahoo.com/markets/live/stock-market-today-thursday-november-5-dow-sp-500-nasdaq-oil-rises-chip-stocks-141439950.html" },
      { nazwa: "CNBC: świece dzienne S&P 500 (maksima, minima i średnie z danych wykresów na stronie)", url: "https://www.cnbc.com/quotes/.SPX" }
    ]
  },
  {
    id: "2026-11-06-nasdaq", instrument: "nasdaq", data: "2026-11-06", interwal: "D1",
    kierunek: "neutralny", ai: true, szkic: true,
    tytul: "Nasdaq 100 w korekcie, zakres 26 606–27 967", tytul_en: "Nasdaq 100 in a correction, range 26,606–27,967",
    lead: "Nasdaq 100 stracił w czwartek 6,4% i wszedł w korektę. Po takim spadku bazą jest konsolidacja między czwartkowym minimum 26 606 a przełamanym wsparciem 27 967.",
    lead_en: "The Nasdaq 100 lost 6.4% on Thursday and entered a correction. After such a drop, consolidation between Thursday's low of 26,606 and the broken 27,967 support is the base case.",
    poziomy: { cena: 26797.45, opory: [27967.4], wsparcia: [26606.4] },
    wynik: { status: "nietrafiona", data: "2026-11-11", komentarz: "11 lis Nasdaq 100 zamknął dzień na 28 374,3, powyżej górnej granicy zakresu R1 27 967,4. Świeca dzienna zamknęła się poza zakresem S1–R1. Źródło ceny: świece dzienne CNBC.", komentarz_en: "On 11 Nov the Nasdaq 100 closed at 28,374.3, above the R1 upper bound of 27,967.4. The daily candle closed outside the S1–R1 range. Price source: CNBC daily candles." },
    scenariusze: [
      { typ: "neutralny", tekst: "Bazowo konsolidacja: żadne zamknięcie dnia poza zakresem 26 606,4 (minimum z 5 listopada) – 27 967,4 (minimum z 2 listopada) przez 10 sesji.", tekst_en: "Base case: consolidation, with no daily close outside the 26,606.4 (the 5 November low) – 27,967.4 (the 2 November low) range for 10 sessions." },
      { typ: "spadkowy", tekst: "Zamknięcie dnia poniżej 26 606,4 oznacza dalszą wyprzedaż spółek AI.", tekst_en: "A daily close below 26,606.4 means the AI stock selloff continues." },
      { typ: "wzrostowy", tekst: "Zamknięcie dnia powyżej 27 967,4 oznacza szybkie odrobienie strat.", tekst_en: "A daily close above 27,967.4 means losses are quickly recovered." }
    ],
    tresc: [
      "Nasdaq 100 zamknął czwartek na 26 629,8 (−6,4%), poniżej 27 967, więc poprzednia analiza wzrostowa została rozliczona jako nietrafiona. Według Yahoo Finance indeks wszedł w korektę, a indeks półprzewodników PHLX stracił około 11%.",
      "Inwestorzy indywidualni sprzedali akcje za około 358 mln USD netto, najwięcej od 2020 roku, a fundusze realizowały zyski z 2026. W piątek rano kontrakty odbijają (notowanie CFD około 26 797), a w Tokio Nikkei traci prawie 6% na spadkach spółek AI.",
      "Dziś raport z rynku pracy w USA. Zakres 26 606–27 967 wyznaczają czwartkowe minimum i poniedziałkowe minimum, które teraz jest oporem."
    ],
    tresc_en: [
      "The Nasdaq 100 closed Thursday at 26,629.8 (−6.4%), below 27,967, so the previous bullish analysis was settled as a miss. According to Yahoo Finance the index entered a correction, and the PHLX semiconductor index lost about 11%.",
      "Retail investors net sold about $358m of stocks, the most since 2020, and funds locked in 2026 profits. On Friday morning futures rebound (CFD around 26,797), while in Tokyo the Nikkei loses almost 6% on AI stocks.",
      "The US jobs report is due today. The 26,606–27,967 range is set by Thursday's low and Monday's low, which is now resistance."
    ],
    zrodla: [
      { nazwa: "Yahoo Finance: Dow plunges 1,800 points, Nasdaq enters correction in AI trade meltdown (5 lis 2026)", url: "https://finance.yahoo.com/markets/live/stock-market-today-thursday-november-5-dow-sp-500-nasdaq-oil-rises-chip-stocks-141439950.html" },
      { nazwa: "Trading Economics: kontrakty w USA po najgorszym dniu od kwietnia 2025 (6 lis 2026)", url: "https://tradingeconomics.com/united-states/stock-market" },
      { nazwa: "CNBC: świece dzienne Nasdaq 100 (minima z danych wykresów na stronie)", url: "https://www.cnbc.com/quotes/.NDX" }
    ]
  },
  {
    id: "2026-11-06-bitcoin", instrument: "btcusd", data: "2026-11-06", interwal: "D1",
    kierunek: "spadkowy", ai: true, szkic: true,
    tytul: "Bitcoin pod 76 000, celem 74 888", tytul_en: "Bitcoin below $76,000, eyeing $74,888",
    lead: "Bitcoin zamknął czwartek na 75 969 USD po spadku razem z giełdami i w piątek rano kosztuje około 75 600. Dopóki cena jest pod 77 699, bazą jest zejście do wrześniowego minimum przy 74 888.",
    lead_en: "Bitcoin closed Thursday at $75,969 after falling with stocks and trades around $75,600 on Friday morning. While the price stays below $77,699, a drop to the September low near $74,888 is the base case.",
    poziomy: { cena: 75617.36, opory: [77699, 81130.8], wsparcia: [74887.5, 73004.7] },
    wynik: { status: "trafiona", data: "2026-11-06", komentarz: "6 lis bitcoin spadł do 74 722 USD, poniżej celu S1 74 887,5, bez zamknięcia powyżej R1 77 699. Źródło ceny: świece dzienne Coinbase.", komentarz_en: "On 6 Nov bitcoin fell to $74,722, below the S1 target of $74,887.5, with no close above R1 $77,699. Price source: Coinbase daily candles." },
    scenariusze: [
      { typ: "spadkowy", tekst: "Bazowo spadek do 74 887,5 USD (minimum z 15 września), a niżej do 73 004,7 (minimum z 21 sierpnia).", tekst_en: "Base case: a drop to $74,887.5 (the 15 September low), and lower to $73,004.7 (the 21 August low)." },
      { typ: "wzrostowy", tekst: "Zamknięcie dnia powyżej 77 699 USD (minimum z 29 października) unieważnia scenariusz i otwiera drogę do 81 131 (maksimum z 4 listopada).", tekst_en: "A daily close above $77,699 (the 29 October low) invalidates the setup and opens the way to $81,131 (the 4 November high)." }
    ],
    tresc: [
      "Bitcoin zamknął czwartek na 75 969 USD, poniżej 77 699, więc poprzednia analiza wzrostowa została rozliczona jako nietrafiona. W piątek rano kosztuje około 75 600 USD (Gemini), po minimum 75 100.",
      "Kryptowaluty spadały razem z wyprzedażą spółek AI na Wall Street; VIX wzrósł o ponad 60%. Najbliższe wsparcia to wrześniowe i sierpniowe minima 74 888 i 73 005.",
      "Dziś raport z rynku pracy w USA. Ryzykiem dla scenariusza jest odbicie na giełdach, jeśli dane uspokoją rynek."
    ],
    tresc_en: [
      "Bitcoin closed Thursday at $75,969, below $77,699, so the previous bullish analysis was settled as a miss. On Friday morning it trades around $75,600 (Gemini), after a low of $75,100.",
      "Crypto fell together with the AI stock selloff on Wall Street; the VIX jumped more than 60%. The nearest support levels are the September and August lows at $74,888 and $73,005.",
      "The US jobs report is due today. A rebound in stocks, if the data calm markets, is the risk to this setup."
    ],
    zrodla: [
      { nazwa: "Coinbase: świece dzienne BTC/USD (maksima i minima z danych wykresów na stronie)", url: "https://www.coinbase.com/price/bitcoin" },
      { nazwa: "Gemini: notowanie BTC/USD (6 lis 2026)", url: "https://www.gemini.com/prices/bitcoin" }
    ]
  },
  {
    id: "2026-11-05-dax", instrument: "dax", data: "2026-11-05", interwal: "D1",
    kierunek: "spadkowy", ai: true, szkic: true,
    tytul: "DAX zawraca spod rekordu, celem 25 877", tytul_en: "DAX turns back from its record, eyeing 25,877",
    lead: "DAX ustanowił w czwartek rekord przy 26 693 pkt, ale zamknął się na minusie, a wieczorem Wall Street straciła ponad 4% na wyprzedaży spółek chipowych. Dopóki indeks jest pod rekordem, bazą jest zejście do środowego minimum przy 25 877.",
    lead_en: "The DAX set a record near 26,693 on Thursday but closed lower, and in the evening Wall Street lost more than 4% in a chip stock selloff. While the index stays below the record, a drop to Wednesday's low near 25,877 is the base case.",
    poziomy: { cena: 26330, opory: [26693], wsparcia: [25876.8, 25665] },
    wynik: { status: "trafiona", data: "2026-11-06", komentarz: "6 lis DAX spadł do około 25 690–25 750 pkt (−2,2%), poniżej celu S1 25 876,8, bez zamknięcia powyżej R1 26 693. Źródło ceny: Trading Economics (notowanie CFD).", komentarz_en: "On 6 Nov the DAX fell to about 25,690–25,750 (−2.2%), below the S1 target of 25,876.8, with no close above R1 26,693. Price source: Trading Economics (CFD quote)." },
    scenariusze: [
      { typ: "spadkowy", tekst: "Bazowo spadek do 25 876,8 pkt (minimum z 4 listopada), a po zamknięciu poniżej do 25 665 (poziom trendu według onvista).", tekst_en: "Base case: a drop to 25,876.8 (the 4 November low), and after a close below it to 25,665 (the trend level according to onvista)." },
      { typ: "wzrostowy", tekst: "Zamknięcie dnia powyżej 26 693 (rekord z 5 listopada według Trading Economics) unieważnia scenariusz.", tekst_en: "A daily close above 26,693 (the 5 November record according to Trading Economics) invalidates the setup." }
    ],
    tresc: [
      "DAX doszedł w czwartek do rekordu 26 693 pkt, więc poprzednia analiza wzrostowa z celem 26 628 została rozliczona jako trafiona. Po południu indeks zawrócił i zamknął się około 26 330 (−0,4%): Infineon stracił ponad 10%, Siemens Energy ponad 5%, a Rheinmetall ponad 16% po drugim w tym roku ostrzeżeniu o zyskach.",
      "Wieczorem S&P 500 spadł o około 4,5%, a Nasdaq 100 o ponad 6%: indeks półprzewodników PHLX stracił około 11% na obawach, że Kongres z większością Demokratów zaostrzy zasady dla centrów danych AI. VIX wzrósł o ponad 60%.",
      "W piątek o 14:30 raport z rynku pracy w USA (prognoza 65 tys.). Ryzykiem dla scenariusza jest szybkie odbicie po wyprzedaży, jeśli dane uspokoją rynek."
    ],
    tresc_en: [
      "The DAX reached a record of 26,693 on Thursday, so the previous bullish analysis with a 26,628 target was settled as a hit. In the afternoon the index turned back and closed around 26,330 (−0.4%): Infineon lost more than 10%, Siemens Energy more than 5% and Rheinmetall more than 16% after its second profit warning this year.",
      "In the evening the S&P 500 fell about 4.5% and the Nasdaq 100 more than 6%: the PHLX semiconductor index lost about 11% on fears that a Democratic-majority Congress will tighten rules for AI data centres. The VIX jumped more than 60%.",
      "Friday at 14:30 brings the US jobs report (forecast 65k). A quick rebound after the selloff, if the data calm markets, is the risk to this setup."
    ],
    zrodla: [
      { nazwa: "Trading Economics: DAX Retreats (5 lis 2026)", url: "https://tradingeconomics.com/germany/stock-market" },
      { nazwa: "Yahoo Finance: Dow plunges 1,800 points, Nasdaq enters correction in AI trade meltdown (5 lis 2026)", url: "https://finance.yahoo.com/markets/live/stock-market-today-thursday-november-5-dow-sp-500-nasdaq-oil-rises-chip-stocks-141439950.html" },
      { nazwa: "CNBC: świece dzienne DAX (minimum z 4 listopada)", url: "https://www.cnbc.com/quotes/.GDAXI" },
      { nazwa: "onvista: Dax überwindet letzte Hürde vor einem Anstieg auf 26.000 Punkte (29 paź 2026)", url: "https://www.onvista.de/news/2026/10-29-dax-ueberwindet-letzte-huerde-vor-einem-anstieg-auf-26-000-punkte-41123281-19-26569831" }
    ]
  },
  {
    id: "2026-11-05-zloto", instrument: "xauusd", data: "2026-11-05", interwal: "D1",
    kierunek: "wzrostowy", ai: true, szkic: true,
    tytul: "Złoto wraca nad 4 100, celem 4 205", tytul_en: "Gold back above $4,100, eyeing $4,205",
    lead: "Złoto zyskało w środę 3,3% i w czwartek rano kosztuje około 4 124 USD, najwięcej od dwóch tygodni. Dopóki cena trzyma się nad średnią z 20 sesji (4 075), bazą jest wzrost do maksimum z 9 października przy 4 205.",
    lead_en: "Gold gained 3.3% on Wednesday and trades around $4,124 on Thursday morning, a two-week high. While the price holds above its 20-session average ($4,075), a rise to the 9 October high near $4,205 is the base case.",
    poziomy: { cena: 4123.69, opory: [4205.61, 4223.95], wsparcia: [4074.9, 4005.76] },
    wynik: { status: "nietrafiona", data: "2026-11-06", komentarz: "6 lis złoto zamknęło dzień na 4 066,28 USD, poniżej S1 4 074,90, zanim cena dotknęła celu R1 4 205,61 (najwyżej 4 144,89). Źródło ceny: świece dzienne CNBC.", komentarz_en: "On 6 Nov gold closed at $4,066.28, below S1 $4,074.90, before reaching the R1 target of $4,205.61 (high $4,144.89). Price source: CNBC daily candles." },
    scenariusze: [
      { typ: "wzrostowy", tekst: "Bazowo wzrost do 4 205,61 USD (maksimum z 9 października), a wyżej do 4 223,95 (maksimum z 2 października).", tekst_en: "Base case: a rise to $4,205.61 (the 9 October high), and higher to $4,223.95 (the 2 October high)." },
      { typ: "spadkowy", tekst: "Zamknięcie dnia poniżej 4 074,90 USD (średnia z 20 sesji) unieważnia scenariusz i otwiera drogę do 4 005,76 (minimum z 29 października).", tekst_en: "A daily close below $4,074.90 (the 20-session average) invalidates the setup and opens the way to $4,005.76 (the 29 October low)." }
    ],
    tresc: [
      "Złoto zamknęło środę na 4 059,66 USD (+3,3%), a poprzednia analiza spadkowa została rozliczona jako nietrafiona. W czwartek rano kosztuje około 4 124 USD (+1,6% według Trading Economics), najwyżej od dwóch tygodni.",
      "Wsparciem są słabszy dolar, spadające rentowności i nadzieje na koniec konfliktu USA z Iranem po wygranej Demokratów. Pierwszym oporem jest maksimum z 9 października (4 205,61), a wsparciem średnia z 20 sesji (4 074,90).",
      "Ryzykiem jest piątkowy raport z rynku pracy w USA: rynek wycenia 79% szans na grudniową podwyżkę stóp Fed."
    ],
    tresc_en: [
      "Gold closed Wednesday at $4,059.66 (+3.3%), and the previous bearish analysis was settled as a miss. On Thursday morning it trades around $4,124 (+1.6% according to Trading Economics), a two-week high.",
      "A weaker dollar, falling yields and hopes of an end to the US-Iran conflict after the Democrats' win support the metal. The first resistance is the 9 October high ($4,205.61), and support is the 20-session average ($4,074.90).",
      "The risk is Friday's US jobs report: markets price a 79% chance of a December Fed hike."
    ],
    zrodla: [
      { nazwa: "Trading Economics: Gold Extends Gain on US-Iran Optimism (5 lis 2026)", url: "https://tradingeconomics.com/commodity/gold" },
      { nazwa: "CNBC: świece dzienne złota (XAU/USD) (maksima, minima i średnie z danych wykresów na stronie)", url: "https://www.cnbc.com/quotes/XAU=" }
    ]
  },
  {
    id: "2026-11-05-nasdaq", instrument: "nasdaq", data: "2026-11-05", interwal: "D1",
    kierunek: "wzrostowy", ai: true, szkic: true,
    tytul: "Nasdaq 100 odbija, celem 28 830", tytul_en: "Nasdaq 100 rebounds, eyeing 28,830",
    lead: "Nasdaq 100 zamknął środę na 28 437 pkt po wzroście o 0,9%. Dopóki indeks jest nad poniedziałkowym dołkiem 27 967, bazą jest powrót do środowego maksimum przy 28 830.",
    lead_en: "The Nasdaq 100 closed Wednesday at 28,437 after a 0.9% gain. While the index stays above Monday's low of 27,967, a return to Wednesday's high near 28,830 is the base case.",
    poziomy: { cena: 28437.2, opory: [28829.7, 29404.4], wsparcia: [27967.4, 27645] },
    wynik: { status: "nietrafiona", data: "2026-11-05", komentarz: "5 lis Nasdaq 100 zamknął dzień na 26 629,8 (−6,4%), poniżej S1 27 967,4, zanim indeks dotknął celu R1 28 829,7. Źródło ceny: świece dzienne CNBC.", komentarz_en: "On 5 Nov the Nasdaq 100 closed at 26,629.8 (−6.4%), below S1 27,967.4, before reaching the R1 target of 28,829.7. Price source: CNBC daily candles." },
    scenariusze: [
      { typ: "wzrostowy", tekst: "Bazowo wzrost do 28 829,7 pkt (maksimum z 4 listopada), a wyżej do 29 404,4 (maksimum z 26 października).", tekst_en: "Base case: a rise to 28,829.7 (the 4 November high), and higher to 29,404.4 (the 26 October high)." },
      { typ: "spadkowy", tekst: "Zamknięcie dnia poniżej 27 967,4 (minimum z 2 listopada) unieważnia scenariusz i otwiera drogę do 27 645 (50-tygodniowa EMA według DailyForex).", tekst_en: "A daily close below 27,967.4 (the 2 November low) invalidates the setup and opens the way to 27,645 (the 50-week EMA according to DailyForex)." }
    ],
    tresc: [
      "Nasdaq 100 zamknął środę na 28 437 pkt, powyżej 28 300, więc poprzednia analiza spadkowa została rozliczona jako nietrafiona. W ciągu dnia indeks doszedł do 28 830.",
      "Po wygranej Demokratów rynek kupował banki i Microsoft (+6,7%), a spółki chipowe traciły na obawach przed regulacją AI. W czwartek rano kontrakty są blisko zera; po sesji AppLovin rośnie, a Qualcomm spada po wynikach.",
      "Opory to 28 829,7 i 29 404,4 (maksima z 4 listopada i 26 października), wsparcia 27 967,4 (minimum z 2 listopada) i 27 645. W piątek raport z rynku pracy w USA."
    ],
    tresc_en: [
      "The Nasdaq 100 closed Wednesday at 28,437, above 28,300, so the previous bearish analysis was settled as a miss. Intraday the index reached 28,830.",
      "After the Democrats' win, investors bought banks and Microsoft (+6.7%), while chipmakers fell on fears of AI regulation. On Thursday morning futures are near flat; after the close AppLovin rose and Qualcomm fell on results.",
      "Resistance is at 28,829.7 and 29,404.4 (the 4 November and 26 October highs), support at 27,967.4 (the 2 November low) and 27,645. Friday brings the US jobs report."
    ],
    zrodla: [
      { nazwa: "Trading Economics: rynek akcji USA (5 lis 2026)", url: "https://tradingeconomics.com/united-states/stock-market" },
      { nazwa: "CNBC: świece dzienne Nasdaq 100 (maksima, minima i średnie z danych wykresów na stronie)", url: "https://www.cnbc.com/quotes/.NDX" },
      { nazwa: "DailyForex: NASDAQ 100 Monthly Forecast, November 2026", url: "https://www.dailyforex.com/forex-technical-analysis/2026/10/nasdaq100-monthly-november-2026/251175" }
    ]
  },
  {
    id: "2026-11-05-ropa", instrument: "wti", data: "2026-11-05", interwal: "D1",
    kierunek: "spadkowy", ai: true, szkic: true,
    tytul: "Ropa WTI pod 90 USD, celem 84", tytul_en: "WTI crude below $90, eyeing $84",
    lead: "WTI stracił w środę 8% i w czwartek rano kosztuje około 87,1 USD, najmniej od dwóch miesięcy. Dopóki cena jest pod 93,59, bazą jest dalszy spadek do sierpniowego minimum przy 84,11.",
    lead_en: "WTI lost 8% on Wednesday and trades around $87.1 on Thursday morning, a two-month low. While the price stays below $93.59, a further drop to the August low near $84.11 is the base case.",
    poziomy: { cena: 87.1, opory: [93.59, 97.15], wsparcia: [84.11, 80.23] },
    wynik: { status: "trafiona", data: "2026-11-10", komentarz: "10 lis ropa WTI spadła do 83,88 USD, poniżej celu S1 84,11, bez zamknięcia powyżej R1 93,59. Źródło ceny: świece dzienne CNBC.", komentarz_en: "On 10 Nov WTI crude fell to $83.88, below the S1 target of $84.11, with no close above R1 $93.59. Price source: CNBC daily candles." },
    scenariusze: [
      { typ: "spadkowy", tekst: "Bazowo spadek do 84,11 USD (minimum z 31 sierpnia), a niżej do 80,23 (minimum z 25 sierpnia).", tekst_en: "Base case: a drop to $84.11 (the 31 August low), and lower to $80.23 (the 25 August low)." },
      { typ: "wzrostowy", tekst: "Zamknięcie dnia powyżej 93,59 USD (minimum z 3 listopada) unieważnia scenariusz i otwiera drogę do 97,15 (maksimum z 4 listopada).", tekst_en: "A daily close above $93.59 (the 3 November low) invalidates the setup and opens the way to $97.15 (the 4 November high)." }
    ],
    tresc: [
      "WTI zamknął środę na 88,12 USD (−8,3%), poniżej 95, więc poprzednia analiza wzrostowa została rozliczona jako nietrafiona. W czwartek rano kosztuje około 87,1 USD (−1,2% według Trading Economics).",
      "Po porażce Republikanów rynek liczy na deeskalację z Iranem; Trump zapowiedział brak natychmiastowych nowych uderzeń, a eksport z Zatoki znów przewyższa bieżący popyt. Zapasy w USA spadły o 0,87 mln baryłek, ale nie zatrzymało to spadków.",
      "Ryzykiem dla scenariusza są nowe napięcia wokół Iranu i szybkie odbicia po tak dużym spadku. Opory to 93,59 i 97,15, wsparcia 84,11 i 80,23 (sierpniowe minima)."
    ],
    tresc_en: [
      "WTI closed Wednesday at $88.12 (−8.3%), below $95, so the previous bullish analysis was settled as a miss. On Thursday morning it trades around $87.1 (−1.2% according to Trading Economics).",
      "After the Republicans' losses, markets hope for de-escalation with Iran; Trump said there are no immediate plans for new strikes, and Gulf exports again exceed near-term demand. US stocks fell by 0.87m barrels, which did not stop the slide.",
      "Risks to the setup are new tension around Iran and sharp rebounds after such a big drop. Resistance is at $93.59 and $97.15, support at $84.11 and $80.23 (the August lows)."
    ],
    zrodla: [
      { nazwa: "Trading Economics: ropa WTI (4–5 lis 2026)", url: "https://tradingeconomics.com/commodity/crude-oil" },
      { nazwa: "CNBC: świece dzienne ropy WTI (najbliższy kontrakt) (maksima, minima i średnie z danych wykresów na stronie)", url: "https://www.cnbc.com/quotes/@CL.1" }
    ]
  },
  {
    id: "2026-11-05-bitcoin", instrument: "btcusd", data: "2026-11-05", interwal: "D1",
    kierunek: "wzrostowy", ai: true, szkic: true,
    tytul: "Bitcoin wraca nad 80 000, celem 84 856", tytul_en: "Bitcoin back above $80,000, eyeing $84,856",
    lead: "Bitcoin zamknął środę na 80 428 USD po odbiciu od 75 600. Dopóki cena nie zamknie dnia poniżej 77 699, bazą jest powrót do maksimum z 21 października przy 84 856.",
    lead_en: "Bitcoin closed Wednesday at $80,428 after rebounding from $75,600. Unless the price closes a day below $77,699, a return to the 21 October high near $84,856 is the base case.",
    poziomy: { cena: 80356.5, opory: [84856.1, 85601.1], wsparcia: [77699, 75600.6] },
    wynik: { status: "nietrafiona", data: "2026-11-05", komentarz: "5 lis bitcoin zamknął dzień na 75 969 USD, poniżej S1 77 699, zanim cena dotknęła celu R1 84 856. Źródło ceny: świece dzienne Coinbase.", komentarz_en: "On 5 Nov bitcoin closed at $75,969, below S1 $77,699, before reaching the R1 target of $84,856. Price source: Coinbase daily candles." },
    scenariusze: [
      { typ: "wzrostowy", tekst: "Bazowo wzrost do 84 856 USD (maksimum z 21 października), a wyżej do 85 601 (maksimum z 7 października).", tekst_en: "Base case: a rise to $84,856 (the 21 October high), and higher to $85,601 (the 7 October high)." },
      { typ: "spadkowy", tekst: "Zamknięcie dnia poniżej 77 699 USD (minimum z 29 października) unieważnia scenariusz i otwiera drogę do 75 600 (minimum z 4 listopada).", tekst_en: "A daily close below $77,699 (the 29 October low) invalidates the setup and opens the way to $75,600 (the 4 November low)." }
    ],
    tresc: [
      "Bitcoin zamknął środę na 80 428 USD, powyżej górnej granicy zakresu 80 000, więc poprzednia analiza neutralna została rozliczona jako nietrafiona. W środę cena spadła do 75 600, a potem odbiła o ponad 7%.",
      "Odbicie zbiegło się z rajdem na giełdach i słabszym dolarem po wyborach w USA. Średnia z 20 sesji jest przy 80 143, więc cena jest tuż nad nią.",
      "Opory to 84 856 i 85 601 (maksima z października), wsparcia 77 699 i 75 600. W piątek raport z rynku pracy w USA."
    ],
    tresc_en: [
      "Bitcoin closed Wednesday at $80,428, above the upper bound of the $80,000 range, so the previous neutral analysis was settled as a miss. On Wednesday the price fell to $75,600 and then rebounded by more than 7%.",
      "The rebound coincided with the stock rally and a weaker dollar after the US elections. The 20-session average is near $80,143, so the price is just above it.",
      "Resistance is at $84,856 and $85,601 (October highs), support at $77,699 and $75,600. Friday brings the US jobs report."
    ],
    zrodla: [
      { nazwa: "Coinbase: świece dzienne BTC/USD (maksima i minima z danych wykresów na stronie)", url: "https://www.coinbase.com/price/bitcoin" }
    ]
  },
  {
    id: "2026-11-05-gbpusd", instrument: "gbpusd", data: "2026-11-05", interwal: "D1",
    kierunek: "wzrostowy", ai: true, szkic: true,
    tytul: "Funt przy 1,35 w dniu decyzji BoE, celem 1,3550", tytul_en: "Sterling near 1.35 on BoE day, eyeing 1.3550",
    lead: "GBP/USD doszedł w środę do 1,3503 i w czwartek rano jest przy 1,3492. Rynek w ponad 96% wycenia dzisiejszą podwyżkę stóp BoE do 4,00%. Dopóki kurs jest nad 1,3376, bazą jest wzrost do 1,3550.",
    lead_en: "GBP/USD reached 1.3503 on Wednesday and is at 1.3492 on Thursday morning. Markets price a more than 96% chance of a BoE hike to 4.00% today. While the pair stays above 1.3376, a rise to 1.3550 is the base case.",
    poziomy: { cena: 1.3492, opory: [1.355, 1.36], wsparcia: [1.3376, 1.3306] },
    wynik: { status: "nietrafiona", data: "2026-11-06", komentarz: "6 lis GBP/USD zamknął dzień na 1,3349, poniżej S1 1,3376, zanim kurs dotknął celu R1 1,3550 (najwyżej 1,3506). Źródło ceny: świece dzienne CNBC.", komentarz_en: "On 6 Nov GBP/USD closed at 1.3349, below S1 1.3376, before reaching the R1 target of 1.3550 (high 1.3506). Price source: CNBC daily candles." },
    scenariusze: [
      { typ: "wzrostowy", tekst: "Bazowo wzrost do 1,3550 (opór według InstaForex).", tekst_en: "Base case: a rise to 1.3550 (resistance according to InstaForex)." },
      { typ: "spadkowy", tekst: "Zamknięcie dnia poniżej 1,3376 (minimum z 2 listopada) unieważnia scenariusz i otwiera drogę do 1,3306 (wsparcie według InstaForex).", tekst_en: "A daily close below 1.3376 (the 2 November low) invalidates the setup and opens the way to 1.3306 (support according to InstaForex)." }
    ],
    tresc: [
      "GBP/USD wzrósł w środę do 1,3503, powyżej celu 1,3489, więc poprzednia analiza wzrostowa została rozliczona jako trafiona. W czwartek rano kurs jest przy 1,3492 (Trading Economics).",
      "Dziś o 13:00 decyzja BoE: według Trading Economics rynek w ponad 96% wycenia podwyżkę z 3,75% do 4,00%, a analitycy spodziewają się głosowania 7 do 2. Inflacja w Wielkiej Brytanii wzrosła we wrześniu do 3,5%. Słabszy dolar po wyborach w USA dodatkowo wspiera funta.",
      "Ryzykiem jest ostrożny komunikat BoE przy w pełni wycenionej podwyżce. Opory to 1,3550 i 1,3600, wsparcia 1,3376 i 1,3306."
    ],
    tresc_en: [
      "GBP/USD rose to 1.3503 on Wednesday, above the 1.3489 target, so the previous bullish analysis was settled as a hit. On Thursday morning the pair is at 1.3492 (Trading Economics).",
      "The BoE decides at 13:00 today: according to Trading Economics markets price a more than 96% chance of a hike from 3.75% to 4.00%, and analysts expect a 7–2 vote. UK inflation rose to 3.5% in September. A weaker dollar after the US elections also supports sterling.",
      "The risk is a cautious BoE message with the hike fully priced in. Resistance is at 1.3550 and 1.3600, support at 1.3376 and 1.3306."
    ],
    zrodla: [
      { nazwa: "Trading Economics: stopy procentowe BoE, oczekiwania przed 5 lis 2026", url: "https://tradingeconomics.com/united-kingdom/interest-rate" },
      { nazwa: "CNBC: świece dzienne GBP/USD (maksima, minima i średnie z danych wykresów na stronie)", url: "https://www.cnbc.com/quotes/GBP=" }
    ]
  },
  {
    id: "2026-11-05-usdpln", instrument: "usdpln", data: "2026-11-05", interwal: "D1",
    kierunek: "spadkowy", ai: true, szkic: true,
    tytul: "Dolar tanieje do 3,90 zł, celem 3,8674", tytul_en: "The dollar falls to 3.90 zloty, eyeing 3.8674",
    lead: "USD/PLN spadł w środę o prawie 1% do 3,9032 po wyborach w USA. Dopóki kurs jest pod 3,9423, bazą jest zejście do minimum z 22 października przy 3,8674.",
    lead_en: "USD/PLN fell almost 1% on Wednesday to 3.9032 after the US elections. While the pair stays below 3.9423, a drop to the 22 October low near 3.8674 is the base case.",
    poziomy: { cena: 3.9039, opory: [3.9423, 3.9649], wsparcia: [3.8674, 3.8294] },
    wynik: { status: "nietrafiona", data: "2026-11-11", komentarz: "11 lis USD/PLN zamknął dzień na 3,9768, powyżej R1 3,9423, zanim kurs dotknął celu S1 3,8674 (najniżej 3,8911). Źródło ceny: świece dzienne CNBC.", komentarz_en: "On 11 Nov USD/PLN closed at 3.9768, above R1 3.9423, before reaching the S1 target of 3.8674 (low 3.8911). Price source: CNBC daily candles." },
    scenariusze: [
      { typ: "spadkowy", tekst: "Bazowo spadek do 3,8674 (minimum z 22 października), a niżej do 3,8294 (minimum z 25 września).", tekst_en: "Base case: a drop to 3.8674 (the 22 October low), and lower to 3.8294 (the 25 September low)." },
      { typ: "wzrostowy", tekst: "Zamknięcie dnia powyżej 3,9423 (maksimum z 4 listopada) unieważnia scenariusz i otwiera drogę do 3,9649 (maksimum z 28 października).", tekst_en: "A daily close above 3.9423 (the 4 November high) invalidates the setup and opens the way to 3.9649 (the 28 October high)." }
    ],
    tresc: [
      "USD/PLN zamknął środę na 3,9032, poniżej 3,92, więc poprzednia analiza wzrostowa została rozliczona jako nietrafiona. Według Trading Economics kurs spadł o prawie 1%.",
      "Dolar jest najsłabszy od pięciu tygodni (indeks około 101,2), bo rynek uważa, że Kongres z większością Demokratów ograniczy wydatki i zmniejszy potrzebę dalszych podwyżek stóp Fed.",
      "Ryzykiem jest piątkowy raport z rynku pracy w USA. Opory to 3,9423 i 3,9649, wsparcia 3,8674 i 3,8294."
    ],
    tresc_en: [
      "USD/PLN closed Wednesday at 3.9032, below 3.92, so the previous bullish analysis was settled as a miss. According to Trading Economics the pair fell almost 1%.",
      "The dollar is at a five-week low (index around 101.2), as markets expect a Democratic-majority Congress to limit spending and reduce the need for further Fed hikes.",
      "The risk is Friday's US jobs report. Resistance is at 3.9423 and 3.9649, support at 3.8674 and 3.8294."
    ],
    zrodla: [
      { nazwa: "Trading Economics: złoty (USD/PLN), 4 lis 2026", url: "https://tradingeconomics.com/poland/currency" },
      { nazwa: "Trading Economics: Dollar Weakens After Democratic Victory (5 lis 2026)", url: "https://tradingeconomics.com/united-states/currency" },
      { nazwa: "CNBC: świece dzienne USD/PLN (maksima, minima i średnie z danych wykresów na stronie)", url: "https://www.cnbc.com/quotes/PLN=" }
    ]
  },
  {
    id: "2026-11-04-dax", instrument: "dax", data: "2026-11-04", interwal: "D1",
    kierunek: "wzrostowy", ai: true, szkic: true,
    tytul: "DAX blisko rekordu, celem 26 628", tytul_en: "DAX near its record, eyeing 26,628",
    lead: "DAX zyskał w środę 2,2% do 26 438 pkt po wygranej Demokratów w USA i spadku ropy. Dopóki indeks trzyma się nad przebitym szczytem z 4 września (26 164), bazą jest test rekordu z sierpnia przy 26 628.",
    lead_en: "The DAX gained 2.2% on Wednesday to 26,438 after the Democrats' win in the US and the drop in oil. While the index holds above the broken 4 September high (26,164), a test of the August record near 26,628 is the base case.",
    poziomy: { cena: 26438, opory: [26627.7], wsparcia: [26164, 25665] },
    wynik: { status: "trafiona", data: "2026-11-05", komentarz: "5 lis DAX ustanowił rekord wszech czasów przy 26 693 pkt, powyżej celu R1 26 627,7, bez zamknięcia poniżej S1 26 164. Źródło ceny: Trading Economics (notowanie CFD).", komentarz_en: "On 5 Nov the DAX set an all-time high near 26,693, above the R1 target of 26,627.7, with no close below S1 26,164. Price source: Trading Economics (CFD quote)." },
    scenariusze: [
      { typ: "wzrostowy", tekst: "Bazowo wzrost do 26 628 pkt (rekord wszech czasów z sierpnia według Trading Economics).", tekst_en: "Base case: a rise to 26,628 (the all-time high from August according to Trading Economics)." },
      { typ: "spadkowy", tekst: "Zamknięcie dnia poniżej 26 164 (szczyt z 4 września, wcześniej opór według DZ Banku) unieważnia scenariusz i otwiera drogę do 25 665 (poziom trendu według onvista).", tekst_en: "A daily close below 26,164 (the 4 September high, earlier resistance according to DZ Bank) invalidates the setup and opens the way to 25,665 (the trend level according to onvista)." }
    ],
    tresc: [
      "DAX zamknął środę na 26 438 pkt (+2,2%), najwyżej od końca sierpnia, a poprzednia analiza wzrostowa z celem 26 164 została rozliczona jako trafiona. Prowadziły banki (Deutsche Bank +7,7%, Commerzbank +4,8%) przy spadku rentowności, słabsze były spółki technologiczne i Rheinmetall (−3%).",
      "Rynek odebrał wygraną Demokratów w Kongresie jako mniej ryzyka fiskalnego, a nadzieje na deeskalację z Iranem obniżyły ropę o prawie 8%. Rekord wszech czasów z sierpnia to 26 627,7 pkt; przebity szczyt z 4 września (26 164) jest teraz pierwszym wsparciem.",
      "Jutro dane o zamówieniach w niemieckim przemyśle, decyzja BoE i wystąpienia Lagarde oraz Lane'a z EBC, w piątek raport z rynku pracy w USA. Po tak dużym wzroście możliwa jest realizacja zysków."
    ],
    tresc_en: [
      "The DAX closed Wednesday at 26,438 (+2.2%), the highest since late August, and the previous bullish analysis with a 26,164 target was settled as a hit. Banks led (Deutsche Bank +7.7%, Commerzbank +4.8%) as yields fell, while tech stocks and Rheinmetall (−3%) lagged.",
      "Markets read the Democrats' win in Congress as lower fiscal risk, and hopes of de-escalation with Iran cut oil by almost 8%. The all-time high from August is 26,627.7; the broken 4 September high (26,164) is now the first support.",
      "Tomorrow brings German factory orders, the BoE decision and speeches by the ECB's Lagarde and Lane, and Friday the US jobs report. After such a strong rise, profit-taking is possible."
    ],
    zrodla: [
      { nazwa: "Trading Economics: DAX Joins Global Rally (4 lis 2026)", url: "https://tradingeconomics.com/germany/stock-market" },
      { nazwa: "DZ BANK / TraderFox: Technische Analyse DAX (29 paź 2026)", url: "https://www.dzbank-wertpapiere.de/markets/daxanalyse" },
      { nazwa: "onvista: Dax überwindet letzte Hürde vor einem Anstieg auf 26.000 Punkte (29 paź 2026)", url: "https://www.onvista.de/news/2026/10-29-dax-ueberwindet-letzte-huerde-vor-einem-anstieg-auf-26-000-punkte-41123281-19-26569831" }
    ]
  },
  {
    id: "2026-11-04-srebro", instrument: "xagusd", data: "2026-11-04", interwal: "D1",
    kierunek: "spadkowy", ai: true, szkic: true,
    tytul: "Srebro przy rocznych minimach, celem 48,29", tytul_en: "Silver near one-year lows, eyeing $48.29",
    lead: "Srebro dotknęło we wtorek 48,53 USD i w środę rano kosztuje około 49,75. Trend spadkowy trwa, a dopóki cena jest pod 52,50, bazą jest zejście do wsparcia 48,29.",
    lead_en: "Silver touched $48.53 on Tuesday and trades around $49.75 on Wednesday morning. The downtrend continues, and while the price stays below $52.50, a drop to the $48.29 support is the base case.",
    poziomy: { cena: 49.75, opory: [52.50, 54.75], wsparcia: [48.29, 45.55] },
    wynik: { status: "nietrafiona", data: "2026-11-09", komentarz: "9 lis srebro zamknęło dzień na 53,40 USD, powyżej R1 52,50, zanim cena dotknęła celu S1 48,29 (najniżej 48,94). Źródło ceny: świece dzienne CNBC.", komentarz_en: "On 9 Nov silver closed at $53.40, above R1 $52.50, before reaching the S1 target of $48.29 (low $48.94). Price source: CNBC daily candles." },
    scenariusze: [
      { typ: "spadkowy", tekst: "Bazowo spadek do 48,29 USD (78,6% zniesienia Fibonacciego według FXEmpire), a po zamknięciu poniżej do 45,55.", tekst_en: "Base case: a drop to $48.29 (the 78.6% Fibonacci retracement according to FXEmpire), and after a close below it to $45.55." },
      { typ: "wzrostowy", tekst: "Zamknięcie dnia powyżej 52,50 USD (opór według FXStreet) unieważnia scenariusz i otwiera drogę do 54,75.", tekst_en: "A daily close above $52.50 (resistance according to FXStreet) invalidates the setup and opens the way to $54.75." }
    ],
    tresc: [
      "Srebro zamknęło wtorek na 49,79 USD po minimum 48,53, a poprzednia analiza spadkowa z celem 48,85 została rozliczona jako trafiona. W środę rano kosztuje około 49,75 USD (Trading Economics), blisko rocznych minimów.",
      "W nocy Demokraci wygrali wczesne wyścigi do Senatu; dolar i rentowności spadły, co zwykle wspiera metale, ale srebro na razie stoi w miejscu. FXEmpire wskazuje 48,29 (78,6% zniesienia) i 45,55 jako wsparcia, a FXStreet widzi opór przy 52,50 po wyprzedaniu.",
      "Dziś ADP i ISM usługi, w czwartek decyzja BoE, w piątek raport z rynku pracy w USA. Przy wyprzedaniu możliwe są szybkie odbicia."
    ],
    tresc_en: [
      "Silver closed Tuesday at $49.79 after a low of $48.53, and the previous bearish analysis with a $48.85 target was settled as a hit. On Wednesday morning it trades around $49.75 (Trading Economics), close to one-year lows.",
      "Overnight Democrats won early Senate races; the dollar and yields fell, which usually supports metals, but silver is flat so far. FXEmpire names $48.29 (78.6% retracement) and $45.55 as support, and FXStreet sees resistance at $52.50 after the oversold rebound.",
      "Today brings ADP and ISM services, Thursday the BoE decision and Friday the US jobs report. Oversold conditions allow quick rebounds."
    ],
    zrodla: [
      { nazwa: "FXEmpire: Silver (XAG/USD) Price Forecast, bearish signals put $48.29 support in focus (26 paź 2026)", url: "https://www.fxempire.com/forecasts/article/silver-xag-usd-price-forecast-bearish-signals-put-48-29-support-in-focus-1640544" },
      { nazwa: "FXStreet: Silver Price Forecast, oversold rebound faces $52.50 resistance (2 lis 2026)", url: "https://www.fxstreet.com/news/silver-price-forecast-oversold-rebound-faces-5250-resistance-202611022145" },
      { nazwa: "Trading Economics: surowce, 4 lis 2026", url: "https://tradingeconomics.com/commodities" }
    ]
  },
  {
    id: "2026-11-03-srebro", instrument: "xagusd", data: "2026-11-03", interwal: "D1",
    kierunek: "spadkowy", ai: true, szkic: true,
    tytul: "Srebro znów pod 50 USD, celem 48,85", tytul_en: "Silver back below $50, eyeing $48.85",
    lead: "Srebro zamknęło poniedziałek nad 50 USD, ale we wtorek rano znów spadło do około 49,4. Dopóki cena jest pod 51,27, bazą jest powrót do piątkowego dołka przy 48,85.",
    lead_en: "Silver closed Monday above $50 but fell back to around $49.4 on Tuesday morning. While the price stays below $51.27, a return to Friday's low near $48.85 is the base case.",
    poziomy: { cena: 49.40, opory: [51.27, 53.28], wsparcia: [48.85, 47.06] },
    wynik: { status: "trafiona", data: "2026-11-03", komentarz: "3 lis po publikacji (cena 49,40) srebro spadło do 48,53 USD, poniżej celu S1 48,85; najwyżej 50,93, bez zamknięcia powyżej R1 51,27 (zamknięcie 49,79). Źródło ceny: świece dzienne CNBC.", komentarz_en: "On 3 Nov, after publication (price 49.40), silver fell to $48.53, below the S1 target of $48.85; the high was $50.93, with no close above R1 $51.27 (close $49.79). Price source: CNBC daily candles." },
    scenariusze: [
      { typ: "spadkowy", tekst: "Bazowo spadek do 48,85 USD (wsparcie według FXEmpire, piątkowe minimum), a po zamknięciu poniżej tego poziomu do 47,06.", tekst_en: "Base case: a drop to $48.85 (support according to FXEmpire, Friday's low), and after a close below it to $47.06." },
      { typ: "wzrostowy", tekst: "Zamknięcie dnia powyżej 51,27 USD (opór według FXEmpire) unieważnia scenariusz i otwiera drogę do 53,28.", tekst_en: "A daily close above $51.27 (resistance according to FXEmpire) invalidates the setup and opens the way to $53.28." }
    ],
    tresc: [
      "Srebro zamknęło poniedziałek na 50,65 USD (dzienne maksimum 51,27), co unieważniło poprzednią analizę spadkową. We wtorek rano kosztuje około 49,4 USD (−2,5% według Trading Economics), bo zbliżenie USA i Iranu obniża ropę i obawy inflacyjne, a jednocześnie rynek wycenia grudniową podwyżkę stóp Fed.",
      "FXEmpire utrzymuje spadkowe nastawienie, dopóki srebro jest pod 51,27 USD. Wsparcia to 48,85 i 47,06, opory 51,27 i 53,28. RSI w okolicy 31 jest blisko wyprzedania, więc możliwe są szybkie odbicia.",
      "Dziś wybory połówkowe w USA, w czwartek decyzja BoE, a w piątek raport z rynku pracy w USA."
    ],
    tresc_en: [
      "Silver closed Monday at $50.65 (daily high $51.27), which invalidated the previous bearish analysis. On Tuesday morning it trades around $49.4 (−2.5% according to Trading Economics), as the US-Iran rapprochement lowers oil and inflation fears, while markets price a December Fed hike.",
      "FXEmpire keeps a bearish bias while silver stays below $51.27. Support is at $48.85 and $47.06, resistance at $51.27 and $53.28. The RSI near 31 is close to oversold, so quick rebounds are possible.",
      "Today brings the US midterms, Thursday the BoE decision and Friday the US jobs report."
    ],
    zrodla: [
      { nazwa: "FXEmpire: Gold (XAUUSD) & Silver Price Forecast, US midterms in focus (3 lis 2026)", url: "https://www.fxempire.com/forecasts/article/gold-xauusd-silver-price-forecast-us-midterms-in-focus-can-gold-reclaim-3975-1642120" },
      { nazwa: "Trading Economics: złoto (z tabelą srebro), 3 lis 2026", url: "https://tradingeconomics.com/commodity/gold" }
    ]
  },
  {
    id: "2026-11-03-gbpusd", instrument: "gbpusd", data: "2026-11-03", interwal: "D1",
    kierunek: "wzrostowy", ai: true, szkic: true,
    tytul: "Funt nad 1,34 przed podwyżką BoE, celem 1,3489", tytul_en: "Sterling above 1.34 ahead of a BoE hike, eyeing 1.3489",
    lead: "GBP/USD przebił w poniedziałek opór 1,3428 i doszedł do 1,3449. Przed czwartkową decyzją BoE, od której rynek oczekuje podwyżki, bazą jest wzrost do kolejnego oporu przy 1,3489.",
    lead_en: "GBP/USD broke the 1.3428 resistance on Monday and reached 1.3449. Ahead of Thursday's BoE decision, where markets expect a hike, a rise to the next resistance near 1.3489 is the base case.",
    poziomy: { cena: 1.3406, opory: [1.3489, 1.3550], wsparcia: [1.3306, 1.3245] },
    wynik: { status: "trafiona", data: "2026-11-04", komentarz: "4 lis GBP/USD wzrósł do 1,3503, powyżej celu R1 1,3489, bez zamknięcia poniżej S1 1,3306 (najniższe zamknięcie 1,3411). Źródło ceny: świece dzienne CNBC.", komentarz_en: "On 4 Nov GBP/USD rose to 1.3503, above the R1 target of 1.3489, with no close below S1 1.3306 (lowest close 1.3411). Price source: CNBC daily candles." },
    scenariusze: [
      { typ: "wzrostowy", tekst: "Bazowo wzrost do 1,3489 (opór R2 według InstaForex), a wyżej do 1,3550.", tekst_en: "Base case: a rise to 1.3489 (R2 resistance according to InstaForex), and higher to 1.3550." },
      { typ: "spadkowy", tekst: "Zamknięcie dnia poniżej 1,3306 (wsparcie według InstaForex) unieważnia scenariusz i otwiera drogę do 1,3245.", tekst_en: "A daily close below 1.3306 (support according to InstaForex) invalidates the setup and opens the way to 1.3245." }
    ],
    tresc: [
      "GBP/USD zamknął poniedziałek na 1,3405 po maksimum 1,3449, a poprzednia analiza wzrostowa z celem 1,3428 została rozliczona jako trafiona. We wtorek rano kurs jest przy 1,3406.",
      "InstaForex oczekuje, że Bank Anglii podniesie w czwartek stopy po raz pierwszy w tym cyklu, i widzi średnioterminowy trend wzrostowy funta przy słabszym dolarze. Kolejne opory to 1,3489 i 1,3550, wsparcia 1,3306 i 1,3245.",
      "Ryzykiem są wtorkowe wybory w USA i piątkowe dane z rynku pracy, które mogą wzmocnić dolara przy wysokich oczekiwaniach podwyżki stóp Fed (76% według CME)."
    ],
    tresc_en: [
      "GBP/USD closed Monday at 1.3405 after a high of 1.3449, and the previous bullish analysis with a 1.3428 target was settled as a hit. On Tuesday morning the pair is at 1.3406.",
      "InstaForex expects the Bank of England to raise rates on Thursday for the first time this cycle and sees a medium-term uptrend for sterling amid a weaker dollar. The next resistance levels are 1.3489 and 1.3550, support 1.3306 and 1.3245.",
      "The risks are Tuesday's US midterms and Friday's jobs data, which could lift the dollar given high Fed hike expectations (76% according to CME)."
    ],
    zrodla: [
      { nazwa: "InstaForex: Overview of the GBP/USD pair, 2 lis 2026", url: "https://www.instaforex.com/forex_analysis/461875" },
      { nazwa: "Trading Economics: dolar australijski (z tabelą walut), 3 lis 2026", url: "https://tradingeconomics.com/australia/currency" },
      { nazwa: "Yahoo Finance: Stock market today, 2 lis 2026", url: "https://finance.yahoo.com/markets/live/stock-market-today-monday-november-2-dow-sp-500-nasdaq-091835095.html" }
    ]
  },
  {
    id: "2026-11-02-nasdaq", instrument: "nasdaq", data: "2026-11-02", interwal: "D1",
    kierunek: "spadkowy", ai: true, szkic: true,
    tytul: "Nasdaq 100 pod 200-dniową średnią, celem 27 645", tytul_en: "Nasdaq 100 below its 200-day average, eyeing 27,645",
    lead: "Nasdaq 100 stracił w poniedziałek około 1,4% i zszedł pod 200-okresową średnią przy 28 300, którą StoneX uznaje za granicę długoterminowego trendu. Dopóki indeks jest pod tym poziomem, bazą jest spadek do 50-tygodniowej średniej przy 27 645.",
    lead_en: "The Nasdaq 100 lost about 1.4% on Monday and dropped below the 200-period average at 28,300, which StoneX sees as the line for the long-term trend. While the index stays below that level, a drop to the 50-week average at 27,645 is the base case.",
    poziomy: { cena: 28094.94, opory: [28300, 29000], wsparcia: [27645, 27000] },
    wynik: { status: "nietrafiona", data: "2026-11-04", komentarz: "4 lis Nasdaq 100 zamknął dzień na 28 437, powyżej R1 28 300, zanim indeks dotknął celu S1 27 645 (najniżej 27 967). Źródło ceny: świece dzienne CNBC.", komentarz_en: "On 4 Nov the Nasdaq 100 closed at 28,437, above R1 28,300, before reaching the S1 target of 27,645 (low 27,967). Price source: CNBC daily candles." },
    scenariusze: [
      { typ: "spadkowy", tekst: "Bazowo spadek do 27 645 pkt (50-tygodniowa średnia według DailyForex), a niżej do 27 000 (lipcowy dołek według StoneX).", tekst_en: "Base case: a drop to 27,645 (the 50-week average according to DailyForex), and lower to 27,000 (the July low according to StoneX)." },
      { typ: "wzrostowy", tekst: "Zamknięcie dnia powyżej 28 300 (200-okresowa średnia EMA według StoneX) unieważnia scenariusz i otwiera drogę do 29 000.", tekst_en: "A daily close above 28,300 (the 200-period EMA according to StoneX) invalidates the setup and opens the way to 29,000." }
    ],
    tresc: [
      "Nasdaq 100 jest przy 28 095 pkt (notowanie CFD, −1,4%), a Nasdaq Composite zamknął się na 25 164 (−1,1%). Sektor technologiczny stracił około 2,4% przy rotacji do spółek cyklicznych, finansowych i defensywnych; Dow Jones wzrósł o 0,4%. Poprzednia analiza spadkowa z celem 28 300 została rozliczona jako trafiona.",
      "Oracle stracił około 5% po zapowiedzi pozyskania 20 mld USD kapitału. Palantir pokazał przychody 2,31 mld USD (+96%, powyżej oczekiwań) i podniósł prognozę. Po sesji wyniki Apple, a we wtorek wybory w USA i wyniki AMD. Rynek wycenia 76% szans na grudniową podwyżkę stóp Fed.",
      "StoneX wskazuje 28 300 (200 EMA) jako wsparcie, które po przełamaniu otwiera drogę do 27 000, oraz opory 29 000 i 29 700. DailyForex uważa 27 645 (50-tygodniowa EMA) za kluczowy poziom ryzyka w listopadzie."
    ],
    tresc_en: [
      "The Nasdaq 100 is at 28,095 (CFD quote, −1.4%), and the Nasdaq Composite closed at 25,164 (−1.1%). The tech sector lost about 2.4% amid rotation into cyclical, financial and defensive stocks; the Dow rose 0.4%. The previous bearish analysis with a 28,300 target was settled as a hit.",
      "Oracle fell about 5% after announcing a $20bn capital raise. Palantir reported revenue of $2.31bn (+96%, above expectations) and raised its outlook. Apple reports after the close, and Tuesday brings the US midterms and AMD results. Markets price a 76% chance of a December Fed hike.",
      "StoneX sees 28,300 (200 EMA) as support that, once broken, opens the way to 27,000, with resistance at 29,000 and 29,700. DailyForex sees 27,645 (50-week EMA) as the key risk level for November."
    ],
    zrodla: [
      { nazwa: "StoneX: Nasdaq 100 forecast, NDX rebounds as oil prices fall and ahead of Apple earnings (2 lis 2026)", url: "https://www.stonex.com/en-gb/news-and-analysis/nasdaq-100-forecast-ndx-rebounds-as-oil-prices-fall-and-ahead-of-apple-earnings/" },
      { nazwa: "DailyForex: NASDAQ 100 Monthly Forecast, November 2026", url: "https://www.dailyforex.com/forex-technical-analysis/2026/10/nasdaq100-monthly-november-2026/251175" },
      { nazwa: "Yahoo Finance: Stock market today, 2 lis 2026", url: "https://finance.yahoo.com/markets/live/stock-market-today-monday-november-2-dow-sp-500-nasdaq-091835095.html" },
      { nazwa: "Trading Economics: rynek akcji USA (US100), 2 lis 2026", url: "https://tradingeconomics.com/united-states/stock-market" }
    ]
  },
  {
    id: "2026-11-02-sp500", instrument: "sp500", data: "2026-11-02", interwal: "D1",
    kierunek: "spadkowy", ai: true, szkic: true,
    tytul: "S&P 500 po przełamaniu formacji głowy z ramionami, celem 7 500", tytul_en: "S&P 500 after a head-and-shoulders break, eyeing 7,500",
    lead: "S&P 500 stracił w piątek 1,8% i zamknął się pod linią szyi formacji głowy z ramionami. Dopóki indeks jest pod 7 700, bazą jest test wsparcia 7 500.",
    lead_en: "The S&P 500 lost 1.8% on Friday and closed below the neckline of a head-and-shoulders pattern. While the index stays below 7,700, a test of 7,500 support is the base case.",
    poziomy: { cena: 7580.07, opory: [7700, 7800], wsparcia: [7500, 7330] },
    wynik: { status: "trafiona", data: "2026-11-05", komentarz: "5 lis S&P 500 spadł do 7 350,35, poniżej celu S1 7 500, a wcześniej żadna świeca dzienna nie zamknęła się nad R1 7 700 (4 lis zamknięcie 7 688,62). Źródło ceny: świece dzienne CNBC.", komentarz_en: "On 5 Nov the S&P 500 fell to 7,350.35, below the S1 target of 7,500, and no daily candle had closed above R1 7,700 before that (4 Nov close 7,688.62). Price source: CNBC daily candles." },
    scenariusze: [
      { typ: "spadkowy", tekst: "Bazowo spadek do 7 500 pkt (kluczowe wsparcie według StoneX i DailyForex), a przy jego przełamaniu do 200-dniowej średniej przy 7 330.", tekst_en: "Base case: a drop to 7,500 (key support according to StoneX and DailyForex), and on a break to the 200-day average near 7,330." },
      { typ: "wzrostowy", tekst: "Zamknięcie dnia powyżej 7 700 (50-okresowa średnia według StoneX) unieważnia scenariusz i otwiera drogę do 7 800 (okolice rekordu).", tekst_en: "A daily close above 7,700 (the 50-period average according to StoneX) invalidates the setup and opens the way to 7,800 (near the record)." }
    ],
    tresc: [
      "S&P 500 zamknął piątek na 7 580,07 pkt (−1,8%) po minimum 7 527,56. Poprzednia analiza spadkowa z 18 paź minęła bez rozstrzygnięcia: do celu 7 520 zabrakło niecałych 8 punktów. W poniedziałek rano kontrakty rosną o około 0,4%.",
      "DailyForex widzi przełamanie formacji głowy z ramionami z linią szyi przy 7 626,2 i oczekuje dalszych spadków. StoneX wskazuje opory 7 700 i 7 800 oraz wsparcie 7 500, a MACD i RSI pokazują przewagę sprzedających.",
      "Tydzień jest pełen wydarzeń: wyniki Apple (pon.), wybory w USA i wyniki AMD (wt.), decyzja BoE (czw.) i raport z rynku pracy (pt.). Rynek wycenia około 75% szans na grudniową podwyżkę stóp Fed."
    ],
    tresc_en: [
      "The S&P 500 closed Friday at 7,580.07 (−1.8%) after a low of 7,527.56. The previous bearish analysis from 18 Oct ended without a result: it fell less than 8 points short of the 7,520 target. Futures are up about 0.4% on Monday morning.",
      "DailyForex sees a head-and-shoulders break with the neckline at 7,626.2 and expects further losses. StoneX points to resistance at 7,700 and 7,800 and support at 7,500, with MACD and RSI showing sellers in control.",
      "The week is packed: Apple results (Mon), the US midterms and AMD results (Tue), the BoE decision (Thu) and the jobs report (Fri). Markets price about a 75% chance of a December Fed hike."
    ],
    zrodla: [
      { nazwa: "StoneX: S&P 500 Analysis, earnings uncertainty continues to weigh on the SPX (30 paź 2026)", url: "https://www.stonex.com/en-gb/news-and-analysis/sandp-500-analysis-earnings-uncertainty-continues-to-weigh-on-the-spx-2026-10-30/" },
      { nazwa: "DailyForex: EUR/USD, Oil and Stocks 02 to 06/11 (2 lis 2026)", url: "https://www.dailyforex.com/forex-technical-analysis/2026/11/weekly-pairs-in-focus-2nd-to-6th-november-2026/251275" },
      { nazwa: "Trading Economics: rynek akcji USA, 2 lis 2026", url: "https://tradingeconomics.com/united-states/stock-market" }
    ]
  },
  {
    id: "2026-11-02-gbpusd", instrument: "gbpusd", data: "2026-11-02", interwal: "D1",
    kierunek: "wzrostowy", ai: true, szkic: true,
    wynik: { status: "trafiona", data: "2026-11-02", komentarz: "2 lis po publikacji (cena 1,3396) kurs wzrósł do 1,3449, powyżej celu R1 1,3428; najniżej 1,3376, bez zamknięcia poniżej S1 1,3306. Źródło ceny: świece dzienne CNBC.", komentarz_en: "On 2 Nov, after publication (price 1.3396), the pair rose to 1.3449, above the R1 target of 1.3428; the low was 1.3376, with no close below S1 1.3306. Price source: CNBC daily candles." },
    tytul: "Funt przy 1,34 przed spodziewaną podwyżką BoE", tytul_en: "Sterling near 1.34 ahead of an expected BoE hike",
    lead: "GBP/USD utrzymuje się blisko 1,34, bo rynek oczekuje w czwartek pierwszej podwyżki stóp Banku Anglii w tym cyklu. Dopóki kurs jest nad 1,3306, bazą jest wzrost do oporu 1,3428.",
    lead_en: "GBP/USD holds near 1.34 as markets expect the Bank of England's first hike of this cycle on Thursday. While the pair stays above 1.3306, a rise to 1.3428 resistance is the base case.",
    poziomy: { cena: 1.3396, opory: [1.3428, 1.3489], wsparcia: [1.3306, 1.3245] },
    scenariusze: [
      { typ: "wzrostowy", tekst: "Bazowo wzrost do 1,3428 (opór R1 według InstaForex), a wyżej do 1,3489.", tekst_en: "Base case: a rise to 1.3428 (R1 resistance according to InstaForex), and higher to 1.3489." },
      { typ: "spadkowy", tekst: "Zamknięcie dnia poniżej 1,3306 (wsparcie S2 według InstaForex) unieważnia scenariusz i otwiera drogę do 1,3245.", tekst_en: "A daily close below 1.3306 (S2 support according to InstaForex) invalidates the setup and opens the way to 1.3245." }
    ],
    tresc: [
      "GBP/USD zamknął piątek na 1,3391 po maksimum 1,3433 i w poniedziałek rano jest przy 1,3396. Poprzednia analiza wzrostowa z 18 paź minęła bez rozstrzygnięcia: do celu 1,3435 zabrakło 2 pipsów.",
      "InstaForex oczekuje, że BoE podniesie stopy w czwartek po raz pierwszy w tym cyklu przez rosnącą inflację w Wielkiej Brytanii, a rynek ma już w dużej mierze wyceniony zacieśnianie w USA. Autor dopuszcza płytką korektę na początku tygodnia, po której trend wzrostowy ma wrócić.",
      "Poziomy InstaForex: opory 1,3428 i 1,3489, wsparcia 1,3367, 1,3306 i 1,3245. Unieważnienie ustawiono pod 1,3306, by płytka korekta do 1,3367 nie kończyła scenariusza."
    ],
    tresc_en: [
      "GBP/USD closed Friday at 1.3391 after a high of 1.3433 and is at 1.3396 on Monday morning. The previous bullish analysis from 18 Oct ended without a result: it fell 2 pips short of the 1.3435 target.",
      "InstaForex expects the BoE to raise rates on Thursday for the first time this cycle due to rising UK inflation, while markets have largely priced US tightening already. The author allows for a shallow correction early in the week, after which the uptrend should resume.",
      "InstaForex levels: resistance at 1.3428 and 1.3489, support at 1.3367, 1.3306 and 1.3245. The invalidation is set below 1.3306 so that a shallow pullback to 1.3367 does not end the setup."
    ],
    zrodla: [
      { nazwa: "InstaForex: Overview of the GBP/USD pair, 2 lis 2026", url: "https://www.instaforex.com/forex_analysis/461875" },
      { nazwa: "Saxo: Asia Market Quick Take (2 lis 2026)", url: "https://www.home.saxo/en-mena/content/articles/macro/asia-market-quick-take-02-november-2026-02112026" },
      { nazwa: "Trading Economics: jen japoński (z tabelą walut), 2 lis 2026", url: "https://tradingeconomics.com/japan/currency" }
    ]
  },
  {
    id: "2026-11-02-bitcoin", instrument: "btcusd", data: "2026-11-02", interwal: "D1",
    kierunek: "neutralny", ai: true, szkic: true,
    tytul: "Bitcoin odbija po włamaniu na Binance, zakres 75 800–80 000", tytul_en: "Bitcoin rebounds after the Binance hack, range $75,800–80,000",
    lead: "Bitcoin odbił do około 78 100–78 500 USD, bo Binance wznawia wypłaty i odtworzył 95% skradzionych środków. Przed wyborami w USA i danymi z rynku pracy bazą jest ruch w zakresie 75 800–80 000.",
    lead_en: "Bitcoin rebounded to about $78,100–78,500 as Binance resumes withdrawals and has replenished 95% of the stolen funds. Ahead of the US midterms and jobs data, trading within $75,800–80,000 is the base case.",
    poziomy: { cena: 78117, opory: [80000, 81000], wsparcia: [75800] },
    wynik: { status: "nietrafiona", data: "2026-11-04", komentarz: "4 lis bitcoin zamknął dzień na 80 428 USD, powyżej górnej granicy zakresu 80 000. Źródło ceny: świece dzienne Coinbase.", komentarz_en: "On 4 Nov bitcoin closed at $80,428, above the upper bound of the range at $80,000. Price source: Coinbase daily candles." },
    scenariusze: [
      { typ: "neutralny", tekst: "Bazowo konsolidacja między wsparciem 75 800 (Mudrex) a oporem 80 000 (przełamane wsparcie według KuCoin).", tekst_en: "Base case: consolidation between $75,800 support (Mudrex) and $80,000 resistance (broken support according to KuCoin)." },
      { typ: "wzrostowy", tekst: "Zamknięcie dnia powyżej 80 000 otwiera drogę do 81 000.", tekst_en: "A daily close above $80,000 opens the way to $81,000." },
      { typ: "spadkowy", tekst: "Zamknięcie dnia poniżej 75 800 oznacza powrót presji po włamaniu.", tekst_en: "A daily close below $75,800 signals renewed post-hack pressure." }
    ],
    tresc: [
      "Bitcoin zamknął 30 paź na 77 180 USD po minimum 76 141, a w weekend wzrósł do 77 810. Poprzednia analiza spadkowa z celem 76 500 została rozliczona jako trafiona.",
      "Binance wznawia wypłaty etapami w 15 sieciach, 1 listopada zrealizował wypłaty za 4,65 mld USD i odtworzył 95% skradzionych środków; pełna weryfikacja ma nastąpić 3 listopada. Według investingLive odbicie wygląda lepiej, ale prawdziwym testem jest 79 000.",
      "Najbliższe poziomy to wsparcie około 77 500 i opór około 78 800 (Analytics Insight), niżej 77 000 (WazirX) i 75 800 (Mudrex). Przy wyborach w USA we wtorek i danych z rynku pracy w piątek analiza zakłada szerszą konsolidację."
    ],
    tresc_en: [
      "Bitcoin closed 30 Oct at $77,180 after a low of $76,141 and rose to $77,810 over the weekend. The previous bearish analysis with a $76,500 target was settled as a hit.",
      "Binance is resuming withdrawals in phases across 15 networks, processed $4.65bn of withdrawals on 1 November and has replenished 95% of the stolen funds; full verification is due on 3 November. According to investingLive the rebound looks better, but $79,000 is the real test.",
      "The nearest levels are support around $77,500 and resistance around $78,800 (Analytics Insight), lower $77,000 (WazirX) and $75,800 (Mudrex). With the US midterms on Tuesday and jobs data on Friday, this analysis assumes a wider consolidation."
    ],
    zrodla: [
      { nazwa: "Analytics Insight: Bitcoin climbs near USD 78,500 as Binance restores withdrawals (2 lis 2026)", url: "https://www.analyticsinsight.net/price-analysis/crypto-prices-today-bitcoin-climbs-near-usd-78500-as-binance-restores-withdrawals" },
      { nazwa: "investingLive: Bitcoin forecast today, the rebound looks better, but $79,000 is the real test", url: "https://investinglive.com/cryptocurrency/bitcoin-forecast-today-the-rebound-looks-better-but-79-000-is-the-real-test/" },
      { nazwa: "KuCoin: Crypto Daily Market Report (30 paź 2026)", url: "https://www.kucoin.com/news/articles/crypto-daily-market-report-october-30-2026" },
      { nazwa: "Coinbase: świece dzienne BTC-USD", url: "https://www.coinbase.com/price/bitcoin" }
    ]
  },
  {
    id: "2026-10-30-zloto", instrument: "xauusd", data: "2026-10-30", interwal: "D1",
    kierunek: "spadkowy", ai: true, szkic: true,
    tytul: "Złoto najniżej od roku, celem 3 800 USD", tytul_en: "Gold at a one-year low, eyeing $3,800",
    lead: "Złoto spadło w piątek o ponad 3% poniżej 3 900 USD, najniżej od października 2025 roku. Dopóki cena jest pod 4 000, bazą jest test wsparcia 3 800.",
    lead_en: "Gold fell more than 3% on Friday to below $3,900, its lowest since October 2025. While the price stays below $4,000, a test of $3,800 support is the base case.",
    poziomy: { cena: 3874.08, opory: [4000, 4005], wsparcia: [3800] },
    wynik: { status: "nietrafiona", data: "2026-11-04", komentarz: "4 lis złoto zamknęło dzień na 4 059,66 USD, powyżej R1 4 000, zanim cena dotknęła celu S1 3 800 (najniżej 3 870). Źródło ceny: świece dzienne CNBC.", komentarz_en: "On 4 Nov gold closed at $4,059.66, above R1 $4,000, before reaching the S1 target of $3,800 (low $3,870). Price source: CNBC daily candles." },
    scenariusze: [
      { typ: "spadkowy", tekst: "Bazowo spadek do 3 800 USD (wsparcie według analityka Waleeda Saida cytowanego przez Kitco).", tekst_en: "Base case: a drop to $3,800 (support according to analyst Waleed Said quoted by Kitco)." },
      { typ: "wzrostowy", tekst: "Zamknięcie dnia powyżej 4 000 USD (psychologiczny poziom według IC Markets; 4-godzinna średnia 20-okresowa przy 4 005 według Rio Times) unieważnia scenariusz.", tekst_en: "A daily close above $4,000 (a psychological level according to IC Markets; the 4-hour 20-period average near $4,005 according to Rio Times) invalidates the setup." }
    ],
    tresc: [
      "Złoto kosztuje około 3 874 USD (−3,7% w ciągu dnia według Trading Economics) i jest najniżej od roku. Poprzednia analiza spadkowa z celem 3 950 została rozliczona jako trafiona.",
      "Według Kitco droga ropa przez wojnę z Iranem podsyca inflację, a rynek spodziewa się podwyżek stóp Fed w grudniu i na początku 2027 roku. Złoto nie zyskało nawet przy słabszym dolarze i spadku rentowności, bo inwestorzy sprzedawali je, by pokryć depozyty po wyprzedaży spółek technologicznych.",
      "Waleed Said oczekuje testu 3 800 USD. Odbicie zmieniłoby obraz dopiero powyżej około 4 005 USD (Rio Times). W przyszłym tygodniu wybory w USA we wtorek i raport z rynku pracy w piątek."
    ],
    tresc_en: [
      "Gold trades around $3,874 (−3.7% on the day according to Trading Economics) and is at a one-year low. The previous bearish analysis with a $3,950 target was settled as a hit.",
      "According to Kitco, expensive oil due to the war with Iran feeds inflation, and markets expect Fed hikes in December and early 2027. Gold did not gain even as the dollar and yields fell, because investors sold it to meet margin calls after the tech selloff.",
      "Waleed Said expects a test of $3,800. A rebound would change the picture only above about $4,005 (Rio Times). Next week brings the US midterms on Tuesday and the jobs report on Friday."
    ],
    zrodla: [
      { nazwa: "Kitco: Gold prices plunge to one-year low below $3,900 (30 paź 2026)", url: "https://www.kitco.com/news/article/2026-10-30/gold-prices-plunge-one-year-low-below-3900-higher-oil-prices-fuel-fears" },
      { nazwa: "Rio Times: Silver drops 5%, gold 3% as rout accelerates (30 paź 2026)", url: "https://www.riotimesonline.com/silver-drops-5-gold-3-as-rout-accelerates/" },
      { nazwa: "IC Markets: Asia Fundamental Forecast (30 paź 2026)", url: "https://icmarkets.com.au/blog/ic-markets-asia-fundamental-forecast-30-october-2026" },
      { nazwa: "Trading Economics: złoto, 30 paź 2026", url: "https://tradingeconomics.com/commodity/gold" }
    ]
  },
  {
    id: "2026-10-30-srebro", instrument: "xagusd", data: "2026-10-30", interwal: "D1",
    kierunek: "spadkowy", ai: true, szkic: true,
    wynik: { status: "nietrafiona", data: "2026-11-02", komentarz: "2 lis srebro zamknęło dzień na 50,65 USD, powyżej R1 50, zanim cena dotknęła celu S1 48,29 (najniżej 48,85). Źródło ceny: świece dzienne CNBC.", komentarz_en: "On 2 Nov silver closed the day at $50.65, above R1 $50, before reaching the S1 target of $48.29 (low $48.85). Price source: CNBC daily candles." },
    tytul: "Srebro pod 50 USD, celem 48,29", tytul_en: "Silver below $50, eyeing $48.29",
    lead: "Srebro straciło w piątek blisko 6% i spadło poniżej 50 USD po raz pierwszy od listopada. Dopóki cena jest pod 50, bazą jest test zniesienia Fibonacciego przy 48,29.",
    lead_en: "Silver lost nearly 6% on Friday and fell below $50 for the first time since November. While the price stays below $50, a test of the Fibonacci retracement at $48.29 is the base case.",
    poziomy: { cena: 49.12, opory: [50, 52.3], wsparcia: [48.29, 45.55] },
    scenariusze: [
      { typ: "spadkowy", tekst: "Bazowo spadek do 48,29 USD (78,6% zniesienia Fibonacciego według FXEmpire), a niżej do 45,55 (dołek z października 2025).", tekst_en: "Base case: a drop to $48.29 (the 78.6% Fibonacci retracement according to FXEmpire), and lower to $45.55 (the October 2025 swing low)." },
      { typ: "wzrostowy", tekst: "Zamknięcie dnia powyżej 50 USD (poziom psychologiczny według Tradingpedia) unieważnia scenariusz i otwiera drogę do 52,30 (4-godzinna średnia według Rio Times).", tekst_en: "A daily close above $50 (a psychological level according to Tradingpedia) invalidates the setup and opens the way to $52.30 (the 4-hour average according to Rio Times)." }
    ],
    tresc: [
      "Srebro kosztuje około 49,12 USD (−5,8% w ciągu dnia według Trading Economics), a tydzień kończy spadkiem o blisko 9%, najmocniejszym od czerwca (Kitco). Poprzednia analiza spadkowa z celem 50 została rozliczona jako trafiona.",
      "Srebro spada szybciej niż złoto przy rosnących oczekiwaniach podwyżek stóp Fed i wyprzedaży na rynkach akcji. Tradingpedia opisuje wyraźny trend spadkowy w kanale, z RSI w strefie wyprzedania (27), co grozi krótkimi odbiciami.",
      "FXEmpire wskazuje kluczowe wsparcie przy 48,29 USD (78,6% zniesienia wzrostów od kwietnia 2025) i niżej 45,55. Odbicie powyżej 50 USD unieważniłoby scenariusz."
    ],
    tresc_en: [
      "Silver trades around $49.12 (−5.8% on the day according to Trading Economics) and ends the week down almost 9%, its steepest weekly drop since June (Kitco). The previous bearish analysis with a $50 target was settled as a hit.",
      "Silver is falling faster than gold amid rising Fed hike expectations and the equity selloff. Tradingpedia describes a clear downtrend in a channel, with the RSI oversold (27), which risks short-lived rebounds.",
      "FXEmpire sees key support at $48.29 (the 78.6% retracement of the rally from April 2025) and lower at $45.55. A rebound above $50 would invalidate the setup."
    ],
    zrodla: [
      { nazwa: "FXEmpire: Silver (XAG/USD) Price Forecast, bearish signals put $48.29 support in focus (26 paź 2026)", url: "https://www.fxempire.com/forecasts/article/silver-xag-usd-price-forecast-bearish-signals-put-48-29-support-in-focus-1640544" },
      { nazwa: "Tradingpedia: Silver extends slide as XAG/USD marks new year-to-date low (30 paź 2026)", url: "https://www.tradingpedia.com/2026/10/30/silver-extends-slide-as-xag-usd-marks-new-year-to-date-low/" },
      { nazwa: "Kitco: Gold prices plunge to one-year low below $3,900 (30 paź 2026)", url: "https://www.kitco.com/news/article/2026-10-30/gold-prices-plunge-one-year-low-below-3900-higher-oil-prices-fuel-fears" },
      { nazwa: "Rio Times: Silver drops 5%, gold 3% as rout accelerates (30 paź 2026)", url: "https://www.riotimesonline.com/silver-drops-5-gold-3-as-rout-accelerates/" }
    ]
  },
  {
    id: "2026-10-30-nasdaq", instrument: "nasdaq", data: "2026-10-30", interwal: "D1",
    kierunek: "spadkowy", ai: true, szkic: true,
    wynik: { status: "trafiona", data: "2026-11-02", komentarz: "2 lis Nasdaq 100 spadł do około 28 095 pkt (−1,4%), poniżej celu S1 28 300, a od publikacji żadna świeca dzienna nie zamknęła się nad R1 28 745 (30 paź zamknięcie 28 384,8). Źródła ceny: Trading Economics, świece dzienne CNBC.", komentarz_en: "On 2 Nov the Nasdaq 100 fell to about 28,095 (−1.4%), below the S1 target of 28,300, and since publication no daily candle had closed above R1 28,745 (30 Oct close 28,384.8). Price sources: Trading Economics, CNBC daily candles." },
    tytul: "Nasdaq 100 przełamał wrześniowy dołek, celem 28 300", tytul_en: "Nasdaq 100 breaks the September low, eyeing 28,300",
    lead: "Nasdaq 100 stracił w piątek około 3,5% po wynikach Amazona i Intela i przełamał wrześniowy dołek przy 28 745. Dopóki indeks jest pod tym poziomem, bazą jest spadek do wsparcia 28 300.",
    lead_en: "The Nasdaq 100 lost about 3.5% on Friday after Amazon and Intel results and broke the September low at 28,745. While the index stays below that level, a drop to 28,300 support is the base case.",
    poziomy: { cena: 28412.27, opory: [28745, 29000], wsparcia: [28300] },
    scenariusze: [
      { typ: "spadkowy", tekst: "Bazowo spadek do 28 300 pkt (wsparcie według StoneX).", tekst_en: "Base case: a drop to 28,300 (support according to StoneX)." },
      { typ: "wzrostowy", tekst: "Zamknięcie dnia powyżej 28 745 (wrześniowy dołek, który StoneX nazywa „linią na piasku”) unieważnia scenariusz i otwiera drogę do 29 000.", tekst_en: "A daily close above 28,745 (the September low that StoneX calls the \"line in the sand\") invalidates the setup and opens the way to 29,000." }
    ],
    tresc: [
      "Nasdaq 100 jest przy 28 412 pkt (notowanie CFD, −3,5% w ciągu dnia), a Nasdaq Composite zamknął się na 25 442 (−2,8%), najgorszy dzień od czerwca. Poprzednia analiza spadkowa z celem 29 000 została rozliczona jako trafiona.",
      "Intel stracił około 29% po słabej prognozie, Reddit także około 29%, a Amazon rozczarował wynikami i wyższymi nakładami na AI. Sektor technologiczny w S&P 500 spadł o blisko 5%, a indeks VIX wzrósł do około 22,75. W październiku Nasdaq stracił ponad 5%.",
      "StoneX uznaje 28 745 (dołek z połowy września) za kluczowy poziom: jego przełamanie potwierdza niższy dołek. Wcześniej StoneX wskazywał wsparcie przy 28 300. Analiza ma krótki zasięg, bo indeks jest blisko celu; w przyszłym tygodniu wybory w USA i raport z rynku pracy."
    ],
    tresc_en: [
      "The Nasdaq 100 is at 28,412 (CFD quote, −3.5% on the day), and the Nasdaq Composite closed at 25,442 (−2.8%), its worst day since June. The previous bearish analysis with a 29,000 target was settled as a hit.",
      "Intel lost about 29% on a weak outlook, Reddit also about 29%, and Amazon disappointed with its results and higher AI spending. The S&P 500 tech sector fell almost 5%, and the VIX rose to about 22.75. The Nasdaq lost more than 5% in October.",
      "StoneX sees 28,745 (the mid-September low) as the key level: breaking it confirms a lower low. StoneX earlier pointed to support at 28,300. The analysis has a short reach because the index is close to the target; next week brings the US midterms and the jobs report."
    ],
    zrodla: [
      { nazwa: "StoneX: Nasdaq 100 forecast, Alphabet results reignite AI concerns (29 paź 2026)", url: "https://www.stonex.com/en-gb/news-and-analysis/nasdaq-100-forecast-alphabet-results-reignite-ai-concerns-2026-10-29/" },
      { nazwa: "TheStreet: Stock Market Today, 30 paź 2026", url: "https://www.thestreet.com/stock-market-today/stock-market-today-dow-jones-sp-500-nasdaq-updates-oct-30-2026" },
      { nazwa: "Trading Economics: rynek akcji USA (US100), 30 paź 2026", url: "https://tradingeconomics.com/united-states/stock-market" }
    ]
  },
  {
    id: "2026-10-30-bitcoin", instrument: "btcusd", data: "2026-10-30", interwal: "D1",
    kierunek: "spadkowy", ai: true, szkic: true,
    wynik: { status: "trafiona", data: "2026-10-30", komentarz: "30 paź po publikacji (cena 78 447) bitcoin spadł do 76 141 USD, poniżej celu S1 76 500, a żadna świeca dzienna nie zamknęła się nad R1 80 000. Źródło ceny: świece dzienne Coinbase.", komentarz_en: "On 30 Oct, after publication (price $78,447), bitcoin fell to $76,141, below the S1 target of $76,500, and no daily candle closed above R1 $80,000. Price source: Coinbase daily candles." },
    tytul: "Bitcoin pod 80 000 USD po włamaniu na Binance, celem 76 500", tytul_en: "Bitcoin below $80,000 after the Binance hack, eyeing $76,500",
    lead: "Bitcoin przełamał wsparcia 80 000 i 78 000 USD i jest najniżej od sześciu tygodni. Dopóki kurs jest pod 80 000, bazą jest test średniego kosztu krótkoterminowych posiadaczy przy 76 500.",
    lead_en: "Bitcoin broke the $80,000 and $78,000 supports and is at a six-week low. While the price stays below $80,000, a test of the short-term holders' average cost near $76,500 is the base case.",
    poziomy: { cena: 78447, opory: [80000, 81000], wsparcia: [76500, 73500] },
    scenariusze: [
      { typ: "spadkowy", tekst: "Bazowo spadek do 76 500 USD (średni koszt zakupu krótkoterminowych posiadaczy według KuCoin), a przy jego przełamaniu do strefy 73 100–73 500 (WazirX).", tekst_en: "Base case: a drop to $76,500 (the short-term holders' average cost basis according to KuCoin), and on a break to the $73,100–73,500 zone (WazirX)." },
      { typ: "wzrostowy", tekst: "Zamknięcie dnia powyżej 80 000 USD (przełamane wsparcie, teraz opór) unieważnia scenariusz i otwiera drogę do 81 000.", tekst_en: "A daily close above $80,000 (broken support, now resistance) invalidates the setup and opens the way to $81,000." }
    ],
    tresc: [
      "Bitcoin zamknął czwartek na 77 780 USD po minimum 77 699 i w piątek rano jest przy 78 447. Wcześniejsza analiza spadkowa z celem 78 000 została rozliczona jako trafiona.",
      "Presję wywołało włamanie na Binance: według KuCoin z gorących portfeli giełdy wypłynęło około 5,3–5,6 mld USD w ponad 60 aktywach, a Binance wstrzymał wpłaty i wypłaty i zapowiedział pokrycie strat. Indeks strachu i chciwości spadł z 51 do 30. Do tego doszła wyprzedaż spółek technologicznych po wynikach Alphabetu i Amazona.",
      "KuCoin wskazuje 76 500 USD jako kluczowe wsparcie krótkoterminowe, a WazirX kolejną strefę przy 73 100–73 500. CoinSwitch uważa przedział 80 000–81 000 za ważny dla odbicia."
    ],
    tresc_en: [
      "Bitcoin closed Thursday at $77,780 after a low of $77,699 and is at $78,447 on Friday morning. The previous bearish analysis with a $78,000 target was settled as a hit.",
      "The pressure came from the Binance hack: according to KuCoin about $5.3–5.6bn flowed out of the exchange's hot wallets in more than 60 assets, and Binance halted deposits and withdrawals and pledged to cover losses. The Fear & Greed Index fell from 51 to 30. A tech selloff after Alphabet and Amazon results added to it.",
      "KuCoin sees $76,500 as the key short-term support, and WazirX the next zone at $73,100–73,500. CoinSwitch considers $80,000–81,000 important for a recovery."
    ],
    zrodla: [
      { nazwa: "KuCoin: Crypto Daily Market Report (30 paź 2026)", url: "https://www.kucoin.com/news/articles/crypto-daily-market-report-october-30-2026" },
      { nazwa: "Analytics Insight: Bitcoin fell near USD 78,483 as Binance hack kept traders cautious (30 paź 2026)", url: "https://www.analyticsinsight.net/price-analysis/crypto-prices-today-bitcoin-fell-near-usd-78483-as-binance-hack-kept-traders-cautious" },
      { nazwa: "Coinbase: świece dzienne BTC-USD", url: "https://www.coinbase.com/price/bitcoin" }
    ]
  },
  {
    id: "2026-10-30-eurusd", instrument: "eurusd", data: "2026-10-30", interwal: "D1",
    kierunek: "neutralny", ai: true, szkic: true,
    tytul: "EUR/USD odbija od najniższego poziomu od maja 2025, zakres 1,1113–1,1260", tytul_en: "EUR/USD rebounds from its lowest since May 2025, range 1.1113–1.1260",
    lead: "Euro odbiło po spadku do najniższego poziomu od maja 2025 roku, bo spadek rentowności w USA osłabił dolara. Po decyzjach Fed i EBC bazą jest ruch w zakresie 1,1113–1,1260.",
    lead_en: "The euro rebounded after falling to its lowest since May 2025, as lower US yields weighed on the dollar. After the Fed and ECB decisions, trading within 1.1113–1.1260 is the base case.",
    poziomy: { cena: 1.1183, opory: [1.1260, 1.1355], wsparcia: [1.1113, 1.1000] },
    wynik: { status: "nietrafiona", data: "2026-11-11", komentarz: "11 lis EUR/USD zamknął dzień na 1,1089, poniżej dolnej granicy zakresu S1 1,1113. Świeca dzienna zamknęła się poza zakresem S1–R1. Źródło ceny: świece dzienne CNBC.", komentarz_en: "On 11 Nov EUR/USD closed at 1.1089, below the S1 lower bound of 1.1113. The daily candle closed outside the S1–R1 range. Price source: CNBC daily candles." },
    scenariusze: [
      { typ: "neutralny", tekst: "Bazowo konsolidacja między wsparciem 1,1113 (tegoroczne minimum z 14 października) a oporem 1,1260 (NordFX).", tekst_en: "Base case: consolidation between 1.1113 support (this year's 14 October low) and 1.1260 resistance (NordFX)." },
      { typ: "wzrostowy", tekst: "Zamknięcie dnia powyżej 1,1260 otwiera drogę do 1,1355.", tekst_en: "A daily close above 1.1260 opens the way to 1.1355." },
      { typ: "spadkowy", tekst: "Zamknięcie dnia poniżej 1,1113 otwiera drogę do 1,1000.", tekst_en: "A daily close below 1.1113 opens the way to 1.1000." }
    ],
    tresc: [
      "EUR/USD zamknął czwartek na 1,1178 po minimum 1,1103, najniższym od maja 2025 roku, i w piątek rano jest przy 1,1183. Wcześniejsza analiza spadkowa została rozliczona jako nietrafiona, bo kurs zamknął się nad oporem 1,1170.",
      "Dolara osłabił spadek rentowności obligacji USA (10-latki około 4,90%, najniżej od ponad miesiąca), bo wyprzedaż spółek AI skłoniła inwestorów do szukania bezpieczeństwa. Z drugiej strony mocny PKB (3,4%) i inflacja PCE 3,6% podtrzymują oczekiwania kolejnej podwyżki Fed, a EBC utrzymał stopy i może podnieść je w grudniu.",
      "NordFX wskazuje opory 1,1260 i 1,1355 oraz wsparcia przy tegorocznym minimum 1,1113, 200-tygodniowej średniej przy 1,1105 i 1,1000. Przy sprzecznych sygnałach z obu stron analiza zakłada konsolidację."
    ],
    tresc_en: [
      "EUR/USD closed Thursday at 1.1178 after a low of 1.1103, its lowest since May 2025, and is at 1.1183 on Friday morning. The previous bearish analysis was settled as a miss because the pair closed above the 1.1170 resistance.",
      "Lower US Treasury yields (the 10-year around 4.90%, its lowest in over a month) weighed on the dollar as the AI selloff drove a flight to safety. On the other hand, strong GDP (3.4%) and 3.6% PCE inflation keep expectations of another Fed hike alive, while the ECB held rates and may hike in December.",
      "NordFX sees resistance at 1.1260 and 1.1355 and support at this year's 1.1113 low, the 200-week average near 1.1105 and 1.1000. With mixed signals on both sides, this analysis assumes consolidation."
    ],
    zrodla: [
      { nazwa: "Yahoo Finance / Reuters: Yen gains after BOJ, AI jitters drive Treasury rally, weigh on dollar (30 paź 2026)", url: "https://finance.yahoo.com/markets/currencies/articles/yen-steady-boj-ai-jitters-015222078.html" },
      { nazwa: "Forexuro: EUR/USD Weekly Outlook, Fed and ECB, 26–30 paź 2026", url: "https://forexuro.com/forecasts/eurusd-week-26-october-2026" },
      { nazwa: "Trading Economics: jen japoński (z tabelą walut), 30 paź 2026", url: "https://tradingeconomics.com/japan/currency" }
    ]
  },
  {
    id: "2026-10-29-dax", instrument: "dax", data: "2026-10-29", interwal: "D1",
    kierunek: "wzrostowy", ai: true, szkic: true,
    tytul: "DAX nad 26 000 pkt, celem szczyt z 4 września przy 26 164", tytul_en: "DAX above 26,000, eyeing the 4 September high at 26,164",
    lead: "DAX wybił się z zakresu i zamknął czwartek na 26 040 pkt, najwyżej od siedmiu tygodni. Dopóki indeks trzyma się nad 25 665, bazą jest test szczytu z 4 września przy 26 164.",
    lead_en: "The DAX broke out of its range and closed Thursday at 26,040, a seven-week high. While the index holds above 25,665, a test of the 4 September high at 26,164 is the base case.",
    poziomy: { cena: 26039.68, opory: [26164], wsparcia: [25665, 25488] },
    wynik: { status: "trafiona", data: "2026-11-04", komentarz: "4 lis po wyborach w USA DAX wzrósł do około 26 278 pkt (+1,6%, najwyżej od końca sierpnia), powyżej celu R1 26 164, a od publikacji żadna świeca dzienna nie zamknęła się poniżej S1 25 665 (najniżej 25 818). Źródła ceny: Trading Economics (notowanie CFD), świece dzienne CNBC.", komentarz_en: "On 4 Nov, after the US elections, the DAX rose to about 26,278 (+1.6%, the highest since late August), above the R1 target of 26,164, and since publication no daily candle had closed below S1 25,665 (lowest close 25,818). Price sources: Trading Economics (CFD quote), CNBC daily candles." },
    scenariusze: [
      { typ: "wzrostowy", tekst: "Bazowo wzrost do 26 164 pkt (szczyt z 4 września, opór według TraderFox dla DZ Banku).", tekst_en: "Base case: a rise to 26,164 (the 4 September high, resistance according to TraderFox for DZ Bank)." },
      { typ: "spadkowy", tekst: "Zamknięcie dnia poniżej 25 665 (kluczowy poziom trendu według onvista) unieważnia scenariusz i otwiera drogę do 25 488 (minimum z 28 października).", tekst_en: "A daily close below 25,665 (the key trend level according to onvista) invalidates the setup and opens the way to 25,488 (the 28 October low)." }
    ],
    tresc: [
      "DAX zamknął czwartkową sesję Xetra na 26 039,68 pkt (+1,3%). Najmocniej rósł Adidas (+5,8% po zapowiedzi powrotu do wzrostu w IV kwartale), a na końcu indeksu był Vonovia (około −3%).",
      "EBC zgodnie z oczekiwaniami zostawił stopy bez zmian (depozytowa 2,50%), co rynek przyjął spokojnie. Christine Lagarde odejdzie z funkcji prezes wcześniej, 7 lutego 2027 roku.",
      "onvista wskazuje 25 665 jako poziom, nad którym trend wzrostowy pozostaje nienaruszony, i 26 120 (poziom z początku września) jako kolejny punkt odniesienia. TraderFox dla DZ Banku podaje opór 26 164 (szczyt z 4 września) i wsparcie 25 488. W piątek PKB Niemiec (8:00) i strefy euro (11:00) oraz inflacja w Niemczech (14:00)."
    ],
    tresc_en: [
      "The DAX closed Thursday's Xetra session at 26,039.68 (+1.3%). Adidas rose the most (+5.8% after guiding to a return to growth in Q4), while Vonovia was at the bottom of the index (about −3%).",
      "The ECB left rates unchanged as expected (deposit rate 2.50%), which the market took calmly. Christine Lagarde will leave the presidency early, on 7 February 2027.",
      "onvista sees 25,665 as the level above which the uptrend stays intact, and 26,120 (the early-September level) as the next reference point. TraderFox for DZ Bank gives resistance at 26,164 (the 4 September high) and support at 25,488. Friday brings German GDP (8:00), euro-area GDP (11:00) and German inflation (14:00)."
    ],
    zrodla: [
      { nazwa: "ARIVA.DE / dpa-AFX: Aktien Frankfurt Schluss, Dax über 26.000 Punkte, EZB-Leitzins stabil (29 paź 2026)", url: "https://www.ariva.de/news/roundup-aktien-frankfurt-schluss-dax-ueber-26-000-punkte-12187543" },
      { nazwa: "onvista: Dax überwindet letzte Hürde vor einem Anstieg auf 26.000 Punkte (29 paź 2026)", url: "https://www.onvista.de/news/2026/10-29-dax-ueberwindet-letzte-huerde-vor-einem-anstieg-auf-26-000-punkte-41123281-19-26569831" },
      { nazwa: "DZ BANK / TraderFox: Technische Analyse DAX (29 paź 2026)", url: "https://www.dzbank-wertpapiere.de/markets/daxanalyse" }
    ]
  },
  {
    id: "2026-10-29-bitcoin", instrument: "btcusd", data: "2026-10-29", interwal: "D1",
    kierunek: "spadkowy", ai: true, szkic: true,
    wynik: { status: "trafiona", data: "2026-10-29", komentarz: "29 paź bitcoin spadł do 77 699 USD, poniżej celu S1 78 000, zanim jakakolwiek świeca dzienna zamknęła się nad oporem R1 81 950. Źródło ceny: świece dzienne Coinbase.", komentarz_en: "On 29 Oct bitcoin fell to $77,699, below the S1 target of $78,000, before any daily candle closed above the R1 resistance of $81,950. Price source: Coinbase daily candles." },
    tytul: "Bitcoin przy 80 000 USD pod oporem 81 000–81 950, celem 78 000", tytul_en: "Bitcoin near $80,000 below the $81,000–81,950 resistance, eyeing $78,000",
    lead: "Bitcoin nie przebił strefy 81 000–81 950 USD i rano wrócił poniżej 80 000. Słaby popyt na rynku kasowym i ryzyko grudniowej podwyżki stóp Fed przemawiają za testem wsparcia 78 000 USD.",
    lead_en: "Bitcoin failed to break the $81,000–81,950 zone and slipped back below $80,000 this morning. Weak spot demand and the risk of a December Fed hike favour a test of $78,000 support.",
    poziomy: { cena: 79988, opory: [81950, 84856], wsparcia: [78000, 77600] },
    scenariusze: [
      { typ: "spadkowy", tekst: "Bazowo spadek do wsparcia 78 000 USD (Mudrex), a przy jego przełamaniu do górnej granicy strefy 73 000–77 600 (CryptoQuant).", tekst_en: "Base case: a drop to $78,000 support (Mudrex), and on a break to the top of the $73,000–77,600 zone (CryptoQuant)." },
      { typ: "wzrostowy", tekst: "Zamknięcie dnia powyżej 81 950 (górna granica strefy oporu, blisko średniego kosztu zakupu przez fundusze ETF) unieważnia scenariusz; wyżej leży maksimum z 21 paź przy 84 856.", tekst_en: "A daily close above $81,950 (top of the resistance zone, near the average ETF cost basis) invalidates the setup; above lies the 21 Oct high near $84,856." }
    ],
    tresc: [
      "Bitcoin zamknął środę na 81 249 USD, a w czwartek rano spadł do około 79 990 USD (dzienne minimum 79 586). Przez ostatnie dziesięć dni zamknięcia mieściły się w zakresie 80 000–84 000 USD.",
      "Według Analytics Insight odbicia hamuje strefa 81 000–81 800 USD, gdzie leży średni koszt zakupu przez fundusze ETF (około 81 500) i gdzie trafia podaż górników. CryptoQuant od 14 paź notuje ujemny popyt na rynku kasowym.",
      "Fed utrzymał stopy, ale dwoje członków głosowało za podwyżką, a rynek wycenia około 86–90% szans na podwyżkę w grudniu. Dziś PKB USA i inflacja PCE (13:30). Mudrex wskazuje wsparcie przy 78 000 USD."
    ],
    tresc_en: [
      "Bitcoin closed Wednesday at $81,249 and on Thursday morning fell to about $79,990 (daily low $79,586). Over the past ten days closes stayed within $80,000–84,000.",
      "According to Analytics Insight, rebounds stall in the $81,000–81,800 zone, where the average ETF cost basis sits (about $81,500) and miner supply arrives. CryptoQuant has recorded negative spot demand since 14 Oct.",
      "The Fed held rates, but two officials voted for a hike, and markets price about an 86–90% chance of a December hike. US GDP and PCE inflation are due today (13:30). Mudrex cites support near $78,000."
    ],
    zrodla: [
      { nazwa: "Analytics Insight: Bitcoin slips near USD 80,361 as Fed hold keeps hike fears alive (29 paź 2026)", url: "https://www.analyticsinsight.net/price-analysis/crypto-prices-today-bitcoin-slips-near-usd-80361-as-fed-hold-keeps-hike-fears-alive" },
      { nazwa: "Coinbase: świece dzienne BTC-USD", url: "https://www.coinbase.com/price/bitcoin" }
    ]
  },
  {
    id: "2026-10-29-nasdaq", instrument: "nasdaq", data: "2026-10-29", interwal: "D1",
    kierunek: "spadkowy", ai: true, szkic: true,
    wynik: { status: "trafiona", data: "2026-10-30", komentarz: "30 paź Nasdaq 100 spadł o około 3,5% do około 28 400 pkt, poniżej celu S1 29 000, a wcześniej żadna świeca dzienna nie zamknęła się nad R1 29 800 (29 paź zamknięcie 29 402). Źródła ceny: Trading Economics, TheStreet, świece dzienne CNBC.", komentarz_en: "On 30 Oct the Nasdaq 100 fell about 3.5% to around 28,400, below the S1 target of 29,000, and no daily candle had closed above R1 29,800 before that (29 Oct close 29,402). Price sources: Trading Economics, TheStreet, CNBC daily candles." },
    tytul: "Nasdaq 100 cofa się spod 29 800 po rozczarowaniu Alphabetu, celem 29 000", tytul_en: "Nasdaq 100 retreats from 29,800 after Alphabet disappoints, eyeing 29,000",
    lead: "Indeks zamknął środę tuż nad 50-dniową średnią przy 29 800, ale po słabych wynikach Alphabetu kontrakty spadają o około 1,2%. Dopóki Nasdaq 100 jest pod 29 800, bazą jest powrót do wsparcia 29 000.",
    lead_en: "The index closed Wednesday just above the 50-day average near 29,800, but after Alphabet's weak results futures are down about 1.2%. While the Nasdaq 100 stays below 29,800, a return to 29,000 support is the base case.",
    poziomy: { cena: 29447, opory: [29800, 30000], wsparcia: [29000, 28300] },
    scenariusze: [
      { typ: "spadkowy", tekst: "Bazowo spadek do wsparcia 29 000, wielokrotnie testowanego w październiku, a przy jego przełamaniu do czerwcowego minimum 28 300.", tekst_en: "Base case: a drop to 29,000 support, tested repeatedly in October, and on a break to the June low of 28,300." },
      { typ: "wzrostowy", tekst: "Zamknięcie dnia powyżej 29 800 (50-dniowa średnia EMA) unieważnia scenariusz i otwiera drogę do 30 000.", tekst_en: "A daily close above 29,800 (the 50-day EMA) invalidates the setup and opens the way to 30,000." }
    ],
    tresc: [
      "Nasdaq 100 zamknął środę na 29 813 pkt (+0,5%), trzeci dzień wzrostów. Po sesji Alphabet stracił ponad 8%: zysk na akcję 2,12 USD wobec oczekiwanych 3,02 i ujemny przepływ gotówki przy nakładach 51 mld USD. Microsoft zyskał około 5% po lepszych wynikach i wzroście Azure o 48%.",
      "Rano kontrakty CFD na Nasdaq 100 są przy 29 447 pkt, około 1,2% pod środowym zamknięciem. W Azji Kospi stracił 2,8% po spadku Samsunga. Fed utrzymał stopy, ale rynek wycenia grudniową podwyżkę.",
      "StoneX wskazuje opór 29 800 (50-dniowa średnia EMA, gdzie wcześniejsze odbicia się zatrzymywały) i 30 000 oraz wsparcia 29 000 i 28 300. Dziś PKB i inflacja PCE (13:30), a po sesji wyniki Amazona."
    ],
    tresc_en: [
      "The Nasdaq 100 closed Wednesday at 29,813 (+0.5%), a third straight gain. After the close Alphabet fell over 8%: EPS of $2.12 versus $3.02 expected and negative free cash flow on $51bn of capex. Microsoft rose about 5% on better results and 48% Azure growth.",
      "This morning Nasdaq 100 CFDs trade near 29,447, about 1.2% below Wednesday's close. In Asia the Kospi lost 2.8% after Samsung fell. The Fed held rates, but markets price a December hike.",
      "StoneX cites resistance at 29,800 (the 50-day EMA, where earlier rebounds stalled) and 30,000, with support at 29,000 and 28,300. GDP and PCE inflation are due today (13:30), with Amazon results after the close."
    ],
    zrodla: [
      { nazwa: "StoneX: Nasdaq 100 Forecast, NDX rebounds as Anthropic files for IPO (26 paź 2026)", url: "https://www.stonex.com/en-gb/news-and-analysis/nasdaq-100-forecast-ndx-rebounds-as-anthropic-files-for-ipo/" },
      { nazwa: "TradingKey: Alphabet Q3 2026 earnings (28 paź 2026)", url: "https://www.tradingkey.com/analysis/stocks/us-stocks/262248965-google-earnings-report-q3-services-cloud-search-capital-expenditures-cash-tradingkey" },
      { nazwa: "Trading Economics: US100 (29 paź 2026, rano)", url: "https://tradingeconomics.com/united-states/stock-market" }
    ]
  },
  {
    id: "2026-10-28-eurusd", instrument: "eurusd", data: "2026-10-28", interwal: "D1",
    kierunek: "spadkowy", ai: true, szkic: true,
    wynik: { status: "nietrafiona", data: "2026-10-29", komentarz: "29 paź EUR/USD zamknął się na 1,1178, powyżej oporu R1 1,1170, zanim kurs dotknął celu S1 1,1080 (minimum 1,1103). Źródło ceny: świece dzienne CNBC.", komentarz_en: "On 29 Oct EUR/USD closed at 1.1178, above the R1 resistance of 1.1170, before reaching the S1 target of 1.1080 (low 1.1103). Price source: CNBC daily candles." },
    tytul: "EUR/USD przy październikowych minimach, celem strefa 1,1050–1,1080", tytul_en: "EUR/USD at October lows, eyeing the 1.1050–1.1080 zone",
    lead: "Euro jest najsłabiej od kwietnia 2025 roku i notowane poniżej wszystkich głównych średnich. Dopóki kurs jest pod 1,1170, bazą jest spadek do strefy 1,1050–1,1080.",
    lead_en: "The euro is at its weakest since April 2025 and trades below all major moving averages. While the rate stays below 1.1170, a drop to the 1.1050–1.1080 zone is the base case.",
    poziomy: { cena: 1.1122, opory: [1.1170, 1.1220], wsparcia: [1.1080, 1.1050] },
    scenariusze: [
      { typ: "spadkowy", tekst: "Bazowo przełamanie 1,1115 i spadek do strefy 1,1050–1,1080 (minimalny cel według Traders Union).", tekst_en: "Base case: a break of 1.1115 and a drop to the 1.1050–1.1080 zone (the minimum target according to Traders Union)." },
      { typ: "wzrostowy", tekst: "Zamknięcie dnia powyżej 1,1170 (górna granica strefy 1,1160–1,1170) unieważnia scenariusz i otwiera drogę do 1,1200–1,1220, gdzie leżą krótkie średnie.", tekst_en: "A daily close above 1.1170 (top of the 1.1160–1.1170 zone) invalidates the setup and opens the way to 1.1200–1.1220, where the short-term averages lie." }
    ],
    tresc: [
      "EUR/USD zamknął wtorek na 1,1122 (−0,45%), najniżej od kwietnia 2025 roku, i rano utrzymuje się przy 1,1122. Dolar zyskuje przed dzisiejszą decyzją Fed, a napięcia na Bliskim Wschodzie zwiększają popyt na amerykańską walutę.",
      "Strefę euro osłabiają spowolnienie gospodarki przy uporczywej inflacji i problemy finansów publicznych Francji, której PMI spadł do 48,4 pkt. EBC w czwartek najpewniej utrzyma stopę depozytową na 2,50%.",
      "Traders Union ocenia perspektywę jako negatywną: przełamanie 1,1115 otwiera drogę do 1,1080–1,1050, a dopiero wybicie ponad 1,1160–1,1170 zmieniłoby obraz. RoboForex wskazuje opór 1,1200 i wsparcia 1,1120 i 1,1100."
    ],
    tresc_en: [
      "EUR/USD closed Tuesday at 1.1122 (−0.45%), its lowest since April 2025, and holds near 1.1122 this morning. The dollar gains ahead of today's Fed decision, and Middle East tensions add to demand for the US currency.",
      "The euro area is weighed by a slowing economy with sticky inflation and by France's public finance problems, with its PMI down to 48.4. The ECB will most likely keep the deposit rate at 2.50% on Thursday.",
      "Traders Union sees the outlook as negative: a break of 1.1115 opens the way to 1.1080–1.1050, and only a move above 1.1160–1.1170 would change the picture. RoboForex cites resistance at 1.1200 and support at 1.1120 and 1.1100."
    ],
    zrodla: [
      { nazwa: "Traders Union: EUR/USD remains vulnerable near October lows (27 paź 2026)", url: "https://tradersunion.com/news/currencies/show/3980473-eur-usd-remains-vulnerable-near-october-lows-ahead-of-central-bank-decisions/" },
      { nazwa: "RoboForex: EURUSD forecast, 27 paź 2026", url: "https://roboforex.com/beginners/analytics/forex-forecast/currencies/eur-usd-forecast-2026-10-27/" },
      { nazwa: "Trading Economics: EUR/USD (28 paź 2026, rano)", url: "https://tradingeconomics.com/euro-area/currency" }
    ]
  },
  {
    id: "2026-10-28-usdjpy", instrument: "usdjpy", data: "2026-10-28", interwal: "D1",
    kierunek: "neutralny", ai: true, szkic: true,
    tytul: "USD/JPY przy 158 między przewagą rentowności a ryzykiem interwencji", tytul_en: "USD/JPY near 158, caught between the yield gap and intervention risk",
    lead: "Para wróciła do 158, ale przed decyzjami Fed i Banku Japonii wzrosty ogranicza ryzyko interwencji. Bazą jest ruch w zakresie 156,75–159,05.",
    lead_en: "The pair is back at 158, but ahead of the Fed and Bank of Japan decisions intervention risk caps gains. Trading within 156.75–159.05 is the base case.",
    poziomy: { cena: 157.95, opory: [159.05, 160.00], wsparcia: [156.75, 155.11] },
    wynik: { status: "trafiona", data: "2026-11-10", komentarz: "Przez 10 sesji (28 paź – 10 lis) każde zamknięcie dnia USD/JPY mieściło się w zakresie 156,75–159,05 (od 157,53 do 158,73). Źródło ceny: świece dzienne CNBC.", komentarz_en: "Over 10 sessions (28 Oct – 10 Nov) every USD/JPY daily close stayed within the 156.75–159.05 range (from 157.53 to 158.73). Price source: CNBC daily candles." },
    scenariusze: [
      { typ: "neutralny", tekst: "Bazowo konsolidacja między wrześniowym minimum 156,75 a październikowym maksimum 159,05.", tekst_en: "Base case: consolidation between the September low of 156.75 and the October high of 159.05." },
      { typ: "wzrostowy", tekst: "Zamknięcie dnia powyżej 159,05 otwiera drogę do 160,00, gdzie ryzyko interwencji jest największe.", tekst_en: "A daily close above 159.05 opens the way to 160.00, where intervention risk is highest." },
      { typ: "spadkowy", tekst: "Zamknięcie dnia poniżej 156,75 oznaczałoby wyraźne umocnienie jena i otwiera drogę do 155,11.", tekst_en: "A daily close below 156.75 would signal clear yen strength and opens the way to 155.11." }
    ],
    tresc: [
      "USD/JPY zamknął wtorek na 157,94 (+0,3%), a rano jest przy 157,95. Dolar zyskuje przed dzisiejszą decyzją Fed, a różnica rentowności 10-latek USA i Japonii wciąż wspiera parę.",
      "Wzrosty ogranicza ryzyko interwencji: w lipcu Japonia interweniowała razem z USA po wybiciu ponad 160, a każde podejście do 159,05 kończyło się ostrzeżeniami Tokio. Bank Japonii w piątek najpewniej utrzyma stopę 1,25%, ale może zasygnalizować grudniową podwyżkę.",
      "Investing.com wskazuje wsparcia 156,75 (zamknięcie poniżej oznaczałoby zwrot na korzyść jena) i 155,11 oraz opory 159,05 i 160,00. XTB spodziewa się konsolidacji przy 157–158 do czasu decyzji banków centralnych."
    ],
    tresc_en: [
      "USD/JPY closed Tuesday at 157.94 (+0.3%) and trades near 157.95 this morning. The dollar gains ahead of today's Fed decision, and the gap between US and Japanese 10-year yields still supports the pair.",
      "Intervention risk caps gains: in July Japan intervened jointly with the US after a break above 160, and each approach to 159.05 has drawn warnings from Tokyo. The Bank of Japan will most likely hold at 1.25% on Friday but may signal a December hike.",
      "Investing.com cites support at 156.75 (a close below would signal a shift towards yen strength) and 155.11, with resistance at 159.05 and 160.00. XTB expects consolidation around 157–158 until the central bank decisions."
    ],
    zrodla: [
      { nazwa: "Investing.com: USD/JPY Near 158 as Yield Gap Support Collides With Japan's Intervention Risk (16 paź 2026)", url: "https://ca.investing.com/analysis/usdjpy-near-158-as-yield-gap-support-collides-with-japans-intervention-risk-200628629" },
      { nazwa: "XTB: Chart of the Day, USDJPY caught in a trap (27 paź 2026)", url: "https://www.xtb.com/en/market-analysis/chart-of-the-day-usdjpy-caught-in-a-trap-tokyo-intervention-and-a-hawkish-boj-loom" },
      { nazwa: "Trading Economics: USD/JPY (28 paź 2026, rano)", url: "https://tradingeconomics.com/euro-area/currency" }
    ]
  },
  {
    id: "2026-10-27-dax", instrument: "dax", data: "2026-10-27", interwal: "D1",
    kierunek: "neutralny", ai: true, szkic: true,
    wynik: { status: "nietrafiona", data: "2026-10-29", komentarz: "29 paź DAX zamknął sesję Xetra na 26 039,68 pkt, powyżej górnej granicy zakresu R1 25 800. Zamknięcie dnia wypadło poza zakresem S1–R1. Źródło ceny: ARIVA.DE / dpa-AFX.", komentarz_en: "On 29 Oct the DAX closed the Xetra session at 26,039.68, above the R1 upper bound of 25,800. The daily close fell outside the S1–R1 range. Price source: ARIVA.DE / dpa-AFX." },
    tytul: "DAX w zawężającym się zakresie przed Fed i EBC", tytul_en: "DAX in a narrowing range ahead of the Fed and ECB",
    lead: "DAX odrobił w dwa dni cały piątkowy spadek i zamknął wtorek na 25 591 pkt. Przed decyzjami Fed i EBC oraz wynikami Big Tech bazą jest ruch w zakresie 25 317–25 800.",
    lead_en: "The DAX recouped Friday's entire drop in two days and closed Tuesday at 25,591. Ahead of the Fed and ECB decisions and Big Tech results, trading within 25,317–25,800 is the base case.",
    poziomy: { cena: 25591, opory: [25800, 25900], wsparcia: [25317, 25000] },
    scenariusze: [
      { typ: "neutralny", tekst: "Bazowo konsolidacja między wsparciem 25 317 (gdzie indeks stabilizował się w poniedziałek i wtorek) a oporem 25 800.", tekst_en: "Base case: consolidation between 25,317 support (where the index stabilised on Monday and Tuesday) and 25,800 resistance." },
      { typ: "wzrostowy", tekst: "Zamknięcie dnia powyżej 25 800 (sygnał kupna według wallstreet-online) otwiera drogę do 25 900, rekordowego zamknięcia.", tekst_en: "A daily close above 25,800 (a buy signal according to wallstreet-online) opens the way to 25,900, the record close." },
      { typ: "spadkowy", tekst: "Zamknięcie dnia poniżej 25 317 otwiera drogę do 25 000.", tekst_en: "A daily close below 25,317 opens the way to 25,000." }
    ],
    tresc: [
      "DAX zamknął wtorkową sesję Xetra na 25 590,77 pkt (+0,7%), po poniedziałkowym wzroście o 0,9%. Najmocniej rosło Porsche (blisko +4% po wynikach), a traciły Mercedes-Benz (blisko −4% po obniżeniu prognozy zysku) i Beiersdorf (−3,3%).",
      "Według finanzen.at zakres wahań się zawęża: kluczowe wsparcie leży przy 25 317, a trwały ruch powyżej 25 700 poprawiłby obraz wykresu. wallstreet-online wskazuje 25 800 jako sygnał kupna, a rekordowe zamknięcie to około 25 900.",
      "W środę decyzja Fed oraz wyniki Microsoftu i Alphabetu, w czwartek EBC i Amazon, w piątek Bank Japonii i PKB Niemiec. Przy tylu wydarzeniach analiza zakłada konsolidację, a nie kierunek."
    ],
    tresc_en: [
      "The DAX closed Tuesday's Xetra session at 25,590.77 (+0.7%), after Monday's 0.9% gain. Porsche rose the most (nearly +4% after results), while Mercedes-Benz (nearly −4% after a profit warning) and Beiersdorf (−3.3%) fell.",
      "According to finanzen.at the trading range is narrowing: key support lies at 25,317, and a sustained move above 25,700 would improve the chart. wallstreet-online sees 25,800 as a buy signal, and the record close is about 25,900.",
      "Wednesday brings the Fed decision and results from Microsoft and Alphabet, Thursday the ECB and Amazon, Friday the Bank of Japan and German GDP. With so many events, this analysis assumes consolidation rather than a direction."
    ],
    zrodla: [
      { nazwa: "ARIVA.DE / dpa-AFX: Aktien Frankfurt Schluss, Dax steigt vor Tech-Zahlen (27 paź 2026)", url: "https://www.ariva.de/news/roundup-aktien-frankfurt-schluss-dax-steigt-vor-tech-zahlen-12183820" },
      { nazwa: "finanzen.at: DAX überraschend stark (27 paź 2026)", url: "https://www.finanzen.at/nachrichten/aktien/dax-ueberraschend-stark-jetzt-noch-long-vor-der-fed-1036671323" },
      { nazwa: "wallstreet-online: DAX: Mal hoch, mal wieder runter (20 paź 2026)", url: "https://www.wallstreet-online.de/nachricht/21549809-dax-hoch-runter" }
    ]
  },
  {
    id: "2026-10-27-usdpln", instrument: "usdpln", data: "2026-10-27", interwal: "D1",
    kierunek: "wzrostowy", ai: true, szkic: true,
    tytul: "Dolar po 3,94 zł, celem górna granica kanału przy 3,98", tytul_en: "The dollar at 3.94 zloty, eyeing the channel top near 3.98",
    lead: "USD/PLN przebił w poniedziałek kwietniowe maksima z 2025 roku przy 3,94 i jest najwyżej od półtora roku. Dopóki kurs trzyma się nad 3,92, bazą jest ruch w stronę górnej granicy tegorocznego kanału wzrostowego.",
    lead_en: "USD/PLN broke above the April 2025 highs near 3.94 on Monday and is at an 18-month high. While the rate holds above 3.92, a move towards the top of this year's rising channel is the base case.",
    poziomy: { cena: 3.9437, opory: [3.9800, 4.0000], wsparcia: [3.9200, 3.9002] },
    wynik: { status: "nietrafiona", data: "2026-11-04", komentarz: "4 lis USD/PLN zamknął dzień na 3,9032, poniżej S1 3,92, zanim kurs dotknął celu R1 3,98 (najwyżej 3,9649). Źródło ceny: świece dzienne CNBC.", komentarz_en: "On 4 Nov USD/PLN closed at 3.9032, below S1 3.92, before reaching the R1 target of 3.98 (high 3.9649). Price source: CNBC daily candles." },
    scenariusze: [
      { typ: "wzrostowy", tekst: "Bazowo wzrost do około 3,98 zł (górna granica tegorocznego kanału wzrostowego według Comparic), a przy jej przełamaniu do 4,00 zł.", tekst_en: "Base case: a rise to about 3.98 zloty (the top of this year's rising channel according to Comparic), and on a break to 4.00 zloty." },
      { typ: "spadkowy", tekst: "Zamknięcie dnia poniżej 3,92 (przełamany opór, teraz wsparcie) unieważnia scenariusz i otwiera drogę do 3,9002.", tekst_en: "A daily close below 3.92 (broken resistance, now support) invalidates the setup and opens the way to 3.9002." }
    ],
    tresc: [
      "USD/PLN zamknął poniedziałek na 3,9373 po dziennym maksimum 3,9418, a we wtorek rano jest przy 3,9437 (wyliczone z EUR/PLN 4,4039 i EUR/USD 1,1167). EUR/PLN jest najwyżej od ponad dwóch lat.",
      "Dolar zyskuje na oczekiwaniach kolejnych podwyżek stóp Fed (rynek wycenia około 82% szans na grudniową podwyżkę) i na napięciach wokół Iranu. Euro słabnie po gorszych danych i przez problemy finansów publicznych Francji, a słabość złotego trwa od kilku tygodni.",
      "Według Comparic kluczowym oporem było 3,92 zł; po jego przełamaniu kolejne poziomy to kwietniowe maksima z 2025 roku przy 3,94 i górna granica kanału wzrostowego przy około 3,98. W środę decyzja Fed, w czwartek EBC."
    ],
    tresc_en: [
      "USD/PLN closed Monday at 3.9373 after a daily high of 3.9418, and on Tuesday morning trades near 3.9437 (derived from EUR/PLN 4.4039 and EUR/USD 1.1167). EUR/PLN is at its highest in over two years.",
      "The dollar is supported by expectations of further Fed hikes (markets price about an 82% chance of a December hike) and tensions around Iran. The euro weakens on softer data and France's public finance problems, and the zloty's slide has lasted several weeks.",
      "According to Comparic, 3.92 zloty was the key resistance; after its break the next levels are the April 2025 highs near 3.94 and the top of the rising channel near 3.98. The Fed decides on Wednesday, the ECB on Thursday."
    ],
    zrodla: [
      { nazwa: "Comparic: Dolar kontynuuje wzrosty, kurs złotego mocno traci (26 paź 2026)", url: "https://comparic.pl/dolar-kontynuuje-wzrosty-kurs-zlotego-mocno-traci-26-pazdziernika-2026-r/" },
      { nazwa: "Parkiet: Popołudniowe umocnienie dolara, USD najwyżej od kilkunastu miesięcy (26 paź 2026)", url: "https://www.parkiet.com/waluty/art45400771-popoludniowe-umocnienie-dolara-usd-najwyzej-od-kilkunastu-miesiecy" },
      { nazwa: "Trading Economics: EUR/USD i EUR/PLN (27 paź 2026, rano)", url: "https://tradingeconomics.com/euro-area/currency" }
    ]
  },
  {
    id: "2026-10-27-nasdaq", instrument: "nasdaq", data: "2026-10-27", interwal: "D1",
    kierunek: "neutralny", ai: true, szkic: true,
    wynik: { status: "nietrafiona", data: "2026-10-28", komentarz: "28 paź Nasdaq 100 zamknął sesję na 29 813 pkt, powyżej górnej granicy zakresu R1 29 800. Świeca dzienna zamknęła się poza zakresem S1–R1. Źródło ceny: świece dzienne CNBC.", komentarz_en: "On 28 Oct the Nasdaq 100 closed at 29,813, above the R1 upper bound of 29,800. The daily candle closed outside the S1–R1 range. Price source: CNBC daily candles." },
    tytul: "Nasdaq 100 odbija po wniosku Anthropic, ale przed Fed i wynikami w zakresie 29 000–29 800", tytul_en: "Nasdaq 100 rebounds on Anthropic's filing, but stays in a 29,000–29,800 range ahead of the Fed and earnings",
    lead: "Indeks wrócił nad 29 200 dzięki odbiciu spółek AI, ale wciąż jest pod 50-dniową średnią przy 29 800. Przed decyzją Fed i wynikami Microsoftu, Alphabetu i Amazona bazą jest ruch w zakresie 29 000–29 800.",
    lead_en: "The index climbed back above 29,200 on a rebound in AI stocks but remains below the 50-day average near 29,800. Ahead of the Fed decision and results from Microsoft, Alphabet and Amazon, trading within 29,000–29,800 is the base case.",
    poziomy: { cena: 29273, opory: [29800, 30000], wsparcia: [29000, 28300] },
    scenariusze: [
      { typ: "neutralny", tekst: "Bazowo konsolidacja między wsparciem 29 000 a 50-dniową średnią EMA przy 29 800.", tekst_en: "Base case: consolidation between 29,000 support and the 50-day EMA near 29,800." },
      { typ: "spadkowy", tekst: "Zamknięcie dnia poniżej 29 000 otwiera drogę do czerwcowego minimum 28 300.", tekst_en: "A daily close below 29,000 opens the way to the June low of 28,300." },
      { typ: "wzrostowy", tekst: "Zamknięcie dnia powyżej 29 800 otwiera drogę do 30 000 i linii trendu przy 30 200.", tekst_en: "A daily close above 29,800 opens the way to 30,000 and the trend line near 30,200." }
    ],
    tresc: [
      "Nasdaq 100 zamknął poniedziałek na 29 273 pkt (+1,1%) po dziennym maksimum 29 404. Spółki AI i producenci chipów odbili po tym, jak Anthropic złożył prospekt przed debiutem na Nasdaq. W Azji Kospi zyskał we wtorek 3,4%, a Nikkei 1,7%.",
      "StoneX ocenia obraz techniczny jako spadkowy: odbicie zatrzymało się wcześniej na 50-dniowej średniej EMA przy 29 800, a wsparcie 29 000 było testowane kilka razy. Poniżej leży czerwcowe minimum 28 300, a powyżej 30 000 i linia trendu przy 30 200.",
      "W środę decyzja Fed (rynek spodziewa się utrzymania stóp, ale wycenia grudniową podwyżkę) oraz wyniki Microsoftu i Alphabetu, w czwartek Amazona, PKB i inflacja PCE. Te wydarzenia mogą wybić indeks z zakresu, dlatego ta analiza zakłada konsolidację, a nie kierunek."
    ],
    tresc_en: [
      "The Nasdaq 100 closed Monday at 29,273 (+1.1%) after a daily high of 29,404. AI stocks and chipmakers rebounded after Anthropic filed a prospectus to list on Nasdaq. In Asia on Tuesday the Kospi gained 3.4% and the Nikkei 1.7%.",
      "StoneX sees the technical picture as bearish: earlier rebounds stalled at the 50-day EMA near 29,800, and 29,000 support has been tested several times. Below lies the June low of 28,300, above it 30,000 and the trend line near 30,200.",
      "Wednesday brings the Fed decision (a hold is expected, but markets price a December hike) and results from Microsoft and Alphabet, with Amazon, GDP and PCE inflation on Thursday. These events could break the index out of its range, so this analysis assumes consolidation rather than a direction."
    ],
    zrodla: [
      { nazwa: "StoneX: Nasdaq 100 Forecast, NDX rebounds as Anthropic files for IPO (26 paź 2026)", url: "https://www.stonex.com/en-gb/news-and-analysis/nasdaq-100-forecast-ndx-rebounds-as-anthropic-files-for-ipo/" },
      { nazwa: "investingLive: Asia-Pacific market news, Regional stocks mostly rose (27 paź 2026)", url: "https://investinglive.com/news/investinglive-asia-pacific-market-news-regional-stocks-mostly-rose/" },
      { nazwa: "Trading Economics: rynek akcji USA (US100), 26 paź 2026", url: "https://tradingeconomics.com/united-states/stock-market" }
    ]
  },
  {
    id: "2026-10-26-usdpln", instrument: "usdpln", data: "2026-10-26", interwal: "D1",
    kierunek: "wzrostowy", ai: true, szkic: true,
    wynik: { status: "trafiona", data: "2026-10-26", komentarz: "26 paź USD/PLN doszedł do 3,9418, powyżej oporu R1 3,9345, a dzień zamknął na 3,9373. Kurs nie zamknął się poniżej S1 3,9002. Analiza ukazała się rano przy kursie 3,9266, a maksimum padło po publikacji. Źródło ceny: świece dzienne CNBC.", komentarz_en: "On 26 Oct USD/PLN reached 3.9418, above R1 resistance at 3.9345, and closed the day at 3.9373. The rate did not close below S1 at 3.9002. The analysis was published in the morning at 3.9266, and the high came after publication. Price source: CNBC daily candles." },
    tytul: "Dolar przy 3,93 zł, najdrożej od prawie dwóch lat", tytul_en: "The dollar near 3.93 zloty, its highest in almost two years",
    lead: "USD/PLN wybił się w piątek ponad strefę oporu 3,9156–3,9255 i zamknął tydzień na 3,9264. Dopóki kurs trzyma się nad 3,9002, bazą jest test piątkowego maksimum 3,9345.",
    lead_en: "USD/PLN broke above the 3.9156–3.9255 resistance zone on Friday and closed the week at 3.9264. While the rate holds above 3.9002, a test of Friday's 3.9345 high is the base case.",
    poziomy: { cena: 3.9266, opory: [3.9345, 4.0000], wsparcia: [3.9002, 3.8785] },
    scenariusze: [
      { typ: "wzrostowy", tekst: "Bazowo wzrost do piątkowego maksimum 3,9345, najwyżej od prawie dwóch lat, a przy jego przełamaniu w stronę 4,00 zł, poziomu wskazywanego przez analityków.", tekst_en: "Base case: a rise to Friday's high of 3.9345, the highest in almost two years, and on a break towards 4.00 zloty, the level analysts point to." },
      { typ: "spadkowy", tekst: "Zamknięcie dnia poniżej 3,9002 (pierwsze wsparcie według DM BOŚ) unieważnia scenariusz i otwiera drogę do 3,8785.", tekst_en: "A daily close below 3.9002 (first support according to DM BOŚ) invalidates the setup and opens the way to 3.8785." }
    ],
    tresc: [
      "USD/PLN zamknął piątek na 3,9264 (+0,7%) po dziennym maksimum 3,9345. W poniedziałek rano dolar kosztuje około 3,9266 zł. EUR/PLN jest przy 4,40, na górnej granicy strefy oporu 4,39–4,40.",
      "Dolar zyskuje dzięki drogiej ropie (Brent około 115 USD), oczekiwaniom na kolejne podwyżki stóp Fed i obawom o finanse publiczne Francji. Złotemu ciążą też prognozy Fitch, który podniósł szacunek deficytu Polski na 2026 rok do 7,3% PKB.",
      "Analityk DM BOŚ wskazywał strefę oporu 3,9156–3,9255 oraz wsparcia 3,9002 i 3,8785. Strefa została przełamana, a PKO BP spodziewa się utrzymania presji wzrostowej na USD/PLN. W tym tygodniu kluczowe będą decyzje Fed (środa) i EBC (czwartek)."
    ],
    tresc_en: [
      "USD/PLN closed Friday at 3.9264 (+0.7%) after a daily high of 3.9345. On Monday morning the dollar trades near 3.9266 zloty. EUR/PLN is near 4.40, at the top of the 4.39–4.40 resistance zone.",
      "The dollar is supported by pricey oil (Brent near $115), expectations of further Fed hikes and worries over France's public finances. The zloty is also weighed by Fitch, which raised its 2026 Polish deficit estimate to 7.3% of GDP.",
      "A DM BOŚ analyst cited a 3.9156–3.9255 resistance zone and support at 3.9002 and 3.8785. The zone has broken, and PKO BP expects upward pressure on USD/PLN to persist. This week the Fed (Wednesday) and ECB (Thursday) decisions are key."
    ],
    zrodla: [
      { nazwa: "Comparic: Kurs dolara blisko 3,93 zł. Kluczowe poziomy dla USD/PLN (12 paź 2026)", url: "https://comparic.pl/kurs-dolara-blisko-393-zl-kluczowe-poziomy-dla-usd-pln-i-eur-usd/" },
      { nazwa: "Super Biznes: Dolar o krok od 4 zł (13 paź 2026)", url: "https://superbiz.se.pl/wiadomosci/dolar-o-krok-od-4-zl-funt-najdrozszy-od-prawie-dwoch-lat-aa-53HG-mF7w-yTrZ.html" },
      { nazwa: "money.pl: Kurs dolara do złotego 26.10.2026", url: "https://www.money.pl/pieniadze/ile-kosztuje-dolar-kurs-dolara-do-zlotego-pln-usd-26-10-2026-7344105680009312a.html" },
      { nazwa: "CNBC: USD/PLN, świeca dzienna 23 paź 2026", url: "https://www.cnbc.com/quotes/PLN=" }
    ]
  },
  {
    id: "2026-10-23-dax", instrument: "dax", data: "2026-10-23", interwal: "D1",
    kierunek: "spadkowy", ai: true, szkic: true,
    wynik: { status: "nietrafiona", data: "2026-10-27", komentarz: "27 paź DAX zamknął sesję Xetra na 25 590,77 pkt (+0,7%), powyżej poziomu unieważnienia R1 25 475, zanim cena dotknęła wsparcia S1 24 800 (najniżej od publikacji: 25 014 23 paź). Źródło ceny: ARIVA.DE / dpa-AFX.", komentarz_en: "On 27 Oct the DAX closed the Xetra session at 25,590.77 (+0.7%), above the R1 invalidation level of 25,475, before price touched S1 support at 24,800 (lowest since publication: 25,014 on 23 Oct). Price source: ARIVA.DE / dpa-AFX." },
    tytul: "DAX traci po słabym PMI z Francji, celem strefa 24 800", tytul_en: "DAX slips after weak French PMI, eyeing the 24,800 zone",
    lead: "DAX zamknął piątek na 25 182 pkt, poniżej 10-dniowej średniej i wsparcia 25 325. Dopóki indeks jest pod strefą 25 450–25 475, bazą jest powrót do wsparcia 24 800.",
    lead_en: "The DAX closed Friday at 25,182, below its 10-day average and the 25,325 support. While the index stays below the 25,450–25,475 zone, a return to 24,800 support is the base case.",
    poziomy: { cena: 25182, opory: [25475, 25800], wsparcia: [24800, 24480] },
    scenariusze: [
      { typ: "spadkowy", tekst: "Bazowo spadek do strefy 24 800–24 850 (wielokrotnie potwierdzone wsparcie i październikowe minimum 24 792), a przy jej przełamaniu do 24 480.", tekst_en: "Base case: a drop to the 24,800–24,850 zone (repeatedly confirmed support and the October low of 24,792), and on a break to 24,480." },
      { typ: "wzrostowy", tekst: "Zamknięcie dnia powyżej 25 475 (górna granica strefy oporu 25 450–25 475) unieważnia scenariusz i otwiera drogę do 25 800.", tekst_en: "A daily close above 25,475 (top of the 25,450–25,475 resistance zone) invalidates the setup and opens the way to 25,800." }
    ],
    tresc: [
      "DAX zakończył piątkową sesję Xetra na 25 182 pkt (−0,8%) po dziennym minimum 25 129. Najmocniej traciły MTU Aero Engines (−4,8% po słabych wynikach Safrana), Deutsche Telekom (−3,2%) i Siemens Energy (−2,9%).",
      "Nastroje popsuły wstępne PMI: we Francji indeks złożony spadł do 48,4 pkt, poniżej progu 50, a w Niemczech do 52,8 pkt wobec oczekiwanych 53,3. Brent podrożał do około 116 USD, a w USA spadki kontynuowały spółki technologiczne.",
      "W przyszłym tygodniu zdecydują Fed (28 paź), EBC (29 paź) i wyniki Microsoftu, Alphabetu i Amazona. Analitycy onvista wskazują opór w strefie 25 450–25 475 i wsparcia 25 000 oraz 24 800–24 850, a wallstreet-online wskazuje 25 800 jako sygnał kupna i 24 792 jako minimum miesiąca."
    ],
    tresc_en: [
      "The DAX ended Friday's Xetra session at 25,182 (−0.8%) after a daily low of 25,129. MTU Aero Engines (−4.8% after weak Safran results), Deutsche Telekom (−3.2%) and Siemens Energy (−2.9%) fell the most.",
      "Flash PMIs soured the mood: France's composite fell to 48.4, below the 50 threshold, and Germany's to 52.8 versus 53.3 expected. Brent rose to about $116, and US tech stocks kept falling.",
      "Next week the Fed (28 Oct), the ECB (29 Oct) and results from Microsoft, Alphabet and Amazon will set the tone. onvista analysts cite resistance in the 25,450–25,475 zone and support at 25,000 and 24,800–24,850, while wallstreet-online sees 25,800 as a buy signal and 24,792 as the monthly low."
    ],
    zrodla: [
      { nazwa: "ad-hoc-news / Dow Jones: DAX schließt nach Frankreichs PMI 190 Punkte tiefer (23 paź 2026)", url: "https://www.ad-hoc-news.de/boerse/news/marktberichte/dax-schliesst-nach-frankreichs-pmi-190-punkte-tiefer/70400630" },
      { nazwa: "onvista: Dax verteidigt Unterstützung (21 paź 2026)", url: "https://www.onvista.de/news/2026/10-21-dax-verteidigt-unterstuetzung-dieser-widerstand-ist-nun-entscheidend-41123281-19-26566647" },
      { nazwa: "wallstreet-online: DAX: Mal hoch, mal wieder runter (20 paź 2026)", url: "https://www.wallstreet-online.de/nachricht/21549809-dax-hoch-runter" }
    ]
  },
  {
    id: "2026-10-23-zloto", instrument: "xauusd", data: "2026-10-23", interwal: "D1",
    kierunek: "spadkowy", ai: true, szkic: true,
    wynik: { status: "trafiona", data: "2026-10-30", komentarz: "30 paź złoto spadło poniżej 3 900 USD (około 3 874–3 880), poniżej celu S1 3 950, a wcześniej żadna świeca dzienna nie zamknęła się nad R1 4 067 (najwyżej 4 066,77 28 paź). Źródła ceny: Kitco, Trading Economics, świece dzienne CNBC.", komentarz_en: "On 30 Oct gold fell below $3,900 (about $3,874–3,880), below the S1 target of $3,950, and no daily candle had closed above R1 $4,067 before that (highest close $4,066.77 on 28 Oct). Price sources: Kitco, Trading Economics, CNBC daily candles." },
    tytul: "Złoto poniżej 4000 USD po raz pierwszy od lipca, celem strefa 3940–3960", tytul_en: "Gold below $4,000 for the first time since July, eyeing the $3,940–3,960 zone",
    lead: "Złoto wybiło się dołem z trzytygodniowej konsolidacji i w nocy spadło do 3986,74 USD. Ropa przy 100 USD podbija oczekiwania inflacyjne i szanse na podwyżkę stóp Fed, więc bazą jest dalszy spadek.",
    lead_en: "Gold broke below its three-week consolidation and fell to $3,986.74 overnight. Oil near $100 lifts inflation expectations and Fed hike odds, so a further drop is the base case.",
    poziomy: { cena: 4024, opory: [4067, 4228], wsparcia: [3950, 3873] },
    scenariusze: [
      { typ: "spadkowy", tekst: "Bazowo spadek do czerwcowego minimum w strefie 3940–3960 (cel Societe Generale), a przy jej przełamaniu do przełamanej linii trendu przy 3873.", tekst_en: "Base case: a drop to the June low in the $3,940–3,960 zone (Societe Generale's target), and on a break to the broken trend line near $3,873." },
      { typ: "wzrostowy", tekst: "Zamknięcie dnia powyżej 4067 (dolna granica przełamanej konsolidacji) unieważnia scenariusz i otwiera drogę do 4228.", tekst_en: "A daily close above $4,067 (the lower bound of the broken consolidation) invalidates the setup and opens the way to $4,228." }
    ],
    tresc: [
      "Złoto zamknęło czwartek na 4024 USD (−2,8%), a w piątek w Azji spadło do 3986,74 USD, najniżej od trzech miesięcy. Cena wybiła się dołem z konsolidacji 4067–4228, w której poruszała się przez trzy tygodnie.",
      "Głównym czynnikiem jest ropa: WTI kosztuje około 100 USD, a Trump sięgnął po ustawę Defense Production Act w sprawie paliw. Droższa energia podbija oczekiwania inflacyjne, a rynek wycenia około 80% szans na podwyżkę stóp Fed w grudniu, co zwiększa koszt trzymania złota.",
      "Według FXStreet cena jest pod 20-tygodniową średnią (4282,89), a RSI 38,75 wskazuje słabnący, ale niewyczerpany impet spadkowy. Societe Generale widzi spadek do czerwcowego minimum 3940–3960, a dalej do około 3830. Ważne będzie posiedzenie Fed w przyszłym tygodniu."
    ],
    tresc_en: [
      "Gold closed Thursday at $4,024 (−2.8%), and in Asia on Friday fell to $3,986.74, a three-month low. Price broke below the $4,067–4,228 consolidation it had held for three weeks.",
      "Oil is the main driver: WTI trades near $100, and Trump invoked the Defense Production Act over fuel. Pricier energy lifts inflation expectations, and markets price about an 80% chance of a December Fed hike, raising the cost of holding gold.",
      "According to FXStreet, price is below the 20-week average ($4,282.89), and an RSI of 38.75 points to weakening but not exhausted downside momentum. Societe Generale sees a drop to the June low of $3,940–3,960, then to about $3,830. Next week's Fed meeting will matter."
    ],
    zrodla: [
      { nazwa: "FXStreet: Gold hits fresh three-month low below $4,000 (23 paź 2026)", url: "https://www.fxstreet.com/analysis/gold-price-forecast-xau-usd-hits-fresh-three-month-low-below-4-000-amid-surging-energy-prices-202610230330" },
      { nazwa: "FXStreet: Gold extends decline as higher oil prices fuel inflation concerns (23 paź 2026)", url: "https://www.fxstreet.com/analysis/gold-extends-decline-as-higher-oil-prices-fuel-inflation-concerns-202610230507" },
      { nazwa: "Trading Economics: złoto (23 paź 2026, rano)", url: "https://tradingeconomics.com/commodity/gold" }
    ]
  },
  {
    id: "2026-10-23-srebro", instrument: "xagusd", data: "2026-10-23", interwal: "D1",
    kierunek: "spadkowy", ai: true, szkic: true,
    wynik: { status: "trafiona", data: "2026-10-30", komentarz: "30 paź srebro spadło poniżej 50 USD (około 48,95–49,12), osiągając cel S1 50, zanim jakakolwiek świeca dzienna zamknęła się nad R1 55,50. Źródła ceny: Kitco, Trading Economics.", komentarz_en: "On 30 Oct silver fell below $50 (about $48.95–49.12), reaching the S1 target of $50 before any daily candle closed above R1 $55.50. Price sources: Kitco, Trading Economics." },
    tytul: "Srebro na najniższym poziomie od listopada 2025, celem 50 USD", tytul_en: "Silver at its lowest since November 2025, eyeing $50",
    lead: "Srebro straciło w czwartek 5,8% i w nocy zeszło poniżej 54 USD. Dopóki cena jest pod 55,50 USD, przewagę mają sprzedający.",
    lead_en: "Silver lost 5.8% on Thursday and slipped below $54 overnight. While price stays below $55.50, sellers have the edge.",
    poziomy: { cena: 54.42, opory: [55.50, 58.00], wsparcia: [50.00] },
    scenariusze: [
      { typ: "spadkowy", tekst: "Bazowo spadek do psychologicznego poziomu 50 USD, który wskazują analitycy FXStreet.", tekst_en: "Base case: a drop to the psychological $50 level cited by FXStreet analysts." },
      { typ: "wzrostowy", tekst: "Zamknięcie dnia powyżej 55,50 (najbliższy opór poziomy) unieważnia scenariusz; wyżej leży 58,00 (38,2% zniesienia spadku z maja–lipca).", tekst_en: "A daily close above $55.50 (nearest horizontal resistance) invalidates the setup; above lies $58.00 (38.2% retracement of the May–July decline)." }
    ],
    tresc: [
      "Srebro zamknęło czwartek na 54,59 USD (−5,8%) po dziennym minimum 54,46, a w piątek w Azji spadło poniżej 54 USD, najniżej od listopada 2025 roku. Zmierza do drugiego z rzędu tygodnia spadków.",
      "Presję tworzą te same czynniki co w złocie: ropa przy 100 USD, rosnące oczekiwania na podwyżkę stóp Fed i mocny dolar. W tym tygodniu cena trzykrotnie nie utrzymała się nad 58 USD.",
      "FXStreet wskazuje opór 55,50, a dalej 58,00, 60,00 i około 63,00 (23,6% zniesienia). MACD jest pod zerem, a RSI około 31,5 jest blisko wyprzedania, co może spowalniać spadek, ale nie zapowiada jeszcze odwrócenia."
    ],
    tresc_en: [
      "Silver closed Thursday at $54.59 (−5.8%) after a daily low of $54.46, and in Asia on Friday fell below $54, its lowest since November 2025. It is heading for a second straight weekly loss.",
      "The same drivers as in gold weigh: oil near $100, rising Fed hike expectations and a strong dollar. This week price failed three times to hold above $58.",
      "FXStreet cites resistance at $55.50, then $58.00, $60.00 and about $63.00 (23.6% retracement). MACD is below zero and an RSI near 31.5 is close to oversold, which may slow the decline but does not yet signal a reversal."
    ],
    zrodla: [
      { nazwa: "FXStreet: Silver slides further below $54.00, fresh YTD low (23 paź 2026)", url: "https://www.fxstreet.com/news/silver-price-forecast-xag-usd-slides-further-below-5400-fresh-ytd-low-and-counting-202610230201" },
      { nazwa: "FXStreet: Silver breaks $55 as bears target $50 (22 paź 2026)", url: "https://www.fxstreet.com/news/silver-price-forecast-xag-usd-breaks-55-as-bears-target-50-202610221848" },
      { nazwa: "Trading Economics: srebro (23 paź 2026, rano)", url: "https://tradingeconomics.com/commodity/silver" }
    ]
  },
  {
    id: "2026-10-23-ropa", instrument: "wti", data: "2026-10-23", interwal: "D1",
    kierunek: "wzrostowy", ai: true, szkic: true,
    tytul: "Ropa WTI powyżej 100 USD, kupujący celują w 105", tytul_en: "WTI crude above $100, buyers target $105",
    lead: "WTI wróciła ponad 100 USD po atakach w Arabii Saudyjskiej i decyzji Trumpa o użyciu Defense Production Act. Dopóki cena trzyma się nad 95 USD, bazą jest dalszy wzrost.",
    lead_en: "WTI is back above $100 after attacks in Saudi Arabia and Trump's move to invoke the Defense Production Act. While price holds above $95, further gains are the base case.",
    poziomy: { cena: 100.40, opory: [105, 110], wsparcia: [95, 91] },
    wynik: { status: "nietrafiona", data: "2026-11-04", komentarz: "4 lis ropa WTI zamknęła dzień na 88,12 USD, poniżej S1 95, zanim cena dotknęła celu R1 105 (najwyżej 104,99 30 paź). Źródło ceny: świece dzienne CNBC.", komentarz_en: "On 4 Nov WTI closed at $88.12, below S1 $95, before reaching the R1 target of $105 (high $104.99 on 30 Oct). Price source: CNBC daily candles." },
    scenariusze: [
      { typ: "wzrostowy", tekst: "Bazowo wzrost do 105 USD, a przy trwałym wybiciu do 110 USD. Szczyt z początku wojny na Bliskim Wschodzie leży przy 113 USD.", tekst_en: "Base case: a rise to $105, and on a sustained break to $110. The peak from the start of the Middle East war is near $113." },
      { typ: "spadkowy", tekst: "Zamknięcie dnia poniżej 95 USD (pierwsze wsparcie) unieważnia scenariusz i otwiera drogę do 50-dniowej średniej przy 91 USD.", tekst_en: "A daily close below $95 (first support) invalidates the setup and opens the way to the 50-day average near $91." }
    ],
    tresc: [
      "Grudniowy kontrakt na WTI zamknął czwartek na 99,47 USD po dziennym maksimum 100,57, a rano kosztuje około 100,40 USD (+0,9%). Brent jest przy 114 USD.",
      "Ceny wspierają ataki na infrastrukturę w Arabii Saudyjskiej, doniesienia o planach kolejnych uderzeń na Iran i decyzja Trumpa o użyciu Defense Production Act w sprawie paliw, która pokazuje, że Waszyngton liczy się z napiętą podażą.",
      "Według FXStreet 100 USD to opór psychologiczny, a kolejne bariery to 105 i 110 USD. Wsparcia leżą przy 95 USD i przy 50-dniowej średniej około 91 USD. Wykres pokazuje grudniowy kontrakt."
    ],
    tresc_en: [
      "The December WTI contract closed Thursday at $99.47 after a daily high of $100.57, and this morning trades near $100.40 (+0.9%). Brent is near $114.",
      "Prices are supported by attacks on Saudi infrastructure, reports of plans for further strikes on Iran and Trump's decision to invoke the Defense Production Act over fuel, which shows Washington expects tight supply.",
      "According to FXStreet, $100 is psychological resistance, with further barriers at $105 and $110. Support lies at $95 and at the 50-day average near $91. The chart shows the December contract."
    ],
    zrodla: [
      { nazwa: "FXStreet: WTI buyers eye breakout above $100 (22 paź 2026)", url: "https://www.fxstreet.com/news/wti-oil-price-forecast-buyers-eye-breakout-above-100-as-upside-pressure-builds-202610221228" },
      { nazwa: "FXEmpire: Saudi attacks lift Brent and WTI on supply fears (22 paź 2026)", url: "https://www.fxempire.com/forecasts/article/oil-price-forecast-saudi-attacks-lift-brent-and-wti-on-supply-fears-1639721" },
      { nazwa: "Trading Economics: ropa WTI (23 paź 2026, rano)", url: "https://tradingeconomics.com/commodity/crude-oil" }
    ]
  },
  {
    id: "2026-10-23-usdjpy", instrument: "usdjpy", data: "2026-10-23", interwal: "D1",
    kierunek: "spadkowy", ai: true, szkic: true,
    wynik: { status: "nietrafiona", data: "2026-10-27", komentarz: "27 paź USD/JPY zamknął dzień na 157,94, powyżej poziomu unieważnienia R1 157,60, zanim kurs dotknął wsparcia S1 155,00 (najniżej od publikacji: 156,06 23 paź). Źródło ceny: świece dzienne CNBC.", komentarz_en: "On 27 Oct USD/JPY closed the day at 157.94, above the R1 invalidation level of 157.60, before the rate touched S1 support at 155.00 (lowest since publication: 156.06 on 23 Oct). Price source: CNBC daily candles." },
    tytul: "USD/JPY pod presją ryzyka interwencji, celem 155,00", tytul_en: "USD/JPY under intervention-risk pressure, eyeing 155.00",
    lead: "Para wybiła się w czwartek dołem z zakresu 157,5–159 i spadła do 156,67. Wyższa inflacja bazowa w Japonii i ryzyko interwencji przemawiają za dalszym osłabieniem dolara wobec jena.",
    lead_en: "The pair broke below its 157.5–159 range on Thursday and fell to 156.67. Higher core inflation in Japan and intervention risk favour further dollar losses against the yen.",
    poziomy: { cena: 156.93, opory: [157.60, 159.00], wsparcia: [155.00, 153.90] },
    scenariusze: [
      { typ: "spadkowy", tekst: "Bazowo spadek przez 156,40 do 155,00, a dalej do 153,90 (poziomy Orbex).", tekst_en: "Base case: a drop through 156.40 to 155.00, then to 153.90 (Orbex levels)." },
      { typ: "wzrostowy", tekst: "Zamknięcie dnia powyżej 157,60 unieważnia scenariusz i otwiera drogę do 159,00.", tekst_en: "A daily close above 157.60 invalidates the setup and opens the way to 159.00." }
    ],
    tresc: [
      "USD/JPY zamknął czwartek na 156,76 (−0,9%), poniżej dolnej granicy zakresu, w którym poruszał się od tygodnia. W nocy para zeszła do 156,25, a rano odbiła do około 156,90.",
      "Inflacja bazowa w Japonii wyniosła 2,1%, a wskaźnik bez żywności i energii 2,4% wobec oczekiwanych 2,3%, co wspiera zwolenników podwyżki stóp BoJ. Rynek liczy się też z interwencją walutową. Wspiera dolara jedynie wysoka rentowność obligacji USA.",
      "Orbex wskazuje wsparcia 156,40, 155,00 i 153,90 oraz opory 157,60, 159,00 i 160,00, oceniając, że w parze dominuje presja spadkowa."
    ],
    tresc_en: [
      "USD/JPY closed Thursday at 156.76 (−0.9%), below the bottom of the range it held for a week. Overnight the pair fell to 156.25, and this morning it rebounded to about 156.90.",
      "Japan's core inflation came in at 2.1%, and the measure excluding food and energy at 2.4% versus 2.3% expected, which supports the case for a BoJ hike. Markets also price in the risk of currency intervention. Only high US yields support the dollar.",
      "Orbex cites support at 156.40, 155.00 and 153.90 and resistance at 157.60, 159.00 and 160.00, and sees downward pressure dominating the pair."
    ],
    zrodla: [
      { nazwa: "Orbex: USD/JPY technical analysis (22 paź 2026)", url: "https://www.orbex.com/blog/en/2026/10/usd-jpy-22-10-2026" },
      { nazwa: "RoboForex: USDJPY under pressure amid hawkish signals from the BoJ (21 paź 2026)", url: "https://roboforex.com/ph/beginners/analytics/forex-forecast/currencies/usd-jpy-forecast-2026-10-21/" },
      { nazwa: "Trading Economics: USD/JPY (23 paź 2026, rano)", url: "https://tradingeconomics.com/japan/currency" }
    ]
  },
  {
    id: "2026-10-23-nasdaq", instrument: "nasdaq", data: "2026-10-23", interwal: "D1",
    kierunek: "spadkowy", ai: true, szkic: true,
    wynik: { status: "nietrafiona", data: "2026-10-26", komentarz: "26 paź Nasdaq 100 zamknął sesję na 29 273 pkt (+1,1%), powyżej poziomu unieważnienia R1 29 240, zanim cena dotknęła wsparcia S1 28 745 (najniżej od publikacji: 28 826 23 paź). Źródło ceny: świece dzienne CNBC.", komentarz_en: "On 26 Oct the Nasdaq 100 closed at 29,273 (+1.1%), above the R1 invalidation level of 29,240, before price touched S1 support at 28,745 (lowest since publication: 28,826 on 23 Oct). Price source: CNBC daily candles." },
    tytul: "Nasdaq 100 pod 29 000 po wyprzedaży półprzewodników, celem 28 745", tytul_en: "Nasdaq 100 below 29,000 after the chip selloff, eyeing 28,745",
    lead: "Indeks stracił w czwartek 2,9%, a indeks półprzewodników 6,7%. Dopóki Nasdaq 100 jest pod 29 240, bazą jest test wrześniowego minimum 28 745.",
    lead_en: "The index lost 2.9% on Thursday and the semiconductor index 6.7%. While the Nasdaq 100 is below 29,240, a test of September's 28,745 low is the base case.",
    poziomy: { cena: 28999, opory: [29240, 30000], wsparcia: [28745, 28000] },
    scenariusze: [
      { typ: "spadkowy", tekst: "Bazowo spadek do 28 745 (minimum z września), a przy jego przełamaniu do 28 000.", tekst_en: "Base case: a drop to 28,745 (September low), and on a break to 28,000." },
      { typ: "wzrostowy", tekst: "Zamknięcie dnia powyżej 29 240 (dawne wsparcie, podstawa wrześniowego wybicia) unieważnia scenariusz i otwiera drogę do 30 000.", tekst_en: "A daily close above 29,240 (former support, the base of September's breakout) invalidates the setup and opens the way to 30,000." }
    ],
    tresc: [
      "Nasdaq 100 zamknął czwartek na 28 959 pkt (−2,9%) po dziennym minimum 28 855. Indeks półprzewodników spadł o 6,7% po cięciu inwestycji przez Teslę i obawach o finansowanie spółek AI. Rano kontrakty rosną o 0,1%.",
      "W Azji przecena trwała: KOSDAQ stracił 3,5%, Kospi 2,2%, a Nikkei 1,4%. Ciążą też ropa przy 100 USD i rosnące szanse na podwyżkę stóp Fed w grudniu.",
      "StoneX wskazywał wsparcia 29 240, 29 000 i 28 745 oraz opory 30 000 i 30 370. Dwa pierwsze wsparcia zostały przełamane, więc 29 240 staje się oporem, a kolejnym celem jest wrześniowe minimum. Poniżej OneUp Trader wskazuje 28 000."
    ],
    tresc_en: [
      "The Nasdaq 100 closed Thursday at 28,959 (−2.9%) after a daily low of 28,855. The semiconductor index fell 6.7% after Tesla's capex cut and worries over AI company funding. Futures are up 0.1% this morning.",
      "The selloff continued in Asia: the KOSDAQ lost 3.5%, the Kospi 2.2% and the Nikkei 1.4%. Oil near $100 and rising odds of a December Fed hike also weigh.",
      "StoneX cited support at 29,240, 29,000 and 28,745 and resistance at 30,000 and 30,370. The first two supports have broken, so 29,240 turns into resistance and September's low is the next target. Below that, OneUp Trader cites 28,000."
    ],
    zrodla: [
      { nazwa: "StoneX: Nasdaq 100 forecast (21 paź 2026)", url: "https://www.stonex.com/en-gb/news-and-analysis/nasdaq-100-forecast-stocks-rebound-ahead-of-more-earnings-2026-10-21/" },
      { nazwa: "OneUp Trader: NASDAQ Futures technical analysis (21 paź 2026)", url: "https://blog.oneuptrader.com/analysis/technical-analysis/nasdaq-nq-technical-analysis-bulls-under-pressure-as-trendline-breaks/" },
      { nazwa: "Yournews: Wall Street slides as Nasdaq drops more than 2% (22 paź 2026)", url: "https://yournews.com/2026/10/22/7234999/wall-street-slides-as-nasdaq-drops-more-than-2-amid/" },
      { nazwa: "Trading Economics: US100 (23 paź 2026, rano)", url: "https://tradingeconomics.com/united-states/stock-market" }
    ]
  },
  {
    id: "2026-10-22-nasdaq", instrument: "nasdaq", data: "2026-10-22", interwal: "D1",
    kierunek: "spadkowy", ai: true, szkic: true,
    wynik: { status: "trafiona", data: "2026-10-22", komentarz: "22 paź Nasdaq 100 spadł do 28 855 pkt, poniżej wsparcia S1 29 000, i zamknął sesję na 28 959 (−2,9%), daleko od poziomu unieważnienia R1 30 000. Analiza ukazała się przed sesją w USA, więc liczy się świeca z dnia publikacji. Źródło ceny: świece dzienne CNBC.", komentarz_en: "On 22 Oct the Nasdaq 100 fell to 28,855, below S1 support at 29,000, and closed at 28,959 (−2.9%), far from the R1 invalidation level of 30,000. The analysis was published before the US session, so the publication-day candle counts. Price source: CNBC daily candles." },
    tytul: "Nasdaq 100 traci w nocy po wynikach Tesli, test strefy 29 000", tytul_en: "Nasdaq 100 slips overnight after Tesla results, 29,000 zone in play",
    lead: "Kontrakty na Nasdaq 100 tracą rano około 1,3% po cięciu inwestycji przez Teslę i napięciach na Bliskim Wschodzie. Indeks pozostaje pod przełamaną linią trendu, a bazą jest powrót do strefy 29 000.",
    lead_en: "Nasdaq 100 futures are down about 1.3% this morning after Tesla's capex cut and Middle East tensions. The index stays below its broken trend line, and a return to the 29,000 zone is the base case.",
    poziomy: { cena: 29359, opory: [30000, 30370], wsparcia: [29000, 28745] },
    scenariusze: [
      { typ: "spadkowy", tekst: "Bazowo spadek do strefy 29 000–29 240 (październikowe minima i podstawa wybicia z września), a przy jej przełamaniu do 28 745 (minimum z września).", tekst_en: "Base case: a drop to the 29,000–29,240 zone (October lows and the base of September's breakout), and on a break to 28,745 (September low)." },
      { typ: "wzrostowy", tekst: "Zamknięcie dnia powyżej 30 000 (przełamana linia trendu i opór psychologiczny) unieważnia scenariusz i otwiera drogę do 30 370.", tekst_en: "A daily close above 30,000 (broken trend line and psychological resistance) invalidates the setup and opens the way to 30,370." }
    ],
    tresc: [
      "Nasdaq 100 zamknął środę na 29 822 pkt (+1,1%), czwartą sesję z rzędu wyżej. W nocy kontrakty terminowe spadły o około 1,3%: Tesla obniżyła prognozę nakładów inwestycyjnych (akcje −3,3% po sesji), a Meta podniosła swoją (+2,2%), co podsyca wątpliwości wokół handlu spółkami AI.",
      "Ciąży też Bliski Wschód: Brent podrożał do około 111 USD po atakach w Arabii Saudyjskiej, a według New York Timesa USA i Izrael mają plany kolejnych uderzeń na Iran. Giełdy w Azji spadały, Kospi o 3,3%.",
      "Technicznie indeks wybił się w piątek dołem z linii trendu wzrostowego. StoneX wskazuje opór około 30 000 (tam przebiega przełamana linia) i 30 370, a wsparcia 29 240, około 29 000 i 28 745. Dopóki indeks jest pod 30 000, bazą jest konsolidacja z testem okolic 29 000."
    ],
    tresc_en: [
      "The Nasdaq 100 closed Wednesday at 29,822 (+1.1%), its fourth straight gain. Overnight futures fell about 1.3%: Tesla cut its capex forecast (shares −3.3% after hours) while Meta raised its own (+2.2%), feeding doubts about the AI trade.",
      "The Middle East also weighs: Brent rose to about $111 after attacks in Saudi Arabia, and the New York Times reports the US and Israel have plans for further strikes on Iran. Asian markets fell, the Kospi by 3.3%.",
      "Technically the index broke below its uptrend line on Friday. StoneX cites resistance around 30,000 (where the broken line runs) and 30,370, with support at 29,240, around 29,000 and 28,745. While the index is below 30,000, consolidation with a test of the 29,000 area is the base case."
    ],
    zrodla: [
      { nazwa: "StoneX: Nasdaq 100 forecast (21 paź 2026)", url: "https://www.stonex.com/en-gb/news-and-analysis/nasdaq-100-forecast-stocks-rebound-ahead-of-more-earnings-2026-10-21/" },
      { nazwa: "Bloomberg via swissinfo: US Stock Futures Drop After Earnings, Oil Gains (22 paź 2026)", url: "https://www.swissinfo.ch/eng/us-stock-futures-drop-after-earnings,-oil-gains:-markets-wrap/92254614" },
      { nazwa: "OneUp Trader: NASDAQ Futures technical analysis (21 paź 2026)", url: "https://blog.oneuptrader.com/analysis/technical-analysis/nasdaq-nq-technical-analysis-bulls-under-pressure-as-trendline-breaks/" },
      { nazwa: "Trading Economics: US100 (22 paź 2026, rano)", url: "https://tradingeconomics.com/commodity/gold" }
    ]
  },
  {
    id: "2026-10-21-dax", instrument: "dax", data: "2026-10-21", interwal: "D1",
    kierunek: "wzrostowy", ai: true, szkic: true,
    wynik: { status: "nietrafiona", data: "2026-10-23", komentarz: "23 paź DAX zamknął sesję Xetra na 25 182 pkt (−0,8%), poniżej wsparcia S1 25 325, zanim cena dotknęła oporu R1 25 800 (najwyżej od publikacji: 25 706 21 paź). Źródło ceny: ad-hoc-news.de (Dow Jones).", komentarz_en: "On 23 Oct the DAX closed the Xetra session at 25,182 (−0.8%), below S1 support at 25,325, before price touched R1 resistance at 25,800 (highest since publication: 25,706 on 21 Oct). Price source: ad-hoc-news.de (Dow Jones)." },
    tytul: "DAX wybił się z oporu 25 450–25 500, celem 25 800–26 000", tytul_en: "DAX breaks out of 25,450–25,500 resistance, eyeing 25,800–26,000",
    lead: "DAX zamknął się na najwyższym poziomie od miesiąca po mocnym starcie sezonu wyników. Dopóki indeks trzyma się powyżej 10-dniowej średniej (25 325), przewagę mają kupujący.",
    lead_en: "The DAX closed at a one-month high after a strong start to earnings season. As long as it holds above the 10-day average (25,325), buyers have the edge.",
    poziomy: { cena: 25647, opory: [25800, 26000], wsparcia: [25325, 24825] },
    scenariusze: [
      { typ: "wzrostowy", tekst: "Bazowo kontynuacja wzrostu w stronę 25 800, a dalej 26 000. Strefa 25 450–25 500, która od początku października była oporem, powinna teraz działać jako wsparcie.", tekst_en: "Base case: further gains toward 25,800 and then 26,000. The 25,450–25,500 zone, resistance since early October, should now act as support." },
      { typ: "spadkowy", tekst: "Zamknięcie dnia poniżej 25 325 (10-dniowa EMA) unieważnia scenariusz i kieruje indeks na podwójne dno 24 825–24 789.", tekst_en: "A daily close below 25,325 (10-day EMA) invalidates the setup and targets the double bottom at 24,825–24,789." }
    ],
    tresc: [
      "DAX zakończył środową sesję Xetra na 25 647,11 pkt (+1,35%), najwyżej od około miesiąca. Rano spadł do 25 250, a w ciągu dnia doszedł do 25 706. Najmocniej rosły SAP (+3,5% przed wynikami po sesji), Airbus, Bayer i Siemens; Adidas podniósł prognozę zysku na 2026 rok.",
      "Technicznie indeks pokonał strefę 25 450–25 500, na której zatrzymywał się od początku października. ING wskazuje kolejne opory 25 650, 25 800 i okolice 26 000, a wsparcie w 10-dniowej średniej wykładniczej (25 325) i w podwójnym dnie 24 825/24 789.",
      "Ryzykiem są wyniki SAP po sesji (22:05), wstępne PMI w czwartek 23 paź i decyzja EBC w przyszłym tygodniu (28–29 paź)."
    ],
    tresc_en: [
      "The DAX ended Wednesday's Xetra session at 25,647.11 (+1.35%), its highest in about a month. It dipped to 25,250 in the morning and reached 25,706 intraday. SAP (+3.5% ahead of results after the close), Airbus, Bayer and Siemens led gains; Adidas raised its 2026 profit guidance.",
      "Technically the index cleared the 25,450–25,500 zone that had capped it since early October. ING names further resistance at 25,650, 25,800 and around 26,000, with support at the 10-day exponential average (25,325) and the double bottom at 24,825/24,789.",
      "Risks are SAP's results after the close (22:05 Warsaw time), flash PMIs on Thursday 23 Oct and next week's ECB decision (28–29 Oct)."
    ],
    zrodla: [
      { nazwa: "MS Aktuell: DAX auf Vierwochenhoch (21 paź 2026)", url: "https://ms-aktuell.de/welt/dax-vierwochenhoch-21-10-2026/" },
      { nazwa: "wallstreet-online / ING Markets: DAX – Tiefe Korrektur vorbei? (21 paź 2026)", url: "https://www.wallstreet-online.de/nachricht/21558344-dax-tiefe-korrektur-vorbei" }
    ]
  },
  {
    id: "2026-10-18-zloto", instrument: "xauusd", data: "2026-10-18", interwal: "D1",
    kierunek: "neutralny", ai: true, szkic: true,
    wynik: { status: "nietrafiona", data: "2026-10-22", komentarz: "22 paź złoto zamknęło dzień na 4024,1 USD (−2,8%), poniżej dolnej granicy zakresu S1 4096. Świeca dzienna zamknęła się poza zakresem S1–R1. Źródło ceny: świece dzienne CNBC.", komentarz_en: "On 22 Oct gold closed the day at $4,024.1 (−2.8%), below the S1 lower bound of $4,096. The daily candle closed outside the S1–R1 range. Price source: CNBC daily candles." },
    tytul: "Złoto w zakresie 4096–4240, przewaga strony podażowej", tytul_en: "Gold ranges between 4,096 and 4,240, sellers hold a slight edge",
    lead: "Wysoka inflacja w USA i rentowności 10-latek powyżej 5% hamują złoto. Dopóki cena nie wyjdzie z zakresu, bazą jest konsolidacja.",
    lead_en: "Hot US inflation and 10-year yields above 5% are capping gold. Until price breaks out of the range, consolidation is the base case.",
    poziomy: { cena: 4166, opory: [4240, 4331], wsparcia: [4096, 3970] },
    scenariusze: [
      { typ: "neutralny", tekst: "Bazowo handel między 4096 a 4240 do posiedzenia Fed 27–28 paź.", tekst_en: "Base case: trading between 4,096 and 4,240 into the 27–28 Oct Fed meeting." },
      { typ: "spadkowy", tekst: "Zamknięcie dnia poniżej 4096 otwiera drogę do 4000–3970.", tekst_en: "A daily close below 4,096 opens the way to 4,000–3,970." },
      { typ: "wzrostowy", tekst: "Zamknięcie powyżej 4240 (100-dniowa średnia) kieruje cenę na 4307–4331.", tekst_en: "A close above 4,240 (100-day average) targets 4,307–4,331." }
    ],
    tresc: [
      "Złoto zakończyło tydzień w okolicach 4166 USD, tracąc około 0,7%. Wrześniowa inflacja CPI w USA wyniosła 3,7% r/r przy oczekiwanych 3,6%, a dane PPI także zaskoczyły w górę. Według Kitco rynek wycenia około 90% szans na podwyżkę stóp Fed w grudniu.",
      "Technicznie cena porusza się między strefą 4096–4104, której rynek dotąd nie przebił na zamknięciu dnia, a oporem 4200–4240, gdzie przebiegają 20- i 100-dniowa średnia. Minimum z 14 paź to 4073.",
      "Analitycy są podzieleni: TD Securities widzi konsolidację z przechyłem w dół, RoboForex cel 3970, a Forex.com pozostaje ostrożnie pozytywny, dopóki cena trzyma się powyżej 4096."
    ],
    tresc_en: [
      "Gold ended the week near $4,166, down about 0.7%. US September CPI came in at 3.7% y/y versus 3.6% expected, and PPI also surprised to the upside. According to Kitco, markets price roughly a 90% chance of a Fed hike in December.",
      "Technically, price is stuck between the 4,096–4,104 zone, which has not been broken on a daily close, and resistance at 4,200–4,240 where the 20- and 100-day averages sit. The 14 Oct low is 4,073.",
      "Analysts are split: TD Securities sees a range tilting lower, RoboForex targets 3,970, and Forex.com stays cautiously constructive while price holds above 4,096."
    ],
    zrodla: [
      { nazwa: "Kitco: Gold set for weekly drop (16 paź 2026)", url: "https://www.kitco.com/news/off-the-wire/2026-10-16/gold-set-weekly-drop-traders-assess-fed-signals" },
      { nazwa: "FXStreet: Gold stumbles as US yields eclipse fading October Fed hike bets", url: "https://www.fxstreet.com/news/gold-stumbles-as-us-yields-eclipse-fading-october-fed-hike-bets-202610161921" },
      { nazwa: "Forex.com: Gold price short-term outlook (15 paź 2026)", url: "https://www.forex.com/en-us/news-and-analysis/gold-price-short-term-outlook-xau-usd-holds-critical-support-as-breakout-nears-10-15-2026/" },
      { nazwa: "RoboForex: XAU/USD forecast (16 paź 2026)", url: "https://roboforex.com/beginners/analytics/forex-forecast/gold/xau-usd-gold-forecast-2026-10-16/" }
    ]
  },
  {
    id: "2026-10-18-srebro", instrument: "xagusd", data: "2026-10-18", interwal: "D1",
    kierunek: "spadkowy", ai: true, szkic: true,
    wynik: { status: "trafiona", data: "2026-10-22", komentarz: "22 paź srebro spadło do 54,46 USD, poniżej wsparcia S1 55,40, zanim jakakolwiek świeca dzienna zamknęła się powyżej R1 59,37 (najwyższe zamknięcie od publikacji: 57,97 20 paź). Źródło ceny: świece dzienne CNBC.", komentarz_en: "On 22 Oct silver fell to $54.46, below S1 support at $55.40, before any daily candle closed above R1 at $59.37 (highest close since publication: $57.97 on 20 Oct). Price source: CNBC daily candles." },
    tytul: "Srebro pod presją, celem minimum tygodnia 55,40", tytul_en: "Silver under pressure, targeting the weekly low at 55.40",
    lead: "Srebro straciło około 9% w miesiąc i trzyma się poniżej oporu 59,37. Rosnące rentowności i ryzyko podwyżki stóp Fed sprzyjają spadkom.",
    lead_en: "Silver has lost about 9% in a month and stays below resistance at 59.37. Rising yields and Fed hike risk favour the downside.",
    poziomy: { cena: 57.05, opory: [59.37, 63.06], wsparcia: [55.40, 54.39] },
    scenariusze: [
      { typ: "spadkowy", tekst: "Spadek do 55,40, a po jego przebiciu do 54,39 i dalej do 50.", tekst_en: "A drop to 55.40, and below it to 54.39 and then 50." },
      { typ: "wzrostowy", tekst: "Zamknięcie dnia powyżej 59,37 unieważnia scenariusz spadkowy i otwiera drogę do 60–63.", tekst_en: "A daily close above 59.37 invalidates the bearish view and opens the way to 60–63." }
    ],
    tresc: [
      "Srebro kończyło piątek w okolicach 57,05 USD (−0,7% d/d według Kitco). Miesiąc wcześniej kosztowało 63,68, więc spadek sięga około 9%.",
      "Najbliższe wsparcie to minimum tygodnia 55,38–55,40, a niżej roczne minimum 54,77 i 54,39. Opór stanowi szczyt z 14 paź na 59,37, a wyżej 100- i 50-dniowa średnia (63,06 i 63,98).",
      "FXStreet wskazuje, że RSI zbliża się do strefy wyprzedania, więc możliwe jest krótkie odbicie przed kontynuacją spadków."
    ],
    tresc_en: [
      "Silver finished Friday near $57.05 (−0.7% d/d according to Kitco). A month earlier it traded at 63.68, a drop of about 9%.",
      "The nearest support is the weekly low at 55.38–55.40, then the yearly low of 54.77 and 54.39. Resistance is the 14 Oct high at 59.37, with the 100- and 50-day averages higher up (63.06 and 63.98).",
      "FXStreet notes the RSI is nearing oversold territory, so a short bounce is possible before the decline resumes."
    ],
    zrodla: [
      { nazwa: "FXStreet: Silver price forecast, bears target 55 (16 paź 2026)", url: "https://www.fxstreet.com/news/silver-price-forecast-bears-target-55-as-rsi-nears-oversold-202610161923" },
      { nazwa: "Kitco: Gold set for weekly drop (16 paź 2026)", url: "https://www.kitco.com/news/off-the-wire/2026-10-16/gold-set-weekly-drop-traders-assess-fed-signals" },
      { nazwa: "Fortune: Current price of silver (16 paź 2026)", url: "https://fortune.com/article/current-price-of-silver-10-16-2026/" }
    ]
  },
  {
    id: "2026-10-18-ropa", instrument: "wti", data: "2026-10-18", interwal: "D1",
    kierunek: "wzrostowy", ai: true, szkic: true,
    wynik: { status: "trafiona", data: "2026-10-22", komentarz: "22 paź grudniowy kontrakt na WTI doszedł do 100,57 USD, powyżej R1 104,44 przeliczonego na nowy kontrakt (99,32), zanim świeca dzienna zamknęła się poniżej S1 (najniższe zamknięcie: 97,15 21 paź wobec S1 93,11 po przeliczeniu). Źródło ceny: świece dzienne CNBC.", komentarz_en: "On 22 Oct the December WTI contract reached $100.57, above R1 of $104.44 converted to the new contract ($99.32), before a daily candle closed below S1 (lowest close: $97.15 on 21 Oct versus converted S1 of $93.11). Price source: CNBC daily candles." },
    korektaWykresu: { o: -5.12, od: "2026-10-21", opis: "Wykres pokazuje kontrakt grudniowy. Poziomy z analizy i świece kontraktu listopadowego (do 20 paź) przesunięto o −5,12 USD, czyli różnicę między kontraktami z 19 paź (103,66 i 98,54).", opis_en: "The chart shows the December contract. Analysis levels and November-contract candles (up to 20 Oct) are shifted by −$5.12, the spread between the contracts on 19 Oct (103.66 and 98.54)." },
    tytul: "Ropa WTI powyżej 100 USD, trend wzrostowy trzyma", tytul_en: "WTI above $100, the uptrend holds",
    lead: "WTI zyskała ponad 10% w tydzień po atakach w cieśninie Ormuz i dużym spadku zapasów w USA. Dopóki cena jest powyżej 98,23, przewagę mają kupujący.",
    lead_en: "WTI gained over 10% on the week after attacks in the Strait of Hormuz and a large US inventory draw. Buyers stay in control while price holds above 98.23.",
    poziomy: { cena: 101.41, opory: [104.44, 110.08], wsparcia: [98.23, 95.19] },
    scenariusze: [
      { typ: "wzrostowy", tekst: "Utrzymanie się nad 100 USD otwiera drogę do 104,44, a dalej do 110.", tekst_en: "Holding above $100 opens the way to 104.44 and then 110." },
      { typ: "spadkowy", tekst: "Zamknięcie dnia poniżej 98,23 sygnalizuje głębszą korektę w stronę 95,19–94,28.", tekst_en: "A daily close below 98.23 signals a deeper pullback toward 95.19–94.28." }
    ],
    tresc: [
      "Listopadowy kontrakt na WTI zamknął piątek na 101,41 USD (+3,5% d/d, +10,4% w tygodniu). Brent kosztuje 109,86 USD, najwięcej od maja.",
      "Za wzrostami stoją miny i ataki na tankowce w cieśninie Ormuz (ruch spadł do około 68% stanu sprzed wojny), ataki Huti na cele w Arabii Saudyjskiej oraz spadek zapasów ropy w USA o 8,6 mln baryłek przy oczekiwanych 0,3 mln.",
      "Ryzykiem dla wzrostów jest uwolnienie rezerw przez IEA i USA. Poziomy powyżej 100 USD są słabo przetestowane, bo większość analiz powstała, gdy cena była w rejonie 95–98."
    ],
    tresc_en: [
      "The November WTI contract settled Friday at $101.41 (+3.5% d/d, +10.4% on the week). Brent is at $109.86, its highest since May.",
      "The rally is driven by mines and tanker attacks in the Strait of Hormuz (traffic is down to about 68% of pre-war levels), Houthi strikes on Saudi targets, and an 8.6M barrel US crude draw versus 0.3M expected.",
      "The risk to the upside is reserve releases by the IEA and the US. Levels above $100 are thinly tested, since most analyses were written with price at 95–98."
    ],
    zrodla: [
      { nazwa: "EnergyNow: Oil surges as Middle East supply fears push Brent near 110", url: "https://energynow.com/2026/10/oil-surges-as-middle-east-supply-fears-push-brent-near-110-and-wti-above-100-both-post-strong-weekly-gains/" },
      { nazwa: "OilPrice: WTI outpaces Brent as US crude draw ignites fresh buying", url: "https://oilprice.com/Energy/Energy-General/WTI-Outpaces-Brent-as-US-Crude-Draw-Ignites-Fresh-Buying.html" },
      { nazwa: "FXEmpire: Natural gas and oil forecast, can WTI break 98.23", url: "https://www.fxempire.com/forecasts/article/natural-gas-and-oil-forecast-8-6m-barrel-draw-hormuz-risk-can-wti-break-98-23-1638564" }
    ]
  },
  {
    id: "2026-10-18-bitcoin", instrument: "btcusd", data: "2026-10-18", interwal: "D1",
    kierunek: "neutralny", ai: true, szkic: true,
    wynik: { status: "trafiona", data: "2026-10-28", komentarz: "Przez cały 10-dniowy horyzont (19–28 paź) żadna świeca dzienna nie zamknęła się poza zakresem S1–R1 (79 676–84 262). Najniższe zamknięcie: 80 009 (26 paź), najwyższe: 84 025 (21 paź). Źródło ceny: świece dzienne Coinbase.", komentarz_en: "Throughout the 10-day horizon (19–28 Oct) no daily candle closed outside the S1–R1 range (79,676–84,262). Lowest close: 80,009 (26 Oct), highest: 84,025 (21 Oct). Price source: Coinbase daily candles." },
    tytul: "Bitcoin w impasie między 79 700 a 84 300", tytul_en: "Bitcoin stuck between 79,700 and 84,300",
    lead: "Bitcoin trzyma się w rejonie średniego kosztu zakupu przez ETF-y (około 81 500). Odpływy z funduszy i awersja do ryzyka ciążą, ale wsparcia na razie trzymają.",
    lead_en: "Bitcoin is holding around the average ETF cost basis (about 81,500). Fund outflows and risk aversion weigh on it, but supports are holding for now.",
    poziomy: { cena: 81960, opory: [84262, 87374], wsparcia: [79676, 77500] },
    scenariusze: [
      { typ: "neutralny", tekst: "Bazowo konsolidacja między minimum (79 676) a maksimum tygodnia (84 262).", tekst_en: "Base case: consolidation between the weekly low (79,676) and high (84,262)." },
      { typ: "spadkowy", tekst: "Zamknięcie dnia poniżej 79 676 otwiera drogę do 77 500–78 000.", tekst_en: "A daily close below 79,676 opens the way to 77,500–78,000." },
      { typ: "wzrostowy", tekst: "Zamknięcie powyżej 84 262 kieruje cenę na 87 000–87 400.", tekst_en: "A close above 84,262 targets 87,000–87,400." }
    ],
    tresc: [
      "W niedzielę rano bitcoin kosztował około 81 960 USD (Coinbase), o 1,3% mniej niż tydzień wcześniej. Maksimum tygodnia to 84 262 (12 paź), minimum 79 676 (15 paź).",
      "Z ETF-ów na bitcoina odpłynęło w tygodniu około 228 mln USD, a w czwartek zlikwidowano pozycje warte około 1 mld USD. Piątkowa wyprzedaż na Nasdaq i wzrost VIX pokazują, że bitcoin porusza się razem z nastrojami na rynku akcji.",
      "Krótkie średnie wskazują w dół, dłuższe nadal wspierają. Kluczowe będzie posiedzenie Fed 27–28 paź."
    ],
    tresc_en: [
      "On Sunday morning bitcoin traded near $81,960 (Coinbase), 1.3% lower than a week earlier. The weekly high was 84,262 (12 Oct) and the low 79,676 (15 Oct).",
      "Spot bitcoin ETFs saw about $228M of outflows on the week, and roughly $1B of positions were liquidated on Thursday. Friday's Nasdaq selloff and the VIX jump show bitcoin moving with equity sentiment.",
      "Short-term averages point lower while longer ones remain supportive. The 27–28 Oct Fed meeting will be key."
    ],
    zrodla: [
      { nazwa: "Bitcoin News Digest (18 paź 2026)", url: "https://bitcoinnewsdigest.substack.com/p/bitcoin-news-digest-october-18-2026" },
      { nazwa: "CoinDesk: Wall Street freaked out Friday, VIX and bitcoin say it may not last", url: "https://www.coindesk.com/markets/2026/10/18/wall-street-freaked-out-friday-vix-and-bitcoin-say-it-may-not-last" },
      { nazwa: "Bitcoin.com: Bitcoin price at 81,500 leaves bulls and bears at a standoff", url: "https://news.bitcoin.com/market-updates/bitcoin-price-at-81500-leaves-bulls-and-bears-at-a-standoff/" }
    ]
  },
  {
    id: "2026-10-18-eurusd", instrument: "eurusd", data: "2026-10-18", interwal: "D1",
    kierunek: "neutralny", ai: true, szkic: true,
    wynik: { status: "nietrafiona", data: "2026-10-27", komentarz: "27 paź EUR/USD zamknął dzień na 1,1122, poniżej dolnej granicy zakresu S1 1,1160. Świeca dzienna zamknęła się poza zakresem S1–R1. Źródło ceny: świece dzienne CNBC.", komentarz_en: "On 27 Oct EUR/USD closed the day at 1.1122, below the S1 lower bound of 1.1160. The daily candle closed outside the S1–R1 range. Price source: CNBC daily candles." },
    tytul: "EUR/USD odbija od tegorocznego minimum, opór 1,1300", tytul_en: "EUR/USD bounces off the yearly low, resistance at 1.1300",
    lead: "Para przerwała serię pięciu spadkowych tygodni. Krótkoterminowo trwa odbicie, ale dopóki kurs jest poniżej 1,1300, średnioterminowy obraz pozostaje spadkowy.",
    lead_en: "The pair snapped a five-week losing streak. A short-term bounce is under way, but below 1.1300 the medium-term picture stays bearish.",
    poziomy: { cena: 1.1230, opory: [1.1300, 1.1365], wsparcia: [1.1160, 1.1110] },
    scenariusze: [
      { typ: "neutralny", tekst: "Bazowo handel między 1,1160 a 1,1300 przed posiedzeniami Fed i EBC.", tekst_en: "Base case: trading between 1.1160 and 1.1300 ahead of the Fed and ECB meetings." },
      { typ: "wzrostowy", tekst: "Zamknięcie dnia powyżej 1,1300 (20-dniowa średnia) otwiera drogę do 1,1365.", tekst_en: "A daily close above 1.1300 (20-day average) opens the way to 1.1365." },
      { typ: "spadkowy", tekst: "Powrót poniżej 1,1160 kieruje kurs na tegoroczne minimum 1,1113 i 1,1100.", tekst_en: "A drop back below 1.1160 targets the yearly low at 1.1113 and 1.1100." }
    ],
    tresc: [
      "EUR/USD zakończył tydzień w okolicach 1,1230–1,1250 po odbiciu od tegorocznego minimum 1,1113 z 15 paź. To pierwszy wzrostowy tydzień od pięciu.",
      "Po stronie USA inflacja CPI wynosi 3,7% r/r, a według FXStreet rynek wycenia około 80% szans na podwyżkę stóp Fed w grudniu. W strefie euro inflacja HICP to 3,8% r/r, stopa depozytowa EBC 2,50%, a ankieta Reuters także wskazuje podwyżkę w grudniu.",
      "Ryzykiem dla euro są napięcia budżetowe we Włoszech i Francji oraz ropa w okolicach 100 USD."
    ],
    tresc_en: [
      "EUR/USD ended the week near 1.1230–1.1250 after bouncing off the yearly low of 1.1113 on 15 Oct. It was the first up week in five.",
      "In the US, CPI inflation is 3.7% y/y and according to FXStreet markets price about an 80% chance of a Fed hike in December. In the euro area HICP inflation is 3.8% y/y, the ECB deposit rate is 2.50%, and a Reuters poll also points to a December hike.",
      "Risks for the euro include fiscal strain in Italy and France and oil near $100."
    ],
    zrodla: [
      { nazwa: "FXStreet: EUR/USD weekly forecast, US dollar future in the hands of Kevin Warsh", url: "https://www.fxstreet.com/analysis/eur-usd-weekly-forecast-us-dollar-future-in-the-hands-of-kevin-warsh-202610161526" },
      { nazwa: "Forex.com: EUR/USD snaps five-week slide at critical support (17 paź 2026)", url: "https://forex.com/en-us/news-and-analysis/euro-technical-forecast-eur-usd-snaps-five-week-slide-at-critical-support-10-17-2026" },
      { nazwa: "RoboForex: EUR/USD weekly forecast 19 paź 2026", url: "https://roboforex.com/beginners/analytics/forex-forecast/currencies/eur-usd-weekly-forecast-2026-10-19/" }
    ]
  },
  {
    id: "2026-10-18-gbpusd", instrument: "gbpusd", data: "2026-10-18", interwal: "D1",
    kierunek: "wzrostowy", ai: true, szkic: true,
    wynik: { status: "bez rozstrzygnięcia", data: "2026-10-30", komentarz: "Przez 10 sesji (19–30 paź) kurs nie dotknął R1 1,3435 (najwyżej 1,3433 30 paź) ani nie zamknął się poniżej S1 1,3268 (najniżej 1,3302). Horyzont minął bez rozstrzygnięcia. Źródło ceny: świece dzienne CNBC.", komentarz_en: "Over 10 sessions (19–30 Oct) the pair neither touched R1 1.3435 (high 1.3433 on 30 Oct) nor closed below S1 1.3268 (lowest close 1.3302). The horizon ended without a result. Price source: CNBC daily candles." },
    tytul: "GBP/USD wybija 1,3350, rynek liczy na podwyżkę BoE", tytul_en: "GBP/USD breaks 1.3350 as markets bet on a BoE hike",
    lead: "Funt zyskał po sygnałach, że Bank Anglii podniesie stopy 5 lis. Krótkoterminowo trend jest wzrostowy, ale RSI wskazuje na wykupienie.",
    lead_en: "Sterling gained on signs the Bank of England will hike on 5 Nov. The short-term trend is up, though the RSI shows overbought conditions.",
    poziomy: { cena: 1.3350, opory: [1.3435, 1.3650], wsparcia: [1.3268, 1.3135] },
    scenariusze: [
      { typ: "wzrostowy", tekst: "Test 200-dniowej średniej na 1,3435, a po jej pokonaniu ruch w stronę 1,3650.", tekst_en: "A test of the 200-day average at 1.3435, and above it a move toward 1.3650." },
      { typ: "spadkowy", tekst: "Zamknięcie dnia poniżej 1,3268 unieważnia wybicie i otwiera drogę do 1,3135.", tekst_en: "A daily close below 1.3268 invalidates the breakout and opens the way to 1.3135." }
    ],
    tresc: [
      "GBP/USD zyskał w piątek około 0,6% i przebił 1,3350, a tydzień zakończył wzrostową formacją objęcia (outside week) po dotknięciu tegorocznego minimum w okolicach 1,3135.",
      "W ankiecie Reutersa 54 z 63 ekonomistów spodziewa się podwyżki stopy BoE z 3,75% do 4,00% na posiedzeniu 5 lis. 28 paź rząd przedstawi budżet, który może zwiększyć zmienność funta.",
      "Scotiabank wskazuje cel w rejonie 1,3650, ale RSI na poziomie 72 sugeruje możliwy powrót do 1,3268 przed dalszymi wzrostami."
    ],
    tresc_en: [
      "GBP/USD rose about 0.6% on Friday and broke 1.3350, ending the week with a bullish outside range after touching the yearly low near 1.3135.",
      "In a Reuters poll, 54 of 63 economists expect the BoE to raise Bank Rate from 3.75% to 4.00% on 5 Nov. The government presents its budget on 28 Oct, which could add volatility.",
      "Scotiabank points to 1.3650, but an RSI of 72 suggests a possible pullback to 1.3268 before further gains."
    ],
    zrodla: [
      { nazwa: "FXStreet: GBP/USD breaks 1.3350 as Warsh stays vague, BoE hike bets build", url: "https://www.fxstreet.com/news/pound-sterling-price-news-and-forecast-gbp-usd-breaks-13350-as-warsh-stays-vague-boe-hike-bets-build-202610161635" },
      { nazwa: "FXStreet: British pound weekly outside reversal eyes 1.3650 (Scotiabank)", url: "https://www.fxstreet.com/news/british-pound-weekly-outside-reversal-eyes-13650-against-us-dollar-scotiabank-202610161728" },
      { nazwa: "Yahoo Finance: US dollar price forecast (Warsh)", url: "https://finance.yahoo.com/markets/currencies/articles/us-dollar-price-forecast-warsh-082128574.html" }
    ]
  },
  {
    id: "2026-10-18-usdjpy", instrument: "usdjpy", data: "2026-10-18", interwal: "D1",
    kierunek: "neutralny", ai: true, szkic: true,
    wynik: { status: "nietrafiona", data: "2026-10-22", komentarz: "22 paź USD/JPY zamknął dzień na 156,76, poniżej dolnej granicy zakresu S1 157,50. Świeca dzienna zamknęła się poza zakresem S1–R1. Źródło ceny: świece dzienne CNBC.", komentarz_en: "On 22 Oct USD/JPY closed the day at 156.76, below the S1 lower bound of 157.50. The daily candle closed outside the S1–R1 range. Price source: CNBC daily candles." },
    tytul: "USD/JPY w wąskim zakresie 157,50–159,00", tytul_en: "USD/JPY in a tight 157.50–159.00 range",
    lead: "Zmienność na USD/JPY jest historycznie niska. Ostrzeżenia przed interwencją ograniczają wzrosty, a wysokie rentowności w USA hamują spadki.",
    lead_en: "USD/JPY volatility is historically low. Intervention warnings cap the upside, while high US yields limit the downside.",
    poziomy: { cena: 157.89, opory: [159.00, 160.40], wsparcia: [157.50, 156.50] },
    scenariusze: [
      { typ: "neutralny", tekst: "Bazowo handel między 157,50 a 159,00 do posiedzeń Fed (28 paź) i BoJ (29–30 paź).", tekst_en: "Base case: trading between 157.50 and 159.00 into the Fed (28 Oct) and BoJ (29–30 Oct) meetings." },
      { typ: "wzrostowy", tekst: "Zamknięcie powyżej 159,00 kieruje kurs na 159,50–160,40, gdzie rośnie ryzyko interwencji.", tekst_en: "A close above 159.00 targets 159.50–160.40, where intervention risk rises." },
      { typ: "spadkowy", tekst: "Zamknięcie poniżej 157,50 otwiera drogę do 156,50 i 155,50.", tekst_en: "A close below 157.50 opens the way to 156.50 and 155.50." }
    ],
    tresc: [
      "USD/JPY kończył tydzień w okolicach 157,90–158,00, o około 0,2% niżej niż tydzień wcześniej. Od kilku sesji kurs porusza się między 157,50 a 159,00.",
      "Bank Japonii trzyma stopę na 1,25%, ale członkini zarządu Koeda brzmi jastrzębio i posiedzenie 29–30 paź może zapowiedzieć kolejną podwyżkę. Minister finansów Katayama ostrzega przed nadmiernym osłabieniem jena.",
      "Po stronie USA rentowność 10-latek wynosi około 5,1%, co wspiera dolara, choć rynek nieco ograniczył oczekiwania co do podwyżek Fed."
    ],
    tresc_en: [
      "USD/JPY ended the week near 157.90–158.00, about 0.2% lower than a week earlier. For several sessions the pair has traded between 157.50 and 159.00.",
      "The Bank of Japan holds its rate at 1.25%, but board member Koeda sounds hawkish and the 29–30 Oct meeting may signal the next hike. Finance Minister Katayama warns against excessive yen weakness.",
      "On the US side, the 10-year yield is around 5.1%, which supports the dollar, although markets have trimmed Fed hike expectations somewhat."
    ],
    zrodla: [
      { nazwa: "Forex.com: USD/JPY weekly outlook, volatility has left the building", url: "https://forex.com/en-us/news-and-analysis/usd-jpy-weekly-outlook-volatility-has-left-the-building" },
      { nazwa: "RoboForex: USD/JPY forecast (15 paź 2026)", url: "https://roboforex.com/beginners/analytics/forex-forecast/currencies/usd-jpy-forecast-2026-10-15/" },
      { nazwa: "CapitalStreetFX: Daily forex report 16 paź 2026", url: "https://www.capitalstreetfx.com/market-analysis/daily-forex-report-16-oct-2026/" }
    ]
  },
  {
    id: "2026-10-18-usdpln", instrument: "usdpln", data: "2026-10-18", interwal: "D1",
    kierunek: "neutralny", ai: true, szkic: true,
    wynik: { status: "nietrafiona", data: "2026-10-23", komentarz: "23 paź USD/PLN zamknął dzień na 3,9264, powyżej górnej granicy zakresu R1 3,9211. Świeca dzienna zamknęła się poza zakresem S1–R1. Źródło ceny: świece dzienne CNBC.", komentarz_en: "On 23 Oct USD/PLN closed the day at 3.9264, above the R1 upper bound of 3.9211. The daily candle closed outside the S1–R1 range. Price source: CNBC daily candles." },
    tytul: "USD/PLN w okolicach 3,88, złoty odrabia straty", tytul_en: "USD/PLN near 3.88 as the zloty recovers",
    lead: "Słabszy dolar po wypowiedziach prezesa Fed pomógł złotemu. Kurs testuje październikowe minimum 3,8762; opór to niedawny szczyt 3,9211.",
    lead_en: "A softer dollar after the Fed chair's comments helped the zloty. The rate is testing the October low of 3.8762; resistance is the recent high at 3.9211.",
    poziomy: { cena: 3.8827, opory: [3.9211, 4.0000], wsparcia: [3.8762] },
    scenariusze: [
      { typ: "neutralny", tekst: "Bazowo wahania między 3,8762 a 3,9211 do posiedzenia Fed.", tekst_en: "Base case: swings between 3.8762 and 3.9211 into the Fed meeting." },
      { typ: "spadkowy", tekst: "Zamknięcie poniżej 3,8762 oznacza dalsze umocnienie złotego.", tekst_en: "A close below 3.8762 points to further zloty strength." },
      { typ: "wzrostowy", tekst: "Powrót powyżej 3,9211 kieruje kurs w stronę 4,00.", tekst_en: "A move back above 3.9211 targets 4.00." }
    ],
    tresc: [
      "Kurs średni NBP z 16 paź wyniósł 3,8827 zł. Dolar tracił po tym, jak prezes Fed Kevin Warsh nie dał jasnych sygnałów przed posiedzeniem 27–28 paź, a część inwestorów realizowała zyski.",
      "Stopa referencyjna RPP wynosi 3,75%. Według dostępnych źródeł możliwa jest podwyżka w listopadzie, jeśli inflacja utrzyma się powyżej 3,5%.",
      "W średnim terminie wysokie dane o inflacji w USA wspierają dolara, dlatego przed decyzją Fed bazą jest zakres, a nie trend."
    ],
    tresc_en: [
      "The NBP fixing on 16 Oct was 3.8827. The dollar weakened after Fed Chair Kevin Warsh gave no clear signal before the 27–28 Oct meeting, and some investors took profits.",
      "The Polish reference rate is 3.75%. According to available sources, a November hike is possible if inflation stays above 3.5%.",
      "In the medium term, hot US inflation data supports the dollar, so the base case before the Fed decision is a range rather than a trend."
    ],
    zrodla: [
      { nazwa: "Comparic: Dolar kolejny dzień mocno traci (16 paź 2026)", url: "https://comparic.pl/dolar-kolejny-dzien-mocno-traci-co-dzieje-sie-z-kursami-dolara-euro-franka-i-funta-16-10-2026/" },
      { nazwa: "MyBank: Kursy walut w piątek 16 paź 2026", url: "https://mybank.pl/news/35857-kursy-walut-w-piatek-16-pazdziernika-2026-dolar-po-3-88-zl-frank-powyzej-4-71-zl.html" },
      { nazwa: "Comparic: Dolar wraca poniżej 3,90 zł (15 paź 2026)", url: "https://comparic.pl/dolar-wraca-ponizej-390-zl-kurs-zlotego-zyskuje-15-pazdziernika-2026-r/" }
    ]
  },
  {
    id: "2026-10-18-nasdaq", instrument: "nasdaq", data: "2026-10-18", interwal: "D1",
    kierunek: "spadkowy", ai: true, szkic: true,
    wynik: { status: "nietrafiona", data: "2026-10-21", komentarz: "21 paź Nasdaq 100 zamknął sesję na 29 822 pkt (+1,1%), powyżej poziomu unieważnienia R1 29 750, zanim cena dotknęła wsparcia S1 28 740 (najniżej od publikacji: 29 209 20 paź). Źródło ceny: świece dzienne CNBC.", komentarz_en: "On 21 Oct the Nasdaq 100 closed at 29,822 (+1.1%), above the R1 invalidation level of 29,750, before price touched S1 support at 28,740 (lowest since publication: 29,209 on 20 Oct). Price source: CNBC daily candles." },
    tytul: "Nasdaq 100 po wyprzedaży spółek AI, presja w dół", tytul_en: "Nasdaq 100 after the AI selloff, pressure stays lower",
    lead: "Indeks stracił 5,5% w tydzień i zamknął piątek przy dziennym minimum. Obawy o zadłużenie spółek AI i ryzyko podwyżki stóp Fed przeważają.",
    lead_en: "The index lost 5.5% on the week and closed Friday at its daily low. Worries over AI company debt and Fed hike risk dominate.",
    poziomy: { cena: 29188, opory: [29750, 30500], wsparcia: [28740, 28200] },
    scenariusze: [
      { typ: "spadkowy", tekst: "Spadek do 28 740 (61,8% zniesienia), a dalej do 28 200.", tekst_en: "A drop to 28,740 (61.8% retracement), then to 28,200." },
      { typ: "wzrostowy", tekst: "Zamknięcie dnia powyżej 29 750 (50-dniowa średnia) unieważnia scenariusz spadkowy.", tekst_en: "A daily close above 29,750 (50-day average) invalidates the bearish view." }
    ],
    tresc: [
      "Nasdaq 100 zamknął piątek na 29 187,55 pkt (−2,5% d/d, −5,5% w tygodniu). Indeks półprzewodników spadł w tygodniu o 11,4%, a VIX zamknął powyżej 20.",
      "Wyprzedaż zaczęła się od obaw o zadłużenie spółek AI, zwłaszcza CoreWeave. Do tego dochodzą inflacja CPI na poziomie 3,7% i rentowność 10-latek około 5,1%, które podbijają szanse na podwyżkę stóp Fed w grudniu.",
      "Kluczowe w tym tygodniu będą wyniki Netflixa (20 paź) oraz Tesli i Mety (21 paź). Strefa 29 200–29 250 (50% zniesienia i 100-dniowa średnia) została w piątek zaatakowana; zamknięcie poniżej niej analitycy FTA traktują jako sygnał spadkowy."
    ],
    tresc_en: [
      "The Nasdaq 100 closed Friday at 29,187.55 (−2.5% d/d, −5.5% on the week). The semiconductor index fell 11.4% on the week and the VIX closed above 20.",
      "The selloff began with worries over AI company debt, especially CoreWeave. Add 3.7% CPI inflation and a 10-year yield near 5.1%, which raise the odds of a December Fed hike.",
      "This week's key events are Netflix earnings (20 Oct) and Tesla and Meta (21 Oct). The 29,200–29,250 zone (50% retracement and 100-day average) came under attack on Friday; FTA analysts treat a close below it as a bearish signal."
    ],
    zrodla: [
      { nazwa: "Teleborsa: Nasdaq 100 −2,50% (16 paź 2026)", url: "https://www.teleborsa.it/News/2026/10/16/borsa-profondo-rosso-per-il-nasdaq-100-in-discesa-del-2-50percent-203_TLB-1LINER.html" },
      { nazwa: "MarketScreener: Nasdaq 100 quotes", url: "https://www.marketscreener.com/quote/index/NASDAQ-100-4946/quotes/" },
      { nazwa: "FTA Online: Nasdaq 100, AI trade and CoreWeave (16 paź 2026)", url: "https://www.ftaonline.com/nasdaq100-ai-trade-coreweave.html" },
      { nazwa: "FXEmpire: Nasdaq retreats as CoreWeave dives 14%", url: "https://www.fxempire.com/forecasts/article/nasdaq-index-sp500-dow-jones-forecasts-nasdaq-retreats-as-coreweave-dives-14-1638715" }
    ]
  },
  {
    id: "2026-10-18-sp500", instrument: "sp500", data: "2026-10-18", interwal: "D1",
    kierunek: "spadkowy", ai: true, szkic: true,
    wynik: { status: "bez rozstrzygnięcia", data: "2026-10-30", komentarz: "Przez 10 sesji (19–30 paź) indeks nie dotknął celu S1 7 520 (najniżej 7 527,56 30 paź) ani nie zamknął się powyżej R1 7 790 (najwyżej 7 757,17). Horyzont minął bez rozstrzygnięcia. Źródło ceny: świece dzienne CNBC.", komentarz_en: "Over 10 sessions (19–30 Oct) the index neither touched the S1 target of 7,520 (low 7,527.56 on 30 Oct) nor closed above R1 7,790 (highest close 7,757.17). The horizon ended without a result. Price source: CNBC daily candles." },
    tytul: "S&P 500 w korekcie, celem strefa 7515–7525", tytul_en: "S&P 500 in a correction, targeting the 7,515–7,525 zone",
    lead: "Najgorszy tydzień od czerwca. Krótkoterminowo przewagę mają sprzedający, choć długoterminowy trend wzrostowy pozostaje nienaruszony.",
    lead_en: "The worst week since June. Sellers have the short-term edge, though the long-term uptrend remains intact.",
    poziomy: { cena: 7659, opory: [7790, 7840], wsparcia: [7520, 7507] },
    scenariusze: [
      { typ: "spadkowy", tekst: "Spadek do strefy 7515–7525, gdzie leży też wrześniowe minimum 7507.", tekst_en: "A drop to the 7,515–7,525 zone, close to the September low at 7,507." },
      { typ: "wzrostowy", tekst: "Zamknięcie dnia powyżej 7790 (szczyt z 14 paź) unieważnia scenariusz spadkowy.", tekst_en: "A daily close above 7,790 (the 14 Oct high) invalidates the bearish view." }
    ],
    tresc: [
      "S&P 500 zamknął piątek na 7659,44 pkt (−1,1% d/d, −1,9% w tygodniu). Od początku roku indeks wciąż jest 11,9% na plusie.",
      "Presję tworzą wyprzedaż spółek technologicznych, inflacja CPI 3,7% r/r i rentowność 10-latek około 5,1%. Według danych CME rynek wycenia około 74% szans na podwyżkę stóp Fed w grudniu.",
      "Najbliższe wsparcia to 7615–7625 i 7515–7525. Wrześniowe minimum 7507 to granica, poniżej której szersza struktura wzrostowa byłaby zagrożona. RSI zbliża się do wyprzedania, więc możliwe są odbicia."
    ],
    tresc_en: [
      "The S&P 500 closed Friday at 7,659.44 (−1.1% d/d, −1.9% on the week). It is still up 11.9% year to date.",
      "Pressure comes from the tech selloff, 3.7% CPI inflation and a 10-year yield near 5.1%. According to CME data, markets price about a 74% chance of a December Fed hike.",
      "Nearest supports are 7,615–7,625 and 7,515–7,525. The September low at 7,507 is the line below which the broader uptrend would be at risk. The RSI is nearing oversold, so bounces are possible."
    ],
    zrodla: [
      { nazwa: "La Nación / AP: How major US stock indexes fared Friday 10/16/2026", url: "https://www.lanacion.com.ar/usa/how-major-us-stock-indexes-fared-friday-10162026-nid16102026/" },
      { nazwa: "FXEmpire: Nasdaq retreats as CoreWeave dives 14% (16 paź 2026)", url: "https://www.fxempire.com/forecasts/article/nasdaq-index-sp500-dow-jones-forecasts-nasdaq-retreats-as-coreweave-dives-14-1638715" },
      { nazwa: "CapitalStreetFX: Daily index report 15 paź 2026", url: "https://www.capitalstreetfx.com/market-analysis/daily-index-report-15-10-2026/" },
      { nazwa: "TS2: Nasdaq drops 2.1% as chip rout caps a 4.5% weekly slide", url: "https://ts2.tech/en/nasdaq-drops-2-1-as-chip-rout-caps-a-4-5-weekly-slide/" }
    ]
  },
  {
    id: "2026-10-18-dax", instrument: "dax", data: "2026-10-18", interwal: "D1",
    kierunek: "neutralny", ai: true, szkic: true,
    wynik: { status: "nietrafiona", data: "2026-10-19", komentarz: "19 paź DAX zamknął sesję Xetra na 25 320 pkt (−1,2%), poniżej wsparcia S1 25 344. Świeca dzienna zamknęła się poza zakresem S1–R1. Źródło ceny: ad-hoc-news.de (Dow Jones).", komentarz_en: "On 19 Oct the DAX closed the Xetra session at 25,320 (−1.2%), below S1 support at 25,344. The daily candle closed outside the S1–R1 range. Price source: ad-hoc-news.de (Dow Jones)." },
    tytul: "DAX zyskuje mimo wyprzedaży w USA, opór 25 915", tytul_en: "DAX gains despite the US selloff, resistance at 25,915",
    lead: "DAX zakończył tydzień 2,1% wyżej, ale piątkowa wyprzedaż na Wall Street może ciążyć na otwarciu. Do wybicia ponad 25 915 bazą jest konsolidacja.",
    lead_en: "The DAX ended the week 2.1% higher, but Friday's Wall Street selloff may weigh on Monday's open. Until a break above 25,915, consolidation is the base case.",
    poziomy: { cena: 25622, opory: [25915, 26160], wsparcia: [25344, 24855] },
    scenariusze: [
      { typ: "neutralny", tekst: "Bazowo handel między 25 344 (20-dniowa średnia) a 25 915.", tekst_en: "Base case: trading between 25,344 (20-day average) and 25,915." },
      { typ: "wzrostowy", tekst: "Zamknięcie dnia powyżej 25 915 otwiera drogę do 26 160 i rekordu 26 470–26 495.", tekst_en: "A daily close above 25,915 opens the way to 26,160 and the record at 26,470–26,495." },
      { typ: "spadkowy", tekst: "Zamknięcie poniżej 25 344 kieruje indeks na 24 855 (200-dniowa średnia).", tekst_en: "A close below 25,344 targets 24,855 (200-day average)." }
    ],
    tresc: [
      "DAX zamknął piątek na 25 622,42 pkt (+0,9% d/d, +2,1% w tygodniu). Notowania pozasesyjne w weekend wskazują około 25 490, co odzwierciedla późną wyprzedaż w USA.",
      "Wspierają go podniesiona przez MFW prognoza wzrostu Niemiec (1,3%) i wyniki spółek. W tym tygodniu ważne będą indeks ZEW (20 paź), wyniki SAP (21 paź) i wstępne PMI (23 paź), a w przyszłym decyzja EBC (28–29 paź).",
      "Ryzykiem jest ropa Brent blisko 110 USD i obawy o podwyżki stóp w USA i strefie euro."
    ],
    tresc_en: [
      "The DAX closed Friday at 25,622.42 (+0.9% d/d, +2.1% on the week). Weekend off-hours quotes point to about 25,490, reflecting the late US selloff.",
      "It is supported by the IMF's upgraded German growth forecast (1.3%) and corporate earnings. Key this week are the ZEW index (20 Oct), SAP earnings (21 Oct) and flash PMIs (23 Oct), with the ECB decision the following week (28–29 Oct).",
      "Risks are Brent near $110 and worries about rate hikes in the US and the euro area."
    ],
    zrodla: [
      { nazwa: "MS Aktuell: DAX Schlusskurs 16 paź 2026", url: "https://ms-aktuell.de/?p=169288" },
      { nazwa: "MS Aktuell: DAX Börsenwoche Ausblick 18 paź 2026", url: "https://ms-aktuell.de/welt/dax-boersenwoche-ausblick-18-10-2026/" },
      { nazwa: "Finanznachrichten / XTB: DAX Wochenausblick (18 paź 2026)", url: "https://www.finanznachrichten.de/nachrichten-2026-10/69865323-dax-bullisches-momentum-chartanalyse-prognose-wochenausblick-232.htm" },
      { nazwa: "stock3: DAX Wochenausblick (4 paź 2026)", url: "https://stock3.com/news/exklusive-stock3-plus-analyse-dax-wochenausblick-wurde-das-oktobertief-schon-markiert-17317439" }
    ]
  }
];
