// PRZEGLĄD RYNKU AI. Plik nadpisywany przez Claude przy każdej aktualizacji.
// Każda liczba ma źródło. Gdy dana nie została potwierdzona w źródle, pole zostaje puste (null) i strona pokazuje „brak danych”.
window.PRZEGLAD = {
  aktualizacja: "2026-12-04T13:55:00+01:00",
  stanNa_en: "Friday, 4 Dec 2026 (before the US session)",
  stanNa: "piątek, 4 gru 2026 (przed sesją w USA)",
  naglowek_en: "Ahead of the jobs report: Nasdaq 100 futures near -2%, S&P 500 -0.5% on doubts about AI spending. The DAX bucks the trend, +0.4% to around 25,920. Gold -2.3%, WTI crude -2.5% to $82.3, the dollar near 105.",
  naglowek: "Przed raportem z rynku pracy: kontrakty na Nasdaq 100 blisko -2%, S&P 500 -0,5% na wątpliwościach wokół wydatków na AI. DAX wbrew temu +0,4% do około 25 920. Złoto -2,3%, ropa WTI -2,5% do 82,3 USD, dolar przy 105.",
  punkty: [
    "Nikkei zamknął się spadkiem o 2,76% do 59 907 pkt, kończąc serię sześciu wzrostowych sesji; SoftBank Group stracił prawie 5%. Kospi spadł o ponad 2%. Powodem są doniesienia, że OpenAI nie osiągnęło celu przychodów za IV kwartał.",
    "Według Trading Economics kontrakty na S&P 500 tracą około 0,5%, a na Nasdaq 100 blisko 2% przy wątpliwościach co do wydatków na AI. DAX rośnie czwarty dzień, o około 0,4–0,5% do 25 920–25 940, prowadzony przez spółki zbrojeniowe, software i telekomy; zbliża się do celu 25 946 szkicu wzrostowego.",
    "Indeks dolara przy 105,2 po pięciu wzrostowych sesjach, na drodze do szóstego tygodniowego wzrostu. EUR/USD 1,0803, GBP/USD 1,2951 (tuż nad poziomem unieważnienia nowego szkicu), USD/JPY 161,07.",
    "Złoto -2,3% do 3 648 USD, srebro -3,9% do 43,8. Ropa WTI traci drugi dzień, 2,5% do 82,3 USD, choć w tygodniu wciąż rośnie około 1,5%. Bitcoin spadł w ciągu dnia do 49 420 USD (Gemini), teraz około 52 000; dla szkicu liczy się zamknięcie dnia.",
    "Dziś o 14:30 raport z rynku pracy USA (konsensus +90 tys., stopa bezrobocia 4,1%). DAX jest blisko celu 25 946; GBP/USD i bitcoin testują poziomy unieważnienia nowych szkiców wzrostowych. Rano rozliczyliśmy cztery szkice jako trafione (116 rozliczonych, 63 trafione)."
  ],
  punkty_en: [
    "The Nikkei closed 2.76% lower at 59,907, ending a six-session winning streak; SoftBank Group lost almost 5%. The Kospi fell more than 2%. The trigger was reports that OpenAI missed its Q4 revenue target.",
    "According to Trading Economics S&P 500 futures lose about 0.5% and Nasdaq 100 futures nearly 2% on doubts about AI spending. The DAX rises for a fourth day, about 0.4–0.5% to 25,920–25,940, led by defence, software and telecom stocks; it nears the bullish draft's 25,946 target.",
    "The dollar index near 105.2 after five up sessions, on track for a sixth weekly gain. EUR/USD 1.0803, GBP/USD 1.2951 (just above the new draft's invalidation level), USD/JPY 161.07.",
    "Gold -2.3% to $3,648, silver -3.9% to 43.8. WTI crude falls for a second day, 2.5% to $82.3, though still up about 1.5% on the week. Bitcoin fell intraday to $49,420 (Gemini), now around 52,000; for the draft the daily close is what counts.",
    "The US jobs report at 14:30 today (consensus +90K, unemployment rate 4.1%). The DAX is close to its 25,946 target; GBP/USD and bitcoin are testing the invalidation levels of their new bullish drafts. This morning we settled four drafts as hits (116 settled, 63 hits)."
  ],
  instrumenty: {
    sp500: { kurs: 7371, zmiana: -0.47, tydzien: 1.01, notka: "CFD przed sesją (Trading Economics). Szkic wzrostowy: cel 7 516, unieważnienie 7 305.", notka_en: "Pre-market CFD (Trading Economics). Bullish draft: target 7,516, invalidation 7,305.", zrodlo: 1 },
    nasdaq: { kurs: 27059, zmiana: -2.0, tydzien: 1.24, notka: "Czwartkowe zamknięcie (CNBC) skorygowane o ruch kontraktów (blisko -2%). Szkic wzrostowy: cel 27 749, unieważnienie 26 167.", notka_en: "Thursday's close (CNBC) adjusted for the futures move (near -2%). Bullish draft: target 27,749, invalidation 26,167.", zrodlo: 1 },
    xauusd: { kurs: 3647.86, zmiana: -2.28, tydzien: -0.09, notka: "Nowy szkic spadkowy: cel 3 571, unieważnienie 3 775.", notka_en: "New bearish draft: target 3,571, invalidation 3,775.", zrodlo: 0 },
    eurusd: { kurs: 1.0803, zmiana: -0.13, tydzien: -1.2, notka: "Szkic spadkowy: cel 1,0762, unieważnienie 1,1023.", notka_en: "Bearish draft: target 1.0762, invalidation 1.1023.", zrodlo: 2 },
    gbpusd: { kurs: 1.2951, zmiana: -0.13, tydzien: -1.1, notka: "Nowy szkic wzrostowy: cel 1,3095, unieważnienie 1,2949 (tuż pod ceną).", notka_en: "New bullish draft: target 1.3095, invalidation 1.2949 (just below the price).", zrodlo: 2 },
    usdjpy: { kurs: 161.07, zmiana: 0.12, tydzien: 0.95, notka: "Szkic wzrostowy: cel 162,83, unieważnienie 158,40.", notka_en: "Bullish draft: target 162.83, invalidation 158.40.", zrodlo: 2 },
    xagusd: { kurs: 43.79, zmiana: -3.89, tydzien: 0.12, notka: "Nowy szkic spadkowy: cel 42,22, unieważnienie 46,82.", notka_en: "New bearish draft: target 42.22, invalidation 46.82.", zrodlo: 0 },
    usdpln: { kurs: 4.0979, zmiana: 0.0, tydzien: 0.45, notka: "Czwartkowe zamknięcie (CNBC). Szkic spadkowy: cel 4,0114, unieważnienie 4,1127.", notka_en: "Thursday's close (CNBC). Bearish draft: target 4.0114, invalidation 4.1127.", zrodlo: 5 },
    wti: { kurs: 82.26, zmiana: -2.49, tydzien: -0.99, notka: "Najbliższy kontrakt. Szkic wzrostowy: cel 89,15, unieważnienie 82,28.", notka_en: "Front-month contract. Bullish draft: target 89.15, invalidation 82.28.", zrodlo: 3 },
    dax: { kurs: 25922, zmiana: 0.42, tydzien: 1.89, notka: "Trading Economics, w trakcie sesji. Szkic wzrostowy: cel 25 946 blisko ceny, unieważnienie 24 698.", notka_en: "Trading Economics, during the session. Bullish draft: 25,946 target close to the price, invalidation 24,698.", zrodlo: 5 },
    btcusd: { kurs: 51985, zmiana: -1.46, tydzien: -13.15, notka: "Gemini. Minimum dnia 49 420 pod poziomem unieważnienia 50 730 szkicu wzrostowego; liczy się zamknięcie dnia.", notka_en: "Gemini. The day's low of 49,420 is below the bullish draft's 50,730 invalidation level; the daily close is what counts.", zrodlo: 6 }
  },
  kalendarz: [
    { dzien: "Pt 4 gru", wydarzenia: ["USA: raport z rynku pracy (14:30)"] }
  ],
  zrodla: [
    { nazwa: "Trading Economics: Gold Slides on Renewed AI-Driven Selloff (4 gru 2026)", nazwa_en: "Trading Economics: Gold Slides on Renewed AI-Driven Selloff (4 Dec 2026)", url: "https://tradingeconomics.com/commodity/gold" },
    { nazwa: "Trading Economics: Tech Weighs on US Futures (4 gru 2026)", nazwa_en: "Trading Economics: Tech Weighs on US Futures (4 Dec 2026)", url: "https://tradingeconomics.com/united-states/stock-market" },
    { nazwa: "Trading Economics: Dollar Heads for Sixth Straight Weekly Rise (4 gru 2026)", nazwa_en: "Trading Economics: Dollar Heads for Sixth Straight Weekly Rise (4 Dec 2026)", url: "https://tradingeconomics.com/united-states/currency" },
    { nazwa: "Trading Economics: Oil Prices Fall for 2nd Session, Still Up for the Week (4 gru 2026)", nazwa_en: "Trading Economics: Oil Prices Fall for 2nd Session, Still Up for the Week (4 Dec 2026)", url: "https://tradingeconomics.com/commodity/crude-oil" },
    { nazwa: "Trading Economics: The Nikkei 225 Index Closes 2.76% Lower (4 gru 2026)", nazwa_en: "Trading Economics: The Nikkei 225 Index Closes 2.76% Lower (4 Dec 2026)", url: "https://tradingeconomics.com/japan/stock-market" },
    { nazwa: "Trading Economics: DAX Regains Ground (4 gru 2026); USD/PLN: zamknięcie CNBC", nazwa_en: "Trading Economics: DAX Regains Ground (4 Dec 2026); USD/PLN: CNBC close", url: "https://tradingeconomics.com/germany/stock-market" },
    { nazwa: "Gemini: notowanie BTC/USD (4 gru 2026)", nazwa_en: "Gemini: BTC/USD quote (4 Dec 2026)", url: "https://www.gemini.com/prices/bitcoin" },
    { nazwa: "Trading Economics: raport z rynku pracy USA (kalendarz)", nazwa_en: "Trading Economics: US jobs report (calendar)", url: "https://tradingeconomics.com/united-states/non-farm-payrolls" },
    { nazwa: "Trading Economics: inflacja CPI w Polsce (prognoza)", nazwa_en: "Trading Economics: Poland CPI inflation (forecast)", url: "https://tradingeconomics.com/poland/inflation-cpi" },
    { nazwa: "Wells Fargo (ActionForex): Economics Week Ahead (26 lis 2026)", nazwa_en: "Wells Fargo (ActionForex): Economics Week Ahead (26 Nov 2026)", url: "https://www.actionforex.com/contributors/fundamental-analysis/662125-economics-week-ahead-35/" }
  ]
};
