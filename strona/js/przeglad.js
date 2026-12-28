// PRZEGLĄD RYNKU AI. Plik nadpisywany przez Claude przy każdej aktualizacji.
// Każda liczba ma źródło. Gdy dana nie została potwierdzona w źródle, pole zostaje puste (null) i strona pokazuje „brak danych”.
window.PRZEGLAD = {
  aktualizacja: "2026-12-28T07:58:00+01:00",
  stanNa_en: "Monday, 28 Dec 2026 (morning, before the European session)",
  stanNa: "poniedziałek, 28 gru 2026 (rano, przed sesją w Europie)",
  naglowek_en: "Markets return after the holidays. The Nikkei -0.6% to around 59,900 after a US law limiting China's access to chips took effect. The dollar +0.3%, gold -0.9% to around $3,606. WTI crude around $81 after new tanker attacks in the Strait of Hormuz. Fed minutes on Wednesday.",
  naglowek: "Rynki wracają po świętach. Nikkei -0,6% do około 59 900 pkt po wejściu w życie w USA ustawy ograniczającej dostęp Chin do chipów. Dolar +0,3%, złoto -0,9% do około 3 606 USD. Ropa WTI około 81 USD po nowych atakach na tankowce w Cieśninie Ormuz. W środę protokół Fed.",
  punkty: [
    "Nikkei 225 spadł o około 0,6% do około 59 900 pkt. Trump pozwolił, by ustawa ograniczająca dostęp Chin do zaawansowanych chipów weszła w życie bez jego podpisu, co budzi obawy o odwet Pekinu; traciły Kioxia, Advantest i Lasertec. Listopadowa produkcja przemysłowa i sprzedaż detaliczna w Japonii były słabsze od prognoz (Trading Economics).",
    "Indeks dolara wzrósł o około 0,3% do 106,3 przed środowym protokołem z posiedzenia Fed; rynek wycenia kolejną podwyżkę stóp w styczniu. Trump nazwał Fed „najgroźniejszym wrogiem” kraju i ponowił wezwania do obniżek. EUR/USD 1,0681, GBP/USD 1,2765, USD/JPY 162,4.",
    "Ropa WTI około 81,1 USD (+0,2%) po dwóch tygodniach wzrostów; Iran poinformował o kolejnych atakach na tankowce w Cieśninie Ormuz. Złoto -0,9% do około 3 606 USD, blisko 15-miesięcznego minimum z końca listopada; srebro -1,1% do 42,00. Bitcoin około 48 200 USD (Gemini).",
    "Rozliczenie: wzrostowy szkic bitcoina trafił (25 grudnia kurs doszedł do 50 681 USD). Dodano nowy szkic wzrostowy dla bitcoina. Giełdy w USA i w Niemczech wracają dziś do handlu.",
    "Najważniejszym wydarzeniem tygodnia jest środowy protokół z grudniowego posiedzenia Fed (20:00). W tygodniu noworocznym obroty będą niskie. Notowania z Trading Economics są przybliżone (CFD)."
  ],
  punkty_en: [
    "The Nikkei 225 fell about 0.6% to around 59,900. Trump let a law limiting China's access to advanced chips take effect without his signature, raising fears of retaliation from Beijing; Kioxia, Advantest and Lasertec fell. Japan's November industrial output and retail sales missed forecasts (Trading Economics).",
    "The dollar index rose about 0.3% to 106.3 ahead of Wednesday's Fed minutes; markets price another rate hike in January. Trump called the Fed the country's \"most dangerous enemy\" and renewed calls for cuts. EUR/USD 1.0681, GBP/USD 1.2765, USD/JPY 162.4.",
    "WTI crude around $81.1 (+0.2%) after two weeks of gains; Iran reported further tanker attacks in the Strait of Hormuz. Gold -0.9% to around $3,606, near the 15-month low from late November; silver -1.1% to 42.00. Bitcoin around $48,200 (Gemini).",
    "Settlement: the bullish bitcoin draft was a hit (on 25 December the price reached $50,681). A new bullish bitcoin draft was added. US and German exchanges resume trading today.",
    "The key event of the week is Wednesday's minutes of the Fed's December meeting (20:00 Warsaw time). Trading will be thin in the New Year week. Trading Economics quotes are approximate (CFD)."
  ],
  instrumenty: {
    sp500: { kurs: 7430.93, zmiana: 0.0, tydzien: 1.11, notka: "Czwartkowe zamknięcie (CNBC). Szkic wzrostowy: cel 7 516, unieważnienie 7 302.", notka_en: "Thursday's close (CNBC). Bullish draft: target 7,516, invalidation 7,302.", zrodlo: 5 },
    nasdaq: { kurs: 28003.5, zmiana: 0.0, tydzien: 0.38, notka: "Czwartkowe zamknięcie (CNBC). Szkic wzrostowy: cel 28 296, unieważnienie 27 246.", notka_en: "Thursday's close (CNBC). Bullish draft: target 28,296, invalidation 27,246.", zrodlo: 5 },
    xauusd: { kurs: 3606.1, zmiana: -0.84, tydzien: -0.34, notka: "Trading Economics, rano. Szkic spadkowy: cel 3 563, unieważnienie 3 688.", notka_en: "Trading Economics, morning. Bearish draft: target 3,563, invalidation 3,688.", zrodlo: 1 },
    eurusd: { kurs: 1.0681, zmiana: -0.14, tydzien: -0.15, notka: "Trading Economics, rano. Szkic wzrostowy: cel 1,0778, unieważnienie 1,0662.", notka_en: "Trading Economics, morning. Bullish draft: target 1.0778, invalidation 1.0662.", zrodlo: 2 },
    gbpusd: { kurs: 1.2765, zmiana: -0.27, tydzien: -0.05, notka: "Trading Economics, rano. Szkic wzrostowy: cel 1,2927, unieważnienie 1,2711.", notka_en: "Trading Economics, morning. Bullish draft: target 1.2927, invalidation 1.2711.", zrodlo: 2 },
    usdjpy: { kurs: 162.45, zmiana: 0.33, tydzien: 0.49, notka: "Trading Economics, rano. Szkic wzrostowy: cel 163,73, unieważnienie 160,13.", notka_en: "Trading Economics, morning. Bullish draft: target 163.73, invalidation 160.13.", zrodlo: 2 },
    xagusd: { kurs: 42.0, zmiana: -1.06, tydzien: -0.17, notka: "Trading Economics. Szkic spadkowy: cel 40,69, unieważnienie 43,24.", notka_en: "Trading Economics. Bearish draft: target 40.69, invalidation 43.24.", zrodlo: 1 },
    usdpln: { kurs: 4.123, zmiana: 0.0, tydzien: -0.27, notka: "Ostatnie zamknięcie (CNBC). Szkic wzrostowy: cel 4,1923, unieważnienie 4,0702.", notka_en: "Latest close (CNBC). Bullish draft: target 4.1923, invalidation 4.0702.", zrodlo: 5 },
    wti: { kurs: 81.11, zmiana: 0.22, tydzien: -1.01, notka: "Trading Economics (CFD). Szkic spadkowy: cel 78,59, unieważnienie 82,73.", notka_en: "Trading Economics (CFD). Bearish draft: target 78.59, invalidation 82.73.", zrodlo: 3 },
    dax: { kurs: 26305.6, zmiana: 0.0, tydzien: 2.01, notka: "Środowe zamknięcie (CNBC); giełda zamknięta do 28 grudnia. Szkic wzrostowy: cel 26 441, unieważnienie 25 620.", notka_en: "Wednesday's close (CNBC); the exchange is closed until 28 December. Bullish draft: target 26,441, invalidation 25,620.", zrodlo: 5 },
    btcusd: { kurs: 48223, zmiana: -2.08, tydzien: 7.17, notka: "Gemini. Nowy szkic wzrostowy: cel 50 681, unieważnienie 47 107.", notka_en: "Gemini. New bullish draft: target 50,681, invalidation 47,107.", zrodlo: 6 }
  },
  kalendarz: [

  ],
  zrodla: [
    { nazwa: "Trading Economics: giełda w USA (17 gru 2026, wieczór)", nazwa_en: "Trading Economics: US stock market (17 Dec 2026, evening)", url: "https://tradingeconomics.com/united-states/stock-market" },
    { nazwa: "Trading Economics: złoto i srebro (28 gru 2026)", nazwa_en: "Trading Economics: gold and silver (28 Dec 2026)", url: "https://tradingeconomics.com/commodity/gold" },
    { nazwa: "Trading Economics: dolar amerykański (28 gru 2026)", nazwa_en: "Trading Economics: US dollar (28 Dec 2026)", url: "https://tradingeconomics.com/united-states/currency" },
    { nazwa: "Trading Economics: ropa naftowa (28 gru 2026)", nazwa_en: "Trading Economics: crude oil (28 Dec 2026)", url: "https://tradingeconomics.com/commodity/crude-oil" },
    { nazwa: "Trading Economics: stopy procentowe w Japonii (kalendarz)", nazwa_en: "Trading Economics: Japan interest rate (calendar)", url: "https://tradingeconomics.com/japan/interest-rate" },
    { nazwa: "CNBC: zamknięcia dzienne instrumentów (m.in. USD/PLN, DAX, waluty i surowce)", nazwa_en: "CNBC: daily closes of the instruments (incl. USD/PLN, DAX, currencies and commodities)", url: "https://www.cnbc.com/quotes/PLN=" },
    { nazwa: "Gemini: notowanie BTC/USD (17 gru 2026)", nazwa_en: "Gemini: BTC/USD quote (17 Dec 2026)", url: "https://www.gemini.com/prices/bitcoin" },
    { nazwa: "Trading Economics: dolar amerykański i rozejm handlowy USA–Chiny (24 gru 2026)", nazwa_en: "Trading Economics: US dollar and the US-China trade truce (24 Dec 2026)", url: "https://tradingeconomics.com/united-states/currency" },
    { nazwa: "Trading Economics: DAX (17 gru 2026)", nazwa_en: "Trading Economics: DAX (17 Dec 2026)", url: "https://tradingeconomics.com/germany/stock-market" },
    { nazwa: "Trading Economics: giełda w Japonii (28 gru 2026)", nazwa_en: "Trading Economics: Japan stock market (28 Dec 2026)", url: "https://tradingeconomics.com/japan/stock-market" }
  ]
};
