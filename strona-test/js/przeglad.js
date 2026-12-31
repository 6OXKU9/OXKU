// PRZEGLĄD RYNKU AI. Plik nadpisywany przez Claude przy każdej aktualizacji.
// Każda liczba ma źródło. Gdy dana nie została potwierdzona w źródle, pole zostaje puste (null) i strona pokazuje „brak danych”.
window.PRZEGLAD = {
  aktualizacja: "2026-12-31T07:58:00+01:00",
  stanNa_en: "Thursday, 31 Dec 2026 (morning, the last day of the year)",
  stanNa: "czwartek, 31 gru 2026 (rano, ostatni dzień roku)",
  naglowek_en: "The last day of the year, with many exchanges closed. The dollar above 107, a 22-month high. WTI +4% to around $79.4 on reports of possible US strikes on Iran, silver +4%, gold +1.3%. Bitcoin above $51,000. China's manufacturing PMI at 49.5.",
  naglowek: "Ostatni dzień roku, wiele giełd zamkniętych. Dolar powyżej 107, najwyżej od 22 miesięcy. Ropa WTI +4% do około 79,4 USD na doniesieniach o możliwych atakach USA na Iran, srebro +4%, złoto +1,3%. Bitcoin powyżej 51 000 USD. PMI przemysłu w Chinach 49,5.",
  punkty: [
    "Indeks dolara przekroczył 107, najwyżej od 22 miesięcy, po jastrzębim protokole Fed; dolar zmierza po największy roczny wzrost od 2015 roku. EUR/USD 1,0594, GBP/USD 1,2698, USD/JPY 162,4 (Trading Economics).",
    "Ropa WTI odbija o blisko 4% do około 79,4 USD, kończąc pięć sesji spadków, po doniesieniach, że Trump rozważa nowe ataki na Iran, oraz po atakach Huti na saudyjskie instalacje. Wzrost zapasów w USA o 5 mln baryłek ogranicza zwyżkę.",
    "Złoto +1,3% do około 3 569 USD, ale zmierza po największy roczny spadek od 2013 roku; srebro +4,2% do 42,13. Bitcoin około 51 100 USD (Gemini). PMI przemysłu w Chinach (NBS) 49,5 wobec 49,4, trzeci miesiąc poniżej 50.",
    "Rozliczenia: trafiły szkice bitcoina (51 656,6 powyżej celu 50 681,3), ropy (zamknięcie 76,36 pod celem 76,78), srebra (40,24 pod 40,69) i USD/PLN (4,1953 nad 4,1923); nietrafiony jest wzrostowy szkic GBP/USD (zamknięcie 1,2701 pod 1,2711). Dodano nowe szkice: wzrostowy bitcoina oraz spadkowe ropy i srebra.",
    "Dla USD/PLN, GBP/USD, EUR/USD i USD/JPY nowych szkiców nie dodano, bo kursy są na skraju półrocznego zakresu danych i po jednej stronie brakuje poziomu ze źródeł. Giełda we Frankfurcie jest dziś zamknięta, a w USA sesja odbywa się normalnie."
  ],
  punkty_en: [
    "The dollar index rose above 107, a 22-month high, after the hawkish Fed minutes; the dollar is heading for its biggest annual gain since 2015. EUR/USD 1.0594, GBP/USD 1.2698, USD/JPY 162.4 (Trading Economics).",
    "WTI crude is rebounding nearly 4% to around $79.4, ending five sessions of losses, on reports that Trump is weighing new strikes on Iran and after Houthi attacks on Saudi facilities. A 5 million-barrel rise in US stocks limits the gain.",
    "Gold +1.3% to around $3,569, but heading for its biggest annual fall since 2013; silver +4.2% to 42.13. Bitcoin around $51,100 (Gemini). China's NBS manufacturing PMI at 49.5 vs 49.4, a third month below 50.",
    "Settlements: the bitcoin (51,656.6 above the 50,681.3 target), oil (close 76.36 below the 76.78 target), silver (40.24 below 40.69) and USD/PLN (4.1953 above 4.1923) drafts were hits; the bullish GBP/USD draft missed (close 1.2701 below 1.2711). New drafts were added: bullish bitcoin and bearish oil and silver.",
    "No new USD/PLN, GBP/USD, EUR/USD or USD/JPY drafts were added, because the rates are at the edge of the six-month data range and one side lacks a sourced level. The Frankfurt exchange is closed today, while the US session runs as normal."
  ],
  instrumenty: {
    sp500: { kurs: 7331.44, zmiana: 0.0, tydzien: -1.34, notka: "Środowe zamknięcie (CNBC). Szkic wzrostowy: cel 7 516, unieważnienie 7 302.", notka_en: "Wednesday's close (CNBC). Bullish draft: target 7,516, invalidation 7,302.", zrodlo: 5 },
    nasdaq: { kurs: 27555.2, zmiana: 0.0, tydzien: -1.6, notka: "Środowe zamknięcie (CNBC). Szkic wzrostowy: cel 28 296, unieważnienie 27 246.", notka_en: "Wednesday's close (CNBC). Bullish draft: target 28,296, invalidation 27,246.", zrodlo: 5 },
    xauusd: { kurs: 3569.43, zmiana: 1.26, tydzien: -1.84, notka: "Trading Economics, rano. Szkic spadkowy: cel 3 503, unieważnienie 3 623.", notka_en: "Trading Economics, morning. Bearish draft: target 3,503, invalidation 3,623.", zrodlo: 1 },
    eurusd: { kurs: 1.0594, zmiana: -0.04, tydzien: -1.02, notka: "Trading Economics. Brak szkicu (brak poziomu wsparcia ze źródeł).", notka_en: "Trading Economics. No draft (no sourced support level).", zrodlo: 2 },
    gbpusd: { kurs: 1.2698, zmiana: -0.02, tydzien: -0.72, notka: "Trading Economics. Szkic wzrostowy nietrafiony; nowego brak (brak poziomu wsparcia ze źródeł).", notka_en: "Trading Economics. Bullish draft missed; no new one (no sourced support level).", zrodlo: 2 },
    usdjpy: { kurs: 162.39, zmiana: -0.03, tydzien: 0.28, notka: "Trading Economics. Brak szkicu (brak poziomu oporu ze źródeł).", notka_en: "Trading Economics. No draft (no sourced resistance level).", zrodlo: 2 },
    xagusd: { kurs: 42.13, zmiana: 4.17, tydzien: -0.76, notka: "Trading Economics. Nowy szkic spadkowy: cel 38,18, unieważnienie 42,315.", notka_en: "Trading Economics. New bearish draft: target 38.18, invalidation 42.315.", zrodlo: 1 },
    usdpln: { kurs: 4.1918, zmiana: 0.0, tydzien: 1.54, notka: "Środowe zamknięcie (CNBC). Szkic wzrostowy trafił; nowego brak (brak poziomu oporu ze źródeł).", notka_en: "Wednesday's close (CNBC). Bullish draft hit; no new one (no sourced resistance level).", zrodlo: 5 },
    wti: { kurs: 79.32, zmiana: 3.88, tydzien: -1.99, notka: "Trading Economics (CFD). Nowy szkic spadkowy: cel 75,57, unieważnienie 81,18.", notka_en: "Trading Economics (CFD). New bearish draft: target 75.57, invalidation 81.18.", zrodlo: 3 },
    dax: { kurs: 26585.1, zmiana: 0.0, tydzien: 1.06, notka: "Środowe zamknięcie (CNBC). Szkic wzrostowy: cel 26 797, unieważnienie 26 116. Dziś giełda zamknięta.", notka_en: "Wednesday's close (CNBC). Bullish draft: target 26,797, invalidation 26,116. The exchange is closed today.", zrodlo: 5 },
    btcusd: { kurs: 51100, zmiana: 2.3, tydzien: 3.9, notka: "Gemini. Nowy szkic wzrostowy: cel 53 528, unieważnienie 49 054.", notka_en: "Gemini. New bullish draft: target 53,528, invalidation 49,054.", zrodlo: 6 }
  },
  kalendarz: [

  ],
  zrodla: [
    { nazwa: "Trading Economics: giełda w USA (30 gru 2026, wieczór)", nazwa_en: "Trading Economics: US stock market (30 Dec 2026, evening)", url: "https://tradingeconomics.com/united-states/stock-market" },
    { nazwa: "Trading Economics: złoto i srebro (31 gru 2026)", nazwa_en: "Trading Economics: gold and silver (31 Dec 2026)", url: "https://tradingeconomics.com/commodity/gold" },
    { nazwa: "Trading Economics: dolar amerykański (31 gru 2026)", nazwa_en: "Trading Economics: US dollar (31 Dec 2026)", url: "https://tradingeconomics.com/united-states/currency" },
    { nazwa: "Trading Economics: ropa naftowa (31 gru 2026)", nazwa_en: "Trading Economics: crude oil (31 Dec 2026)", url: "https://tradingeconomics.com/commodity/crude-oil" },
    { nazwa: "Trading Economics: euro (30 gru 2026)", nazwa_en: "Trading Economics: euro (30 Dec 2026)", url: "https://tradingeconomics.com/euro-area/currency" },
    { nazwa: "CNBC: zamknięcia dzienne instrumentów (m.in. USD/PLN, DAX, waluty i surowce)", nazwa_en: "CNBC: daily closes of the instruments (incl. USD/PLN, DAX, currencies and commodities)", url: "https://www.cnbc.com/quotes/PLN=" },
    { nazwa: "Gemini: notowanie BTC/USD (17 gru 2026)", nazwa_en: "Gemini: BTC/USD quote (17 Dec 2026)", url: "https://www.gemini.com/prices/bitcoin" },
    { nazwa: "Trading Economics: dolar amerykański i rozejm handlowy USA–Chiny (24 gru 2026)", nazwa_en: "Trading Economics: US dollar and the US-China trade truce (24 Dec 2026)", url: "https://tradingeconomics.com/united-states/currency" },
    { nazwa: "Trading Economics: giełda w Niemczech (30 gru 2026, wieczór)", nazwa_en: "Trading Economics: Germany stock market (30 Dec 2026, evening)", url: "https://tradingeconomics.com/germany/stock-market" },
    { nazwa: "Trading Economics: PMI przemysłu w Chinach (31 gru 2026)", nazwa_en: "Trading Economics: China manufacturing PMI (31 Dec 2026)", url: "https://tradingeconomics.com/china/business-confidence" }
  ]
};
