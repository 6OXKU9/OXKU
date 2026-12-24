// PRZEGLĄD RYNKU AI. Plik nadpisywany przez Claude przy każdej aktualizacji.
// Każda liczba ma źródło. Gdy dana nie została potwierdzona w źródle, pole zostaje puste (null) i strona pokazuje „brak danych”.
window.PRZEGLAD = {
  aktualizacja: "2026-12-24T13:58:00+01:00",
  stanNa_en: "Thursday, 24 Dec 2026 (afternoon; Christmas Eve, German exchanges closed)",
  stanNa: "czwartek, 24 gru 2026 (po południu; Wigilia, giełdy w Niemczech zamknięte)",
  naglowek_en: "A quiet Christmas Eve: US futures rise after Wednesday's gains, and Wall Street will close early. The dollar -0.1% to 106.2, WTI crude around $80.7, gold +0.4% to around $3,638. Bitcoin around $48,400.",
  naglowek: "Spokojna Wigilia: kontrakty w USA rosną po środowych wzrostach, a sesja na Wall Street zakończy się wcześniej. Dolar -0,1% do 106,2, ropa WTI około 80,7 USD, złoto +0,4% do około 3 638 USD. Bitcoin około 48 400 USD.",
  punkty: [
    "Kontrakty na indeksy w USA rosną po środowym wzroście Wall Street; giełdy w USA zamkną się dziś wcześniej, w piątek będą nieczynne, a otworzą się w poniedziałek (Trading Economics). Giełdy w Niemczech są zamknięte do 28 grudnia.",
    "Indeks dolara spadł o około 0,1% do 106,2, ale pozostaje blisko najwyżej od lutego 2025 r.; rynek wycenia około 85% szans na styczniową podwyżkę stóp Fed. EUR/USD 1,0694, GBP/USD 1,2783, USD/JPY 161,9.",
    "Ropa WTI około 80,7 USD (-0,7%), drugi dzień spadków po wstrzymaniu przez USA dalszych działań wobec Iranu i wzroście zapasów. Złoto +0,4% do około 3 638 USD, srebro +0,9% do 42,46.",
    "Bitcoin zyskuje do około 48 400 USD (Gemini), zbliżając się do celu szkicu wzrostowego (48 721).",
    "Żaden otwarty szkic nie został dziś wyraźnie rozstrzygnięty; ropa WTI jest pod poziomem unieważnienia swojego szkicu (81,01), ale liczy się zamknięcie dnia. Dziś brak ważnych danych w kalendarzu. Notowania z Trading Economics są przybliżone (CFD)."
  ],
  punkty_en: [
    "US index futures rise after Wednesday's Wall Street gains; US exchanges close early today, are shut on Friday and reopen on Monday (Trading Economics). German exchanges are closed until 28 December.",
    "The dollar index fell about 0.1% to 106.2 but stays near its highest since February 2025; markets price about an 85% chance of a January Fed hike. EUR/USD 1.0694, GBP/USD 1.2783, USD/JPY 161.9.",
    "WTI crude around $80.7 (-0.7%), a second day of losses as the US held off further action against Iran and stocks rose. Gold +0.4% to around $3,638, silver +0.9% to 42.46.",
    "Bitcoin gains to around $48,400 (Gemini), approaching the target of its bullish draft (48,721).",
    "No open draft was clearly decided today; WTI crude is below the invalidation level of its draft (81.01), but only the daily close counts. No major data today. Trading Economics quotes are approximate (CFD)."
  ],
  instrumenty: {
    sp500: { kurs: 7378.44, zmiana: 0.0, tydzien: 2.53, notka: "Środowe zamknięcie (CNBC). Szkic wzrostowy: cel 7 422, unieważnienie 7 181.", notka_en: "Wednesday's close (CNBC). Bullish draft: target 7,422, invalidation 7,181.", zrodlo: 0 },
    nasdaq: { kurs: 27865, zmiana: 0.0, tydzien: 1.67, notka: "Środowe zamknięcie (CNBC). Szkic wzrostowy: cel 28 296, unieważnienie 27 246.", notka_en: "Wednesday's close (CNBC). Bullish draft: target 28,296, invalidation 27,246.", zrodlo: 0 },
    xauusd: { kurs: 3638.1, zmiana: 0.35, tydzien: -1.5, notka: "Trading Economics. Szkic spadkowy: cel 3 563, unieważnienie 3 688.", notka_en: "Trading Economics. Bearish draft: target 3,563, invalidation 3,688.", zrodlo: 1 },
    eurusd: { kurs: 1.0694, zmiana: 0.19, tydzien: -0.27, notka: "Szkic wzrostowy: cel 1,0778, unieważnienie 1,0662.", notka_en: "Bullish draft: target 1.0778, invalidation 1.0662.", zrodlo: 2 },
    gbpusd: { kurs: 1.2783, zmiana: 0.26, tydzien: -0.02, notka: "Szkic wzrostowy: cel 1,2927, unieważnienie 1,2711.", notka_en: "Bullish draft: target 1.2927, invalidation 1.2711.", zrodlo: 2 },
    usdjpy: { kurs: 161.94, zmiana: 0.07, tydzien: 0.27, notka: "Szkic wzrostowy: cel 163,73, unieważnienie 160,13.", notka_en: "Bullish draft: target 163.73, invalidation 160.13.", zrodlo: 2 },
    xagusd: { kurs: 42.46, zmiana: 0.85, tydzien: -2.07, notka: "Trading Economics. Nowy szkic spadkowy: cel 40,69, unieważnienie 43,24.", notka_en: "Trading Economics. New bearish draft: target 40.69, invalidation 43.24.", zrodlo: 1 },
    usdpln: { kurs: 4.1488, zmiana: 0.0, tydzien: 0.12, notka: "Środowe zamknięcie (CNBC). Szkic wzrostowy: cel 4,1923, unieważnienie 4,0702.", notka_en: "Wednesday's close (CNBC). Bullish draft: target 4.1923, invalidation 4.0702.", zrodlo: 5 },
    wti: { kurs: 80.7, zmiana: -0.73, tydzien: -0.99, notka: "Trading Economics (CFD). Szkic wzrostowy: cel 85,95, unieważnienie 81,01 (cena pod nim).", notka_en: "Trading Economics (CFD). Bullish draft: target 85.95, invalidation 81.01 (price below it).", zrodlo: 3 },
    dax: { kurs: 26305.6, zmiana: 0.0, tydzien: 4.49, notka: "Środowe zamknięcie (CNBC); giełda zamknięta do 28 grudnia. Szkic wzrostowy: cel 26 441, unieważnienie 25 620.", notka_en: "Wednesday's close (CNBC); the exchange is closed until 28 December. Bullish draft: target 26,441, invalidation 25,620.", zrodlo: 8 },
    btcusd: { kurs: 48383, zmiana: 2.94, tydzien: 8.07, notka: "Gemini. Szkic wzrostowy: cel 48 721 (cena blisko), unieważnienie 46 626.", notka_en: "Gemini. Bullish draft: target 48,721 (price close to it), invalidation 46,626.", zrodlo: 6 }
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
