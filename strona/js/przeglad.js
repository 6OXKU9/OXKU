// PRZEGLĄD RYNKU AI. Plik nadpisywany przez Claude przy każdej aktualizacji.
// Każda liczba ma źródło. Gdy dana nie została potwierdzona w źródle, pole zostaje puste (null) i strona pokazuje „brak danych”.
window.PRZEGLAD = {
  aktualizacja: "2026-12-24T07:58:00+01:00",
  stanNa_en: "Thursday, 24 Dec 2026 (morning; Christmas Eve, German exchanges closed)",
  stanNa: "czwartek, 24 gru 2026 (rano; Wigilia, giełdy w Niemczech zamknięte)",
  naglowek_en: "The Nikkei +0.8% to around 60,700 after the US-China trade truce was extended by six months. The dollar -0.1%, WTI crude -0.7% to around $80.7. On Christmas Eve the US session is shortened and German exchanges are closed until 28 December.",
  naglowek: "Nikkei +0,8% do około 60 700 pkt po przedłużeniu rozejmu handlowego USA i Chin o pół roku. Dolar -0,1%, ropa WTI -0,7% do około 80,7 USD. W Wigilię sesja w USA skrócona, giełdy w Niemczech zamknięte do 28 grudnia.",
  punkty: [
    "Nikkei 225 wzrósł o około 0,8% do około 60 700 pkt, kończąc dwie sesje spadków. Wspierało go przedłużenie rozejmu handlowego USA i Chin o sześć miesięcy, do 10 lipca 2027 r.; Nissan zyskał ponad 10% na doniesieniach o wznowieniu rozmów o fuzji z Hondą (Trading Economics).",
    "Indeks dolara spadł o około 0,1% do 106,2, ale pozostaje blisko najwyżej od lutego 2025 r.; rynek wycenia około 85% szans na styczniową podwyżkę stóp Fed. EUR/USD 1,0685, GBP/USD 1,2767, USD/JPY 161,9.",
    "Ropa WTI traci drugi dzień, o około 0,7% do 80,7 USD, po wstrzymaniu przez USA dalszych działań wobec Iranu i wzroście zapasów; w pobliżu Basry drony miały trafić trzy tankowce. Notowania złota są rozbieżne (około 3 610–3 657 USD), srebro około 42,5. Bitcoin około 47 700 USD (Gemini).",
    "Rozliczenie: szkic spadkowy srebra trafił (23 grudnia cena dotknęła 40,69). Dodano nowy szkic spadkowy dla srebra. Ropa WTI dotknęła w środę poziomu 81,01, ale zamknęła się nad nim, więc jej szkic pozostaje otwarty.",
    "Dziś i jutro brak ważnych danych w kalendarzu; giełdy w USA zamkną się wcześniej, a 25 grudnia będą nieczynne. Notowania z Trading Economics są przybliżone (CFD)."
  ],
  punkty_en: [
    "The Nikkei 225 rose about 0.8% to around 60,700, ending two sessions of losses. The six-month extension of the US-China trade truce, to 10 July 2027, supported it; Nissan gained over 10% on reports of revived merger talks with Honda (Trading Economics).",
    "The dollar index fell about 0.1% to 106.2 but stays near its highest since February 2025; markets price about an 85% chance of a January Fed hike. EUR/USD 1.0685, GBP/USD 1.2767, USD/JPY 161.9.",
    "WTI crude falls for a second day, about 0.7% to $80.7, as the US held off further action against Iran and stocks rose; drones reportedly hit three tankers near Basra. Gold quotes diverge (around $3,610–3,657), silver around 42.5. Bitcoin around $47,700 (Gemini).",
    "Settlement: the bearish silver draft was a hit (on 23 December the price touched 40.69). A new bearish silver draft was added. WTI crude touched 81.01 on Wednesday but closed above it, so its draft stays open.",
    "No major data today or tomorrow; US exchanges close early today and are shut on 25 December. Trading Economics quotes are approximate (CFD)."
  ],
  instrumenty: {
    sp500: { kurs: 7378.44, zmiana: 0.0, tydzien: 2.53, notka: "Środowe zamknięcie (CNBC). Szkic wzrostowy: cel 7 422, unieważnienie 7 181.", notka_en: "Wednesday's close (CNBC). Bullish draft: target 7,422, invalidation 7,181.", zrodlo: 0 },
    nasdaq: { kurs: 27865, zmiana: 0.0, tydzien: 1.67, notka: "Środowe zamknięcie (CNBC). Szkic wzrostowy: cel 28 296, unieważnienie 27 246.", notka_en: "Wednesday's close (CNBC). Bullish draft: target 28,296, invalidation 27,246.", zrodlo: 0 },
    xauusd: { kurs: 3625.54, zmiana: 0.0, tydzien: -1.85, notka: "Środowe zamknięcie (CNBC); notowania rano rozbieżne. Szkic spadkowy: cel 3 563, unieważnienie 3 688.", notka_en: "Wednesday's close (CNBC); morning quotes diverge. Bearish draft: target 3,563, invalidation 3,688.", zrodlo: 1 },
    eurusd: { kurs: 1.0685, zmiana: 0.1, tydzien: -0.35, notka: "Szkic wzrostowy: cel 1,0778, unieważnienie 1,0662.", notka_en: "Bullish draft: target 1.0778, invalidation 1.0662.", zrodlo: 2 },
    gbpusd: { kurs: 1.2767, zmiana: 0.13, tydzien: -0.15, notka: "Szkic wzrostowy: cel 1,2927, unieważnienie 1,2711.", notka_en: "Bullish draft: target 1.2927, invalidation 1.2711.", zrodlo: 2 },
    usdjpy: { kurs: 161.88, zmiana: 0.03, tydzien: 0.23, notka: "Szkic wzrostowy: cel 163,73, unieważnienie 160,13.", notka_en: "Bullish draft: target 163.73, invalidation 160.13.", zrodlo: 2 },
    xagusd: { kurs: 42.51, zmiana: 0.97, tydzien: -1.96, notka: "Trading Economics. Nowy szkic spadkowy: cel 40,69, unieważnienie 43,24.", notka_en: "Trading Economics. New bearish draft: target 40.69, invalidation 43.24.", zrodlo: 1 },
    usdpln: { kurs: 4.1488, zmiana: 0.0, tydzien: 0.12, notka: "Środowe zamknięcie (CNBC). Szkic wzrostowy: cel 4,1923, unieważnienie 4,0702.", notka_en: "Wednesday's close (CNBC). Bullish draft: target 4.1923, invalidation 4.0702.", zrodlo: 5 },
    wti: { kurs: 80.68, zmiana: -0.75, tydzien: -1.02, notka: "Trading Economics (CFD). Szkic wzrostowy: cel 85,95, unieważnienie 81,01 (cena pod nim w ciągu dnia).", notka_en: "Trading Economics (CFD). Bullish draft: target 85.95, invalidation 81.01 (price below it intraday).", zrodlo: 3 },
    dax: { kurs: 26305.6, zmiana: 0.0, tydzien: 4.49, notka: "Środowe zamknięcie (CNBC); giełda zamknięta do 28 grudnia. Szkic wzrostowy: cel 26 441, unieważnienie 25 620.", notka_en: "Wednesday's close (CNBC); the exchange is closed until 28 December. Bullish draft: target 26,441, invalidation 25,620.", zrodlo: 8 },
    btcusd: { kurs: 47743, zmiana: 1.57, tydzien: 6.64, notka: "Gemini. Szkic wzrostowy: cel 48 721, unieważnienie 46 626.", notka_en: "Gemini. Bullish draft: target 48,721, invalidation 46,626.", zrodlo: 6 }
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
    { nazwa: "Trading Economics: dolar amerykański i rozejm handlowy USA–Chiny (24 gru 2026)", nazwa_en: "Trading Economics: US dollar and the US-China trade truce (24 Dec 2026)", url: "https://tradingeconomics.com/united-states/currency" },
    { nazwa: "Trading Economics: DAX (17 gru 2026)", nazwa_en: "Trading Economics: DAX (17 Dec 2026)", url: "https://tradingeconomics.com/germany/stock-market" },
    { nazwa: "Trading Economics: giełda w Japonii (24 gru 2026)", nazwa_en: "Trading Economics: Japan stock market (24 Dec 2026)", url: "https://tradingeconomics.com/japan/stock-market" }
  ]
};
