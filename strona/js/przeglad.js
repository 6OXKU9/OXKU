// PRZEGLĄD RYNKU AI. Plik nadpisywany przez Claude przy każdej aktualizacji.
// Każda liczba ma źródło. Gdy dana nie została potwierdzona w źródle, pole zostaje puste (null) i strona pokazuje „brak danych”.
window.PRZEGLAD = {
  aktualizacja: "2026-12-31T13:58:00+01:00",
  stanNa_en: "Thursday, 31 Dec 2026 (before the US session)",
  stanNa: "czwartek, 31 gru 2026 (przed sesją w USA)",
  naglowek_en: "WTI +5.5% to around $80.5 on reports of possible US strikes on Iran. US futures −0.4% on inflation worries and further Fed hikes. The dollar around 107, its best year since 2015. Gold around $3,553, bitcoin around $51,000.",
  naglowek: "Ropa WTI +5,5% do około 80,5 USD na doniesieniach o możliwych atakach USA na Iran. Kontrakty w USA −0,4% na obawach o inflację i kolejne podwyżki Fed. Dolar około 107, najmocniejszy rok od 2015. Złoto około 3 553 USD, bitcoin około 51 000 USD.",
  punkty: [
    "Ropa WTI rośnie o około 5,5% do około 80,5 USD (w ciągu dnia ponad 81) po doniesieniach, że USA mogą wznowić ataki na Iran; decyzji jeszcze nie ma. Analitycy wciąż oczekują nadwyżki podaży w 2027 (Trading Economics).",
    "Kontrakty na S&P 500 i Nasdaq 100 tracą po 0,4%, na Dow 0,5%, przy obawach o inflację po zwyżce ropy i o kolejne podwyżki stóp Fed. Giełda we Frankfurcie jest dziś zamknięta.",
    "Indeks dolara około 107,1, najwyżej od 22 miesięcy; dolar zmierza po najlepszy rok od 2015. EUR/USD 1,0585, GBP/USD 1,2711, USD/JPY 162,6.",
    "Złoto +0,8% do około 3 553 USD, ale w 2026 traci blisko 18%, najwięcej od 2013 roku. Srebro +3,7% do 41,96. Bitcoin około 51 000 USD (Gemini).",
    "Szkice: kontrakt CFD na S&P 500 jest poniżej poziomu unieważnienia 7 302, ale liczy się zamknięcie dnia; ropa i srebro są pod oporami swoich szkiców (81,18 i 42,315). Rozliczenia zrobi kolejna poranna aktualizacja. Notowania z Trading Economics są przybliżone (CFD)."
  ],
  punkty_en: [
    "WTI crude is up about 5.5% to around $80.5 (above 81 intraday) on reports that the US may resume strikes on Iran; no decision has been made. Analysts still expect a supply surplus in 2027 (Trading Economics).",
    "S&P 500 and Nasdaq 100 futures are down 0.4% each, Dow futures 0.5%, on inflation worries after the oil jump and on further Fed rate hikes. The Frankfurt exchange is closed today.",
    "The dollar index around 107.1, a 22-month high; the dollar is heading for its best year since 2015. EUR/USD 1.0585, GBP/USD 1.2711, USD/JPY 162.6.",
    "Gold +0.8% to around $3,553, but down nearly 18% in 2026, the most since 2013. Silver +3.7% to 41.96. Bitcoin around $51,000 (Gemini).",
    "Drafts: the S&P 500 CFD is below the 7,302 invalidation level, but only the daily close counts; oil and silver are below their drafts' resistance levels (81.18 and 42.315). The next morning update will settle them. Trading Economics quotes are approximate (CFD)."
  ],
  instrumenty: {
    sp500: { kurs: 7291.94, zmiana: -0.54, tydzien: -1.87, notka: "Trading Economics (CFD). Szkic wzrostowy: cel 7 516, unieważnienie 7 302 (zamknięcie dnia).", notka_en: "Trading Economics (CFD). Bullish draft: target 7,516, invalidation 7,302 (daily close).", zrodlo: 0 },
    nasdaq: { kurs: 27387.22, zmiana: -0.61, tydzien: -2.2, notka: "Trading Economics (CFD). Szkic wzrostowy: cel 28 296, unieważnienie 27 246.", notka_en: "Trading Economics (CFD). Bullish draft: target 28,296, invalidation 27,246.", zrodlo: 0 },
    xauusd: { kurs: 3553.18, zmiana: 0.8, tydzien: -2.29, notka: "Trading Economics, w południe. Szkic spadkowy: cel 3 503, unieważnienie 3 623.", notka_en: "Trading Economics, midday. Bearish draft: target 3,503, invalidation 3,623.", zrodlo: 1 },
    eurusd: { kurs: 1.0585, zmiana: -0.12, tydzien: -1.1, notka: "Trading Economics. Brak szkicu (brak poziomu wsparcia ze źródeł).", notka_en: "Trading Economics. No draft (no sourced support level).", zrodlo: 2 },
    gbpusd: { kurs: 1.2711, zmiana: 0.08, tydzien: -0.62, notka: "Trading Economics. Szkic wzrostowy nietrafiony; nowego brak (brak poziomu wsparcia ze źródeł).", notka_en: "Trading Economics. Bullish draft missed; no new one (no sourced support level).", zrodlo: 2 },
    usdjpy: { kurs: 162.56, zmiana: 0.07, tydzien: 0.38, notka: "Trading Economics. Brak szkicu (brak poziomu oporu ze źródeł).", notka_en: "Trading Economics. No draft (no sourced resistance level).", zrodlo: 2 },
    xagusd: { kurs: 41.96, zmiana: 3.75, tydzien: -1.16, notka: "Trading Economics. Nowy szkic spadkowy: cel 38,18, unieważnienie 42,315.", notka_en: "Trading Economics. New bearish draft: target 38.18, invalidation 42.315.", zrodlo: 1 },
    usdpln: { kurs: 4.1918, zmiana: 0.0, tydzien: 1.54, notka: "Środowe zamknięcie (CNBC). Szkic wzrostowy trafił; nowego brak (brak poziomu oporu ze źródeł).", notka_en: "Wednesday's close (CNBC). Bullish draft hit; no new one (no sourced resistance level).", zrodlo: 5 },
    wti: { kurs: 80.53, zmiana: 5.46, tydzien: -0.49, notka: "Trading Economics (CFD). Nowy szkic spadkowy: cel 75,57, unieważnienie 81,18.", notka_en: "Trading Economics (CFD). New bearish draft: target 75.57, invalidation 81.18.", zrodlo: 3 },
    dax: { kurs: 26585.1, zmiana: 0.0, tydzien: 1.06, notka: "Środowe zamknięcie (CNBC). Szkic wzrostowy: cel 26 797, unieważnienie 26 116. Dziś giełda zamknięta.", notka_en: "Wednesday's close (CNBC). Bullish draft: target 26,797, invalidation 26,116. The exchange is closed today.", zrodlo: 5 },
    btcusd: { kurs: 50954, zmiana: 2.01, tydzien: 3.6, notka: "Gemini. Nowy szkic wzrostowy: cel 53 528, unieważnienie 49 054.", notka_en: "Gemini. New bullish draft: target 53,528, invalidation 49,054.", zrodlo: 6 }
  },
  kalendarz: [

  ],
  zrodla: [
    { nazwa: "Trading Economics: giełda w USA (31 gru 2026, południe)", nazwa_en: "Trading Economics: US stock market (31 Dec 2026, midday)", url: "https://tradingeconomics.com/united-states/stock-market" },
    { nazwa: "Trading Economics: złoto i srebro (31 gru 2026, południe)", nazwa_en: "Trading Economics: gold and silver (31 Dec 2026, midday)", url: "https://tradingeconomics.com/commodity/gold" },
    { nazwa: "Trading Economics: dolar amerykański (31 gru 2026, południe)", nazwa_en: "Trading Economics: US dollar (31 Dec 2026, midday)", url: "https://tradingeconomics.com/united-states/currency" },
    { nazwa: "Trading Economics: ropa naftowa (31 gru 2026, południe)", nazwa_en: "Trading Economics: crude oil (31 Dec 2026, midday)", url: "https://tradingeconomics.com/commodity/crude-oil" },
    { nazwa: "Trading Economics: euro (30 gru 2026)", nazwa_en: "Trading Economics: euro (30 Dec 2026)", url: "https://tradingeconomics.com/euro-area/currency" },
    { nazwa: "CNBC: zamknięcia dzienne instrumentów (m.in. USD/PLN, DAX, waluty i surowce)", nazwa_en: "CNBC: daily closes of the instruments (incl. USD/PLN, DAX, currencies and commodities)", url: "https://www.cnbc.com/quotes/PLN=" },
    { nazwa: "Gemini: notowanie BTC/USD (17 gru 2026)", nazwa_en: "Gemini: BTC/USD quote (17 Dec 2026)", url: "https://www.gemini.com/prices/bitcoin" },
    { nazwa: "Trading Economics: dolar amerykański i rozejm handlowy USA–Chiny (24 gru 2026)", nazwa_en: "Trading Economics: US dollar and the US-China trade truce (24 Dec 2026)", url: "https://tradingeconomics.com/united-states/currency" },
    { nazwa: "Trading Economics: giełda w Niemczech (30 gru 2026, wieczór)", nazwa_en: "Trading Economics: Germany stock market (30 Dec 2026, evening)", url: "https://tradingeconomics.com/germany/stock-market" },
    { nazwa: "Trading Economics: PMI przemysłu w Chinach (31 gru 2026)", nazwa_en: "Trading Economics: China manufacturing PMI (31 Dec 2026)", url: "https://tradingeconomics.com/china/business-confidence" }
  ]
};
