// PRZEGLĄD RYNKU AI. Plik nadpisywany przez Claude przy każdej aktualizacji.
// Każda liczba ma źródło. Gdy dana nie została potwierdzona w źródle, pole zostaje puste (null) i strona pokazuje „brak danych”.
window.PRZEGLAD = {
  aktualizacja: "2026-12-03T13:55:00+01:00",
  stanNa_en: "Thursday, 3 Dec 2026 (before the US session)",
  stanNa: "czwartek, 3 gru 2026 (przed sesją w USA)",
  naglowek_en: "Precious metals jump ahead of the jobs report: gold +2.5% to $3,754, silver +3.9% to 46.2; both above their bullish draft targets. Nasdaq 100 around 26,980 in CFD quotes, the DAX -0.3%, WTI crude -1.9% to $85.3. Jobless claims at 14:30, ISM services at 16:00.",
  naglowek: "Metale szlachetne mocno w górę przed raportem z rynku pracy: złoto +2,5% do 3 754 USD, srebro +3,9% do 46,2; oba ponad celami szkiców wzrostowych. Nasdaq 100 w CFD około 26 980, DAX -0,3%, ropa WTI -1,9% do 85,3 USD. O 14:30 wnioski o zasiłek, o 16:00 ISM usługi.",
  punkty: [
    "Nikkei rośnie szóstą sesję z rzędu, o około 0,5% powyżej 60 900 pkt, wspierany wyraźnym osłabieniem jena; USD/JPY doszedł do 161.",
    "Według Trading Economics kontrakty w USA są mieszane przy wątpliwościach co do zwrotu z inwestycji w AI; Salesforce traci po sesji mimo lepszych wyników. Nasdaq 100 w notowaniach CFD około 26 980. DAX oddaje 0,3% do 25 729, z bankami pod kreską i Daimler Truck na plusie.",
    "Indeks dolara przy 104,9, blisko najwyższego poziomu od marca 2025. EUR/USD 1,0827, GBP/USD 1,2980, USD/JPY 160,40 (-0,3%).",
    "Złoto zyskuje 2,5% do 3 754 USD, a srebro 3,9% do 46,2 przed piątkowym raportem z rynku pracy. Ropa WTI traci 1,9% do 85,3 USD po dwóch wzrostowych sesjach i wzroście zapasów w USA. Bitcoin około 57 000 USD.",
    "Złoto (cel 3 723) i srebro (cel 45) są wyraźnie ponad celami szkiców wzrostowych; rozliczymy je po świecach CNBC. GBP/USD 1,2980 zbliża się do celu 1,2965. O 14:30 wnioski o zasiłek (konsensus 195 tys., poprzednio 189 tys.), o 16:00 ISM usługi, jutro o 14:30 raport z rynku pracy."
  ],
  punkty_en: [
    "The Nikkei rises for a sixth straight session, about 0.5% to above 60,900, helped by a sharp yen depreciation; USD/JPY reached 161.",
    "According to Trading Economics US futures are mixed on doubts about AI investment returns; Salesforce falls after hours despite a beat. The Nasdaq 100 around 26,980 in CFD quotes. The DAX gives up 0.3% to 25,729, with banks lower and Daimler Truck higher.",
    "The dollar index near 104.9, close to its highest since March 2025. EUR/USD 1.0827, GBP/USD 1.2980, USD/JPY 160.40 (-0.3%).",
    "Gold gains 2.5% to $3,754 and silver 3.9% to 46.2 ahead of Friday's jobs report. WTI crude loses 1.9% to $85.3 after two up sessions and a rise in US inventories. Bitcoin around $57,000.",
    "Gold (target 3,723) and silver (target 45) are clearly above their bullish draft targets; we will settle them after the CNBC candles. GBP/USD at 1.2980 nears its 1.2965 target. Jobless claims at 14:30 (consensus 195K, previously 189K), ISM services at 16:00, the jobs report tomorrow at 14:30."
  ],
  instrumenty: {
    sp500: { kurs: 7316, zmiana: -1.15, tydzien: 1.85, notka: "CFD przed sesją (Trading Economics). Szkic wzrostowy: cel 7 516, unieważnienie 7 305.", notka_en: "Pre-market CFD (Trading Economics). Bullish draft: target 7,516, invalidation 7,305.", zrodlo: 1 },
    nasdaq: { kurs: 26983, zmiana: -1.41, tydzien: 3.59, notka: "Nasdaq 100, CFD przed sesją (Trading Economics). Szkic wzrostowy: cel 27 749, unieważnienie 26 167.", notka_en: "Nasdaq 100, pre-market CFD (Trading Economics). Bullish draft: target 27,749, invalidation 26,167.", zrodlo: 1 },
    xauusd: { kurs: 3754.32, zmiana: 2.56, tydzien: 5.25, notka: "Powyżej celu 3 723 szkicu wzrostowego; rozliczenie po świecy CNBC.", notka_en: "Above the bullish draft's 3,723 target; settlement after the CNBC candle.", zrodlo: 0 },
    eurusd: { kurs: 1.0827, zmiana: -0.09, tydzien: -1.28, notka: "Szkic spadkowy: cel 1,0762, unieważnienie 1,1023.", notka_en: "Bearish draft: target 1.0762, invalidation 1.1023.", zrodlo: 2 },
    gbpusd: { kurs: 1.298, zmiana: -0.24, tydzien: -0.99, notka: "Blisko celu 1,2965 szkicu spadkowego; unieważnienie 1,3144.", notka_en: "Close to the bearish draft's 1.2965 target; invalidation 1.3144.", zrodlo: 2 },
    usdjpy: { kurs: 160.4, zmiana: -0.26, tydzien: 0.72, notka: "Szkic wzrostowy: cel 162,83, unieważnienie 158,40.", notka_en: "Bullish draft: target 162.83, invalidation 158.40.", zrodlo: 2 },
    xagusd: { kurs: 46.25, zmiana: 3.88, tydzien: 6.62, notka: "Powyżej celu 45 szkicu wzrostowego; rozliczenie po świecy CNBC.", notka_en: "Above the bullish draft's 45 target; settlement after the CNBC candle.", zrodlo: 0 },
    usdpln: { kurs: 4.0838, zmiana: 0.0, tydzien: 0.05, notka: "Środowe zamknięcie (CNBC). Szkic spadkowy: cel 4,0114, unieważnienie 4,1127.", notka_en: "Wednesday's close (CNBC). Bearish draft: target 4.0114, invalidation 4.1127.", zrodlo: 5 },
    wti: { kurs: 85.33, zmiana: -1.91, tydzien: 1.97, notka: "Najbliższy kontrakt. Szkic wzrostowy: cel 89,15, unieważnienie 82,28.", notka_en: "Front-month contract. Bullish draft: target 89.15, invalidation 82.28.", zrodlo: 3 },
    dax: { kurs: 25729, zmiana: -0.28, tydzien: 2.04, notka: "Trading Economics, w trakcie sesji. Szkic wzrostowy: cel 25 946, unieważnienie 24 698.", notka_en: "Trading Economics, during the session. Bullish draft: target 25,946, invalidation 24,698.", zrodlo: 5 },
    btcusd: { kurs: 57135, zmiana: -2.93, tydzien: -5.56, notka: "Gemini. Nowy szkic spadkowy: cel 55 111, unieważnienie 60 672.", notka_en: "Gemini. New bearish draft: target $55,111, invalidation $60,672.", zrodlo: 6 }
  },
  kalendarz: [
    { dzien: "Czw 3 gru", wydarzenia: ["USA: wnioski o zasiłek (14:30)", "USA: ISM usługi (16:00)"] },
    { dzien: "Pt 4 gru", wydarzenia: ["USA: raport z rynku pracy (14:30)"] }
  ],
  zrodla: [
    { nazwa: "Trading Economics: Gold Rises as Traders Await US Jobs Report (3 gru 2026)", nazwa_en: "Trading Economics: Gold Rises as Traders Await US Jobs Report (3 Dec 2026)", url: "https://tradingeconomics.com/commodity/gold" },
    { nazwa: "Trading Economics: US Futures Mixed as Traders Reassess AI Prospects (3 gru 2026)", nazwa_en: "Trading Economics: US Futures Mixed as Traders Reassess AI Prospects (3 Dec 2026)", url: "https://tradingeconomics.com/united-states/stock-market" },
    { nazwa: "Trading Economics: dolar (3 gru 2026)", nazwa_en: "Trading Economics: dollar (3 Dec 2026)", url: "https://tradingeconomics.com/united-states/currency" },
    { nazwa: "Trading Economics: Oil Prices Retreat After Two-Session Rally (3 gru 2026)", nazwa_en: "Trading Economics: Oil Prices Retreat After Two-Session Rally (3 Dec 2026)", url: "https://tradingeconomics.com/commodity/crude-oil" },
    { nazwa: "Trading Economics: Japanese Shares Gain for Sixth Straight Session (3 gru 2026)", nazwa_en: "Trading Economics: Japanese Shares Gain for Sixth Straight Session (3 Dec 2026)", url: "https://tradingeconomics.com/japan/stock-market" },
    { nazwa: "Trading Economics: DAX Turns Almost Flat (3 gru 2026); USD/PLN: zamknięcie CNBC", nazwa_en: "Trading Economics: DAX Turns Almost Flat (3 Dec 2026); USD/PLN: CNBC close", url: "https://tradingeconomics.com/germany/stock-market" },
    { nazwa: "Gemini: notowanie BTC/USD (3 gru 2026)", nazwa_en: "Gemini: BTC/USD quote (3 Dec 2026)", url: "https://www.gemini.com/prices/bitcoin" },
    { nazwa: "Trading Economics: wnioski o zasiłek dla bezrobotnych (kalendarz)", nazwa_en: "Trading Economics: jobless claims (calendar)", url: "https://tradingeconomics.com/united-states/jobless-claims" },
    { nazwa: "Trading Economics: inflacja CPI w Polsce (prognoza)", nazwa_en: "Trading Economics: Poland CPI inflation (forecast)", url: "https://tradingeconomics.com/poland/inflation-cpi" },
    { nazwa: "Wells Fargo (ActionForex): Economics Week Ahead (26 lis 2026)", nazwa_en: "Wells Fargo (ActionForex): Economics Week Ahead (26 Nov 2026)", url: "https://www.actionforex.com/contributors/fundamental-analysis/662125-economics-week-ahead-35/" }
  ]
};
