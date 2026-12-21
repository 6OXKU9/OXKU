// PRZEGLĄD RYNKU AI. Plik nadpisywany przez Claude przy każdej aktualizacji.
// Każda liczba ma źródło. Gdy dana nie została potwierdzona w źródle, pole zostaje puste (null) i strona pokazuje „brak danych”.
window.PRZEGLAD = {
  aktualizacja: "2026-12-21T22:35:00+01:00",
  stanNa_en: "Monday, 21 Dec 2026 (after the US session)",
  stanNa: "poniedziałek, 21 gru 2026 (po sesji w USA)",
  naglowek_en: "The S&P 500 about +0.7% to 7,350, a fourth straight gain, the Nasdaq 100 +0.3%. The DAX +1.2–1.3% to around 25,780, its highest since 9 December. Gold -0.9% to around $3,620, near a 15-month low. On Wednesday at 14:30 Warsaw time, the final US GDP and PCE inflation.",
  naglowek: "S&P 500 około +0,7% do 7 350, czwarta sesja wzrostów z rzędu, Nasdaq 100 +0,3%. DAX +1,2–1,3% do około 25 780, najwyżej od 9 grudnia. Złoto -0,9% do około 3 620 USD, blisko 15-miesięcznego minimum. W środę o 14:30 finalny PKB i inflacja PCE w USA.",
  punkty: [
    "Według Trading Economics S&P 500 wzrósł o około 0,7% do około 7 350, Nasdaq 100 o 0,3% do 27 874, a Dow o około 0,5% do 49 828. Wzrosty prowadził Alphabet i inni giganci chmurowi; S&P 500 zmierza do najlepszej czterodniowej serii od kwietnia 2025 r. Spółki półprzewodnikowe zamknęły się mieszanie po zaostrzeniu przez Senat kontroli eksportu chipów.",
    "DAX zamknął się wzrostem o około 1,2–1,3% do 25 777–25 785 pkt, najwyżej od 9 grudnia, trzecią sesję z rzędu. Prowadziły MTU Aero Engines (+6,6%), Daimler Truck (+5,3%) i Airbus (+3,9%).",
    "Indeks dolara lekko spadł, o około 0,1% do 106,2, ale pozostaje blisko najwyższych poziomów od ponad roku. EUR/USD 1,0695 (+0,3%), GBP/USD 1,2770, USD/JPY 161,7.",
    "Ropa WTI wzrosła o około 1,3% do 81,7 USD przy napięciach na Bliskim Wschodzie. Złoto -0,9% do około 3 620 USD, blisko 15-miesięcznego minimum 3 530 USD z końca listopada; srebro -1,9% do 42,06. Bitcoin około 44 900 USD (Gemini).",
    "Złoto zbliżyło się do celu szkicu spadkowego (3 614), a ropa WTI i S&P 500 pozostają między poziomami swoich szkiców. Ewentualne rozliczenia jutro rano na świecach dziennych. Jutro bez ważnych danych w kalendarzu; w środę o 14:30 finalny PKB za III kwartał (konsensus 4,3%) i bazowa inflacja PCE (konsensus 3,3%). Notowania z Trading Economics są przybliżone (CFD)."
  ],
  punkty_en: [
    "According to Trading Economics the S&P 500 rose about 0.7% to around 7,350, the Nasdaq 100 0.3% to 27,874 and the Dow about 0.5% to 49,828. Alphabet and other cloud giants led the gains; the S&P 500 is heading for its best four-day run since April 2025. Chipmakers closed mixed after the Senate tightened chip export controls.",
    "The DAX closed about 1.2–1.3% higher at 25,777–25,785, its highest since 9 December, for a third straight session. MTU Aero Engines (+6.6%), Daimler Truck (+5.3%) and Airbus (+3.9%) led.",
    "The dollar index edged down about 0.1% to 106.2 but stays near its highest in more than a year. EUR/USD 1.0695 (+0.3%), GBP/USD 1.2770, USD/JPY 161.7.",
    "WTI crude rose about 1.3% to $81.7 amid Middle East tensions. Gold -0.9% to around $3,620, near the 15-month low of $3,530 from late November; silver -1.9% to 42.06. Bitcoin around $44,900 (Gemini).",
    "Gold neared the target of its bearish draft (3,614), while WTI crude and the S&P 500 remain between their draft levels. Any settlements tomorrow morning on daily candles. No major data tomorrow; on Wednesday at 14:30 Warsaw time, the final Q3 GDP (consensus 4.3%) and core PCE inflation (consensus 3.3%). Trading Economics quotes are approximate (CFD)."
  ],
  instrumenty: {
    sp500: { kurs: 7350.4, zmiana: 0.67, tydzien: 5.24, notka: "Trading Economics, po sesji (przybliżone). Szkic wzrostowy: cel 7 422, unieważnienie 7 181.", notka_en: "Trading Economics, after the session (approximate). Bullish draft: target 7,422, invalidation 7,181.", zrodlo: 0 },
    nasdaq: { kurs: 27874, zmiana: 0.17, tydzien: 7.41, notka: "Trading Economics, po sesji. Szkic wzrostowy: cel 28 296, unieważnienie 27 246.", notka_en: "Trading Economics, after the session. Bullish draft: target 28,296, invalidation 27,246.", zrodlo: 0 },
    xauusd: { kurs: 3620, zmiana: -1.02, tydzien: -1.24, notka: "Trading Economics. Szkic spadkowy: cel 3 614 (cena blisko), unieważnienie 3 712.", notka_en: "Trading Economics. Bearish draft: target 3,614 (price close to it), invalidation 3,712.", zrodlo: 1 },
    eurusd: { kurs: 1.0695, zmiana: 0.28, tydzien: -0.43, notka: "Szkic wzrostowy: cel 1,0778, unieważnienie 1,0662.", notka_en: "Bullish draft: target 1.0778, invalidation 1.0662.", zrodlo: 2 },
    gbpusd: { kurs: 1.277, zmiana: -0.01, tydzien: -0.59, notka: "Szkic wzrostowy: cel 1,2927, unieważnienie 1,2711.", notka_en: "Bullish draft: target 1.2927, invalidation 1.2711.", zrodlo: 2 },
    usdjpy: { kurs: 161.73, zmiana: -0.03, tydzien: -0.06, notka: "Szkic wzrostowy: cel 163,73, unieważnienie 160,13.", notka_en: "Bullish draft: target 163.73, invalidation 160.13.", zrodlo: 2 },
    xagusd: { kurs: 42.06, zmiana: -1.93, tydzien: 0.31, notka: "Szkic spadkowy: cel 41,08, unieważnienie 43,88.", notka_en: "Bearish draft: target 41.08, invalidation 43.88.", zrodlo: 1 },
    usdpln: { kurs: 4.1464, zmiana: 0.0, tydzien: -0.16, notka: "Piątkowe zamknięcie (CNBC). Szkic spadkowy: cel 4,1352, unieważnienie 4,1923.", notka_en: "Friday's close (CNBC). Bearish draft: target 4.1352, invalidation 4.1923.", zrodlo: 5 },
    wti: { kurs: 81.71, zmiana: 0.57, tydzien: 5.41, notka: "Trading Economics (CFD). Szkic wzrostowy: cel 83,34, unieważnienie 80,13.", notka_en: "Trading Economics (CFD). Bullish draft: target 83.34, invalidation 80.13.", zrodlo: 3 },
    dax: { kurs: 25781, zmiana: 1.24, tydzien: 1.67, notka: "Zamknięcie według Trading Economics (notowania rozbieżne). Szkic wzrostowy: cel 25 952, unieważnienie 25 156.", notka_en: "Close according to Trading Economics (quotes diverge). Bullish draft: target 25,952, invalidation 25,156.", zrodlo: 8 },
    btcusd: { kurs: 44888, zmiana: -3.26, tydzien: -1.78, notka: "Gemini. Szkic spadkowy: cel 43 774, unieważnienie 47 438.", notka_en: "Gemini. Bearish draft: target 43,774, invalidation 47,438.", zrodlo: 6 }
  },
  kalendarz: [

  ],
  zrodla: [
    { nazwa: "Trading Economics: giełda w USA (17 gru 2026, wieczór)", nazwa_en: "Trading Economics: US stock market (17 Dec 2026, evening)", url: "https://tradingeconomics.com/united-states/stock-market" },
    { nazwa: "Trading Economics: złoto i srebro (21 gru 2026)", nazwa_en: "Trading Economics: gold and silver (21 Dec 2026)", url: "https://tradingeconomics.com/commodity/gold" },
    { nazwa: "Trading Economics: dolar amerykański (17 gru 2026, wieczór)", nazwa_en: "Trading Economics: US dollar (17 Dec 2026, evening)", url: "https://tradingeconomics.com/united-states/currency" },
    { nazwa: "Trading Economics: ropa naftowa, złoto i srebro (17 gru 2026, wieczór)", nazwa_en: "Trading Economics: crude oil, gold and silver (17 Dec 2026, evening)", url: "https://tradingeconomics.com/commodity/crude-oil" },
    { nazwa: "Trading Economics: stopy procentowe w Japonii (kalendarz)", nazwa_en: "Trading Economics: Japan interest rate (calendar)", url: "https://tradingeconomics.com/japan/interest-rate" },
    { nazwa: "CNBC: zamknięcia USD/PLN i DAX", nazwa_en: "CNBC: USD/PLN and DAX closes", url: "https://www.cnbc.com/quotes/PLN=" },
    { nazwa: "Gemini: notowanie BTC/USD (17 gru 2026)", nazwa_en: "Gemini: BTC/USD quote (17 Dec 2026)", url: "https://www.gemini.com/prices/bitcoin" },
    { nazwa: "Trading Economics: stopy procentowe w Chinach (LPR, 21 gru 2026)", nazwa_en: "Trading Economics: China interest rate (LPR, 21 Dec 2026)", url: "https://tradingeconomics.com/china/interest-rate" },
    { nazwa: "Trading Economics: DAX (17 gru 2026)", nazwa_en: "Trading Economics: DAX (17 Dec 2026)", url: "https://tradingeconomics.com/germany/stock-market" },
    { nazwa: "Trading Economics: giełda w Japonii (17 gru 2026)", nazwa_en: "Trading Economics: Japan stock market (17 Dec 2026)", url: "https://tradingeconomics.com/japan/stock-market" }
  ]
};
