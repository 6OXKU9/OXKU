// PRZEGLĄD RYNKU AI. Plik nadpisywany przez Claude przy każdej aktualizacji.
// Każda liczba ma źródło. Gdy dana nie została potwierdzona w źródle, pole zostaje puste (null) i strona pokazuje „brak danych”.
window.PRZEGLAD = {
  aktualizacja: "2026-12-03T07:55:00+01:00",
  stanNa_en: "Thursday, 3 Dec 2026 (before the European session)",
  stanNa: "czwartek, 3 gru 2026 (przed sesją w Europie)",
  naglowek_en: "The Nikkei up for a sixth day as the yen weakens (USD/JPY 161). The dollar near 105, a 21-month high. Silver +2.7% to 45.7, above its 45 target; bitcoin fell below $57,000. The S&P 500 and bitcoin were settled as hits. ISM services at 16:00 today.",
  naglowek: "Nikkei szósty dzień na plusie przy słabnącym jenie (USD/JPY 161). Dolar blisko 105, najwyżej od 21 miesięcy. Srebro +2,7% do 45,7, ponad celem 45; bitcoin spadł poniżej 57 000 USD. Rozliczono S&P 500 i bitcoina jako trafione. Dziś o 16:00 ISM usługi.",
  punkty: [
    "Nikkei rośnie szóstą sesję z rzędu, o około 0,5% powyżej 60 900 pkt, wspierany wyraźnym osłabieniem jena; USD/JPY doszedł do 161.",
    "Według Trading Economics kontrakty w USA są mieszane przy wątpliwościach co do zwrotu z inwestycji w AI: Dow -0,4%, S&P 500 -0,1%, Nasdaq 100 +0,2%. W środę S&P 500 zamknął się na 7 401, a Nasdaq 100 na 27 368 (CNBC). DAX w CFD około 25 810 po środowym wzroście o 1%.",
    "Indeks dolara zbliża się do 105, najwyżej od 21 miesięcy; rynek wycenia około 91% szans na grudniową podwyżkę stóp Fed o 25 pb. EUR/USD 1,0821, GBP/USD 1,2966, USD/JPY 161,00.",
    "Srebro zyskuje 2,7% do 45,7, a złoto około 3 658 USD przed piątkowym raportem z rynku pracy. Ropa WTI 86,9 USD po dwóch wzrostowych sesjach. Bitcoin spadł do około 57 100 USD, najniżej od 21 listopada.",
    "Świece rozliczyły dwa szkice jako trafione: S&P 500 dotarł 1 gru do 7 417,36 (cel 7 415,64), a bitcoin spadł dziś do 56 997,80 (cel 57 208,20). Mamy 112 rozliczonych analiz, 59 trafionych. Nowe szkice: S&P 500 wzrostowo (cel 7 516) i bitcoin spadkowo (55 111). Srebro jest nad celem 45, a GBP/USD tuż nad celem 1,2965; rozliczenie po świecach CNBC. Dziś o 16:00 ISM usługi (poprzednio 54,5), jutro raport z rynku pracy."
  ],
  punkty_en: [
    "The Nikkei rises for a sixth straight session, about 0.5% to above 60,900, helped by a sharp yen depreciation; USD/JPY reached 161.",
    "According to Trading Economics US futures are mixed on doubts about AI returns: Dow -0.4%, S&P 500 -0.1%, Nasdaq 100 +0.2%. On Wednesday the S&P 500 closed at 7,401 and the Nasdaq 100 at 27,368 (CNBC). The DAX around 25,810 in CFD quotes after Wednesday's 1% gain.",
    "The dollar index nears 105, a 21-month high; markets price about a 91% chance of a 25bp Fed hike in December. EUR/USD 1.0821, GBP/USD 1.2966, USD/JPY 161.00.",
    "Silver gains 2.7% to 45.7, and gold is around $3,658 ahead of Friday's jobs report. WTI crude $86.9 after two up sessions. Bitcoin fell to about $57,100, its lowest since 21 November.",
    "The candles settled two drafts as hits: the S&P 500 reached 7,417.36 on 1 Dec (target 7,415.64), and bitcoin fell to 56,997.80 today (target 57,208.20). We have 112 settled analyses, 59 hits. New drafts: S&P 500 bullish (target 7,516) and bitcoin bearish (55,111). Silver is above its 45 target and GBP/USD just above its 1.2965 target; settlement after the CNBC candles. ISM services at 16:00 today (previously 54.5), the jobs report tomorrow."
  ],
  instrumenty: {
    sp500: { kurs: 7394, zmiana: -0.1, tydzien: 2.94, notka: "Środowe zamknięcie (CNBC) skorygowane o ruch kontraktów (-0,1%). Nowy szkic wzrostowy: cel 7 516, unieważnienie 7 305.", notka_en: "Wednesday's close (CNBC) adjusted for the futures move (-0.1%). New bullish draft: target 7,516, invalidation 7,305.", zrodlo: 1 },
    nasdaq: { kurs: 27422, zmiana: 0.2, tydzien: 5.28, notka: "Środowe zamknięcie (CNBC) skorygowane o ruch kontraktów (+0,2%). Szkic wzrostowy: cel 27 749, unieważnienie 26 167.", notka_en: "Wednesday's close (CNBC) adjusted for the futures move (+0.2%). Bullish draft: target 27,749, invalidation 26,167.", zrodlo: 1 },
    xauusd: { kurs: 3657.85, zmiana: -0.08, tydzien: 2.54, notka: "Szkic wzrostowy: cel 3 723, unieważnienie 3 500.", notka_en: "Bullish draft: target 3,723, invalidation 3,500.", zrodlo: 0 },
    eurusd: { kurs: 1.0821, zmiana: -0.15, tydzien: -1.33, notka: "Szkic spadkowy: cel 1,0762, unieważnienie 1,1023.", notka_en: "Bearish draft: target 1.0762, invalidation 1.1023.", zrodlo: 2 },
    gbpusd: { kurs: 1.2966, zmiana: -0.35, tydzien: -1.1, notka: "Tuż nad celem 1,2965 szkicu spadkowego; unieważnienie 1,3144.", notka_en: "Just above the bearish draft's 1.2965 target; invalidation 1.3144.", zrodlo: 2 },
    usdjpy: { kurs: 161.0, zmiana: 0.11, tydzien: 1.1, notka: "Szkic wzrostowy: cel 162,83, unieważnienie 158,40.", notka_en: "Bullish draft: target 162.83, invalidation 158.40.", zrodlo: 2 },
    xagusd: { kurs: 45.73, zmiana: 2.72, tydzien: 5.42, notka: "Powyżej celu 45 szkicu wzrostowego; rozliczenie po świecy CNBC.", notka_en: "Above the bullish draft's 45 target; settlement after the CNBC candle.", zrodlo: 0 },
    usdpln: { kurs: 4.0838, zmiana: 0.0, tydzien: 0.05, notka: "Środowe zamknięcie (CNBC). Szkic spadkowy: cel 4,0114, unieważnienie 4,1127.", notka_en: "Wednesday's close (CNBC). Bearish draft: target 4.0114, invalidation 4.1127.", zrodlo: 5 },
    wti: { kurs: 86.85, zmiana: -0.16, tydzien: 3.79, notka: "Najbliższy kontrakt. Nowy szkic wzrostowy: cel 89,15, unieważnienie 82,28.", notka_en: "Front-month contract. New bullish draft: target 89.15, invalidation 82.28.", zrodlo: 3 },
    dax: { kurs: 25811, zmiana: 0.04, tydzien: 2.36, notka: "CFD przed otwarciem (Trading Economics). Szkic wzrostowy: cel 25 946, unieważnienie 24 698.", notka_en: "Pre-open CFD (Trading Economics). Bullish draft: target 25,946, invalidation 24,698.", zrodlo: 5 },
    btcusd: { kurs: 57135, zmiana: -2.93, tydzien: -5.56, notka: "Gemini. Nowy szkic spadkowy: cel 55 111, unieważnienie 60 672.", notka_en: "Gemini. New bearish draft: target $55,111, invalidation $60,672.", zrodlo: 6 }
  },
  kalendarz: [
    { dzien: "Czw 3 gru", wydarzenia: ["USA: ISM usługi (16:00)"] },
    { dzien: "Pt 4 gru", wydarzenia: ["USA: raport z rynku pracy (14:30)"] }
  ],
  zrodla: [
    { nazwa: "Trading Economics: Gold Eases as Traders Await US Jobs Report (3 gru 2026)", nazwa_en: "Trading Economics: Gold Eases as Traders Await US Jobs Report (3 Dec 2026)", url: "https://tradingeconomics.com/commodity/gold" },
    { nazwa: "Trading Economics: US Futures Mixed as Traders Reassess AI Prospects (3 gru 2026)", nazwa_en: "Trading Economics: US Futures Mixed as Traders Reassess AI Prospects (3 Dec 2026)", url: "https://tradingeconomics.com/united-states/stock-market" },
    { nazwa: "Trading Economics: Dollar Index Climbs to 21-Month Highs (3 gru 2026)", nazwa_en: "Trading Economics: Dollar Index Climbs to 21-Month Highs (3 Dec 2026)", url: "https://tradingeconomics.com/united-states/currency" },
    { nazwa: "Trading Economics: Oil Holds Gains on Escalating Mideast Attacks (2 gru 2026)", nazwa_en: "Trading Economics: Oil Holds Gains on Escalating Mideast Attacks (2 Dec 2026)", url: "https://tradingeconomics.com/commodity/crude-oil" },
    { nazwa: "Trading Economics: Japanese Shares Gain for Sixth Straight Session (3 gru 2026)", nazwa_en: "Trading Economics: Japanese Shares Gain for Sixth Straight Session (3 Dec 2026)", url: "https://tradingeconomics.com/japan/stock-market" },
    { nazwa: "Trading Economics: DAX (3 gru 2026); USD/PLN: zamknięcie CNBC", nazwa_en: "Trading Economics: DAX (3 Dec 2026); USD/PLN: CNBC close", url: "https://tradingeconomics.com/germany/stock-market" },
    { nazwa: "Gemini: notowanie BTC/USD (3 gru 2026)", nazwa_en: "Gemini: BTC/USD quote (3 Dec 2026)", url: "https://www.gemini.com/prices/bitcoin" },
    { nazwa: "Trading Economics: ISM usługi w USA (październik 2026)", nazwa_en: "Trading Economics: US ISM services (October 2026)", url: "https://tradingeconomics.com/united-states/non-manufacturing-pmi" },
    { nazwa: "Trading Economics: inflacja CPI w Polsce (prognoza)", nazwa_en: "Trading Economics: Poland CPI inflation (forecast)", url: "https://tradingeconomics.com/poland/inflation-cpi" },
    { nazwa: "Wells Fargo (ActionForex): Economics Week Ahead (26 lis 2026)", nazwa_en: "Wells Fargo (ActionForex): Economics Week Ahead (26 Nov 2026)", url: "https://www.actionforex.com/contributors/fundamental-analysis/662125-economics-week-ahead-35/" }
  ]
};
