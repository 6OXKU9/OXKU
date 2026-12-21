// PRZEGLĄD RYNKU AI. Plik nadpisywany przez Claude przy każdej aktualizacji.
// Każda liczba ma źródło. Gdy dana nie została potwierdzona w źródle, pole zostaje puste (null) i strona pokazuje „brak danych”.
window.PRZEGLAD = {
  aktualizacja: "2026-12-21T13:58:00+01:00",
  stanNa_en: "Monday, 21 Dec 2026 (afternoon, before the US session)",
  stanNa: "poniedziałek, 21 gru 2026 (po południu, przed sesją w USA)",
  naglowek_en: "The DAX +1.4% to around 25,820–25,840, its highest since 9 December, on defence and tech stocks. US futures rise about 0.5%. The dollar eases slightly, gold -0.5%. No major US data today; on Wednesday the final GDP and PCE inflation.",
  naglowek: "DAX +1,4% do około 25 820–25 840 pkt, najwyżej od 9 grudnia, dzięki spółkom zbrojeniowym i technologicznym. Kontrakty w USA rosną o około 0,5%. Dolar lekko słabnie, złoto -0,5%. Dziś bez ważnych danych z USA; w środę finalny PKB i inflacja PCE.",
  punkty: [
    "DAX rośnie według Trading Economics o około 1,4–1,5% do 25 815–25 837 pkt, najwyżej od 9 grudnia. Prowadzą spółki zbrojeniowe i technologiczne: MTU Aero Engines +6% (wśród potencjalnych chętnych na Melrose Industries), rosną Rheinmetall, Airbus i Siemens, Infineon +2% po umowie z Resonac.",
    "Kontrakty na S&P 500, Nasdaq 100 i Dow zyskują po około 0,5%. Przed sesją Alphabet i Oracle rosną o 4%, Meta, Microsoft i Palo Alto o ponad 2%; Texas Instruments i Qualcomm tracą ponad 1% po zaostrzeniu przez Senat kontroli eksportu chipów.",
    "Indeks dolara spadł o około 0,1% do 106,15, ale pozostaje blisko najwyżej od lutego 2025 r. EUR/USD 1,0707 (+0,4%), GBP/USD 1,2786, USD/JPY około 161,6.",
    "Ropa WTI około 81,1 USD (+0,6%) przy napięciach na Bliskim Wschodzie. Złoto -0,5% do około 3 636 USD, srebro -0,6% do 42,65. Bitcoin około 45 100 USD (Gemini).",
    "Żaden otwarty szkic nie został dziś rozstrzygnięty; DAX zbliża się do celu nowego szkicu wzrostowego (25 952). Dziś nie ma ważnych danych z USA; w środę o 14:30 finalny PKB za III kwartał i bazowa inflacja PCE. Notowania z Trading Economics są przybliżone (CFD)."
  ],
  punkty_en: [
    "According to Trading Economics the DAX is up about 1.4–1.5% at 25,815–25,837, its highest since 9 December. Defence and tech stocks lead: MTU Aero Engines +6% (named among potential suitors for Melrose Industries), Rheinmetall, Airbus and Siemens rise, and Infineon +2% after a deal with Resonac.",
    "S&P 500, Nasdaq 100 and Dow futures gain about 0.5% each. Premarket, Alphabet and Oracle rise 4%, Meta, Microsoft and Palo Alto more than 2%; Texas Instruments and Qualcomm fall over 1% after the Senate tightened chip export controls.",
    "The dollar index fell about 0.1% to 106.15 but stays near its highest since February 2025. EUR/USD 1.0707 (+0.4%), GBP/USD 1.2786, USD/JPY around 161.6.",
    "WTI crude around $81.1 (+0.6%) amid Middle East tensions. Gold -0.5% to around $3,636, silver -0.6% to 42.65. Bitcoin around $45,100 (Gemini).",
    "No open draft was decided today; the DAX is approaching the target of its new bullish draft (25,952). There is no major US data today; on Wednesday at 14:30 Warsaw time, the final Q3 GDP and core PCE inflation. Trading Economics quotes are approximate (CFD)."
  ],
  instrumenty: {
    sp500: { kurs: 7301.33, zmiana: 0.0, tydzien: 4.53, notka: "Piątkowe zamknięcie (CNBC); kontrakty około +0,5%. Szkic wzrostowy: cel 7 422, unieważnienie 7 181.", notka_en: "Friday's close (CNBC); futures about +0.5%. Bullish draft: target 7,422, invalidation 7,181.", zrodlo: 0 },
    nasdaq: { kurs: 27826.8, zmiana: 0.0, tydzien: 7.23, notka: "Piątkowe zamknięcie (CNBC); kontrakty około +0,5%. Szkic wzrostowy: cel 28 296, unieważnienie 27 246.", notka_en: "Friday's close (CNBC); futures about +0.5%. Bullish draft: target 28,296, invalidation 27,246.", zrodlo: 0 },
    xauusd: { kurs: 3635.9, zmiana: -0.58, tydzien: -0.81, notka: "Trading Economics. Szkic spadkowy: cel 3 614, unieważnienie 3 712.", notka_en: "Trading Economics. Bearish draft: target 3,614, invalidation 3,712.", zrodlo: 1 },
    eurusd: { kurs: 1.0707, zmiana: 0.39, tydzien: -0.32, notka: "Szkic wzrostowy: cel 1,0778, unieważnienie 1,0662.", notka_en: "Bullish draft: target 1.0778, invalidation 1.0662.", zrodlo: 2 },
    gbpusd: { kurs: 1.2786, zmiana: 0.12, tydzien: -0.47, notka: "Szkic wzrostowy: cel 1,2927, unieważnienie 1,2711.", notka_en: "Bullish draft: target 1.2927, invalidation 1.2711.", zrodlo: 2 },
    usdjpy: { kurs: 161.58, zmiana: -0.12, tydzien: -0.15, notka: "Szkic wzrostowy: cel 163,73, unieważnienie 160,13.", notka_en: "Bullish draft: target 163.73, invalidation 160.13.", zrodlo: 2 },
    xagusd: { kurs: 42.65, zmiana: -0.56, tydzien: 1.71, notka: "Szkic spadkowy: cel 41,08, unieważnienie 43,88.", notka_en: "Bearish draft: target 41.08, invalidation 43.88.", zrodlo: 1 },
    usdpln: { kurs: 4.1464, zmiana: 0.0, tydzien: -0.16, notka: "Piątkowe zamknięcie (CNBC). Szkic spadkowy: cel 4,1352, unieważnienie 4,1923.", notka_en: "Friday's close (CNBC). Bearish draft: target 4.1352, invalidation 4.1923.", zrodlo: 5 },
    wti: { kurs: 81.14, zmiana: -0.14, tydzien: 4.67, notka: "Trading Economics (CFD). Szkic wzrostowy: cel 83,34, unieważnienie 80,13.", notka_en: "Trading Economics (CFD). Bullish draft: target 83.34, invalidation 80.13.", zrodlo: 3 },
    dax: { kurs: 25836.8, zmiana: 1.46, tydzien: 1.89, notka: "Trading Economics, w trakcie sesji. Szkic wzrostowy: cel 25 952 (cena blisko), unieważnienie 25 156.", notka_en: "Trading Economics, intraday. Bullish draft: target 25,952 (price close to it), invalidation 25,156.", zrodlo: 8 },
    btcusd: { kurs: 45074, zmiana: -2.86, tydzien: -1.38, notka: "Gemini. Szkic spadkowy: cel 43 774, unieważnienie 47 438.", notka_en: "Gemini. Bearish draft: target 43,774, invalidation 47,438.", zrodlo: 6 }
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
