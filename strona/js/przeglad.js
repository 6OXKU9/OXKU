// PRZEGLĄD RYNKU AI. Plik nadpisywany przez Claude przy każdej aktualizacji.
// Każda liczba ma źródło. Gdy dana nie została potwierdzona w źródle, pole zostaje puste (null) i strona pokazuje „brak danych”.
window.PRZEGLAD = {
  aktualizacja: "2026-12-22T07:58:00+01:00",
  stanNa_en: "Tuesday, 22 Dec 2026 (morning, before the European session)",
  stanNa: "wtorek, 22 gru 2026 (rano, przed sesją w Europie)",
  naglowek_en: "The Nikkei -0.6% to around 61,000, ending a three-day winning streak, after the US Congress approved limits on China's access to AI chips. Gold falls for a third session, to around $3,600. The dollar is near its highest since February 2025. On Wednesday at 14:30 Warsaw time, the final US GDP and PCE inflation.",
  naglowek: "Nikkei -0,6% do około 61 000 pkt, koniec trzydniowej serii wzrostów, po przyjęciu przez Kongres USA ograniczeń dostępu Chin do chipów AI. Złoto trzecią sesję traci, do około 3 600 USD. Dolar blisko najwyżej od lutego 2025 r. W środę o 14:30 finalny PKB i inflacja PCE w USA.",
  punkty: [
    "Nikkei 225 spadł o około 0,6% do około 61 000 pkt, kończąc trzydniową serię wzrostów. Kongres USA przyjął ograniczenia dostępu Chin do zaawansowanych chipów AI i sprzętu do ich produkcji (ustawa czeka na podpis prezydenta); Tokyo Electron stracił 3,1%, Advantest 3,8% (Trading Economics).",
    "Indeks dolara wzrósł o około 0,1% do 106,2–106,3, blisko najwyższego poziomu od lutego 2025 r.; rynek wycenia około 85% szans na styczniową podwyżkę stóp Fed. EUR/USD 1,0684, GBP/USD 1,2757, USD/JPY 161,6.",
    "Złoto spada trzecią sesję z rzędu, o około 0,6% do około 3 597–3 610 USD, przy rosnących rentownościach obligacji USA. Srebro -1,3% do 41,52.",
    "Ropa WTI około 81,4 USD (-0,4%), utrzymuje większość ostatnich wzrostów przy atakach na statki na Bliskim Wschodzie. Bitcoin około 44 700 USD (Gemini).",
    "Rozliczenia szkiców: trafione złoto i USD/PLN (oba spadkowe). Dodano nowe szkice: spadkowy dla złota i wzrostowy dla USD/PLN. Świeca ropy WTI z 21 grudnia jeszcze nie dotarła, więc jej szkic pozostaje otwarty. Dziś bez ważnych danych w kalendarzu; jutro o 14:30 finalny PKB za III kwartał i bazowa inflacja PCE w USA. Notowania z Trading Economics są przybliżone (CFD)."
  ],
  punkty_en: [
    "The Nikkei 225 fell about 0.6% to around 61,000, ending a three-day winning streak. The US Congress approved limits on China's access to advanced AI chips and chipmaking equipment (the bill awaits the president's signature); Tokyo Electron fell 3.1%, Advantest 3.8% (Trading Economics).",
    "The dollar index rose about 0.1% to 106.2–106.3, near its highest since February 2025; markets price about an 85% chance of a January Fed hike. EUR/USD 1.0684, GBP/USD 1.2757, USD/JPY 161.6.",
    "Gold falls for a third straight session, about 0.6% to around $3,597–3,610, as US Treasury yields rise. Silver -1.3% to 41.52.",
    "WTI crude around $81.4 (-0.4%), holding most of its recent gains amid attacks on ships in the Middle East. Bitcoin around $44,700 (Gemini).",
    "Draft settlements: hits for gold and USD/PLN (both bearish). New drafts were added: bearish for gold and bullish for USD/PLN. WTI crude's 21 December candle has not arrived yet, so its draft stays open. No major data today; tomorrow at 14:30 Warsaw time, the final Q3 GDP and core PCE inflation in the US. Trading Economics quotes are approximate (CFD)."
  ],
  instrumenty: {
    sp500: { kurs: 7349.16, zmiana: 0.0, tydzien: 6.61, notka: "Poniedziałkowe zamknięcie (CNBC). Szkic wzrostowy: cel 7 422, unieważnienie 7 181.", notka_en: "Monday's close (CNBC). Bullish draft: target 7,422, invalidation 7,181.", zrodlo: 0 },
    nasdaq: { kurs: 27897.9, zmiana: 0.0, tydzien: 8.43, notka: "Poniedziałkowe zamknięcie (CNBC). Szkic wzrostowy: cel 28 296, unieważnienie 27 246.", notka_en: "Monday's close (CNBC). Bullish draft: target 28,296, invalidation 27,246.", zrodlo: 0 },
    xauusd: { kurs: 3596.8, zmiana: -0.6, tydzien: -2.87, notka: "Trading Economics, rano. Nowy szkic spadkowy: cel 3 571, unieważnienie 3 688.", notka_en: "Trading Economics, morning. New bearish draft: target 3,571, invalidation 3,688.", zrodlo: 1 },
    eurusd: { kurs: 1.0684, zmiana: -0.12, tydzien: -0.72, notka: "Szkic wzrostowy: cel 1,0778, unieważnienie 1,0662.", notka_en: "Bullish draft: target 1.0778, invalidation 1.0662.", zrodlo: 2 },
    gbpusd: { kurs: 1.2757, zmiana: -0.11, tydzien: -0.66, notka: "Szkic wzrostowy: cel 1,2927, unieważnienie 1,2711.", notka_en: "Bullish draft: target 1.2927, invalidation 1.2711.", zrodlo: 2 },
    usdjpy: { kurs: 161.58, zmiana: -0.04, tydzien: -0.14, notka: "Szkic wzrostowy: cel 163,73, unieważnienie 160,13.", notka_en: "Bullish draft: target 163.73, invalidation 160.13.", zrodlo: 2 },
    xagusd: { kurs: 41.52, zmiana: -1.31, tydzien: -2.92, notka: "Szkic spadkowy: cel 41,08, unieważnienie 43,88.", notka_en: "Bearish draft: target 41.08, invalidation 43.88.", zrodlo: 1 },
    usdpln: { kurs: 4.1342, zmiana: 0.0, tydzien: -0.17, notka: "Poniedziałkowe zamknięcie (CNBC). Nowy szkic wzrostowy: cel 4,1923, unieważnienie 4,0702.", notka_en: "Monday's close (CNBC). New bullish draft: target 4.1923, invalidation 4.0702.", zrodlo: 5 },
    wti: { kurs: 81.36, zmiana: 0.14, tydzien: 6.94, notka: "Trading Economics (CFD). Szkic wzrostowy: cel 83,34, unieważnienie 80,13.", notka_en: "Trading Economics (CFD). Bullish draft: target 83.34, invalidation 80.13.", zrodlo: 3 },
    dax: { kurs: 25787, zmiana: 0.0, tydzien: 2.57, notka: "Poniedziałkowe zamknięcie (CNBC). Szkic wzrostowy: cel 25 952, unieważnienie 25 156.", notka_en: "Monday's close (CNBC). Bullish draft: target 25,952, invalidation 25,156.", zrodlo: 8 },
    btcusd: { kurs: 44720, zmiana: -0.61, tydzien: 1.09, notka: "Gemini. Szkic spadkowy: cel 43 774, unieważnienie 47 438.", notka_en: "Gemini. Bearish draft: target 43,774, invalidation 47,438.", zrodlo: 6 }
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
    { nazwa: "Trading Economics: giełda w Japonii (22 gru 2026)", nazwa_en: "Trading Economics: Japan stock market (22 Dec 2026)", url: "https://tradingeconomics.com/japan/stock-market" }
  ]
};
