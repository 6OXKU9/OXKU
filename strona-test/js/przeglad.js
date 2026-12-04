// PRZEGLĄD RYNKU AI. Plik nadpisywany przez Claude przy każdej aktualizacji.
// Każda liczba ma źródło. Gdy dana nie została potwierdzona w źródle, pole zostaje puste (null) i strona pokazuje „brak danych”.
window.PRZEGLAD = {
  aktualizacja: "2026-12-04T07:55:00+01:00",
  stanNa_en: "Friday, 4 Dec 2026 (before the European session)",
  stanNa: "piątek, 4 gru 2026 (przed sesją w Europie)",
  naglowek_en: "An AI stock sell-off after reports of weaker OpenAI revenue: Nikkei -2.8%, Nasdaq 100 futures near -2%. Gold -2.2%, silver -4.5%. Four drafts settled as hits (gold, silver, GBP/USD, bitcoin). The jobs report at 14:30 today.",
  naglowek: "Wyprzedaż spółek AI po doniesieniach o słabszych przychodach OpenAI: Nikkei -2,8%, kontrakty na Nasdaq 100 blisko -2%. Złoto -2,2%, srebro -4,5%. Rozliczono cztery szkice jako trafione (złoto, srebro, GBP/USD, bitcoin). Dziś o 14:30 raport z rynku pracy.",
  punkty: [
    "Nikkei zamknął się spadkiem o 2,76% do 59 907 pkt, kończąc serię sześciu wzrostowych sesji; SoftBank Group stracił prawie 5%. Kospi spadł o ponad 2%. Powodem są doniesienia, że OpenAI nie osiągnęło celu przychodów za IV kwartał.",
    "Według Trading Economics kontrakty na Nasdaq 100 tracą blisko 2%. W czwartek S&P 500 zamknął się na 7 406, a Nasdaq 100 na 27 611 (CNBC), tuż pod celem 27 749 szkicu wzrostowego. DAX w CFD około 25 750.",
    "Indeks dolara przy 105 zmierza do szóstego z rzędu tygodniowego wzrostu. Trading Economics wspomina o możliwej interwencji na rynku jena po rozmowie japońskiego ministra finansów z sekretarzem skarbu USA. EUR/USD 1,0810, GBP/USD 1,2949, USD/JPY 160,69.",
    "Złoto traci 2,2% do 3 651 USD, srebro 4,5% do 43,5, po czwartkowym wybiciu. Ropa WTI 84,0 USD przy wysokiej podaży. Bitcoin około 52 300 USD po czwartkowym spadku do najniższego poziomu od dwóch lat, wywołanym apelem firm technologicznych o mocniejsze szyfrowanie wobec zagrożeń AI.",
    "Czwartkowe świece rozliczyły cztery szkice jako trafione: złoto (3 774,80, cel 3 723), srebro (46,82, cel 45), GBP/USD (1,2949, cel 1,2965) i bitcoin (50 730,10, cel 55 111). Mamy 116 rozliczonych analiz, 63 trafione. Nowe szkice: złoto i srebro spadkowo, GBP/USD i bitcoin wzrostowo (odbicie). Dziś o 14:30 raport z rynku pracy (konsensus +90 tys., stopa bezrobocia 4,1%)."
  ],
  punkty_en: [
    "The Nikkei closed 2.76% lower at 59,907, ending a six-session winning streak; SoftBank Group lost almost 5%. The Kospi fell more than 2%. The trigger was reports that OpenAI missed its Q4 revenue target.",
    "According to Trading Economics Nasdaq 100 futures lose nearly 2%. On Thursday the S&P 500 closed at 7,406 and the Nasdaq 100 at 27,611 (CNBC), just below the bullish draft's 27,749 target. The DAX around 25,750 in CFD quotes.",
    "The dollar index near 105 heads for a sixth straight weekly gain. Trading Economics mentions possible yen intervention after a call between Japan's finance minister and the US Treasury secretary. EUR/USD 1.0810, GBP/USD 1.2949, USD/JPY 160.69.",
    "Gold loses 2.2% to $3,651, silver 4.5% to 43.5, after Thursday's spike. WTI crude $84.0 on ample supply. Bitcoin around $52,300 after Thursday's fall to a two-year low, triggered by tech firms calling for stronger encryption against AI threats.",
    "Thursday's candles settled four drafts as hits: gold (3,774.80, target 3,723), silver (46.82, target 45), GBP/USD (1.2949, target 1.2965) and bitcoin (50,730.10, target 55,111). We have 116 settled analyses, 63 hits. New drafts: gold and silver bearish, GBP/USD and bitcoin bullish (rebound). The jobs report at 14:30 today (consensus +90K, unemployment rate 4.1%)."
  ],
  instrumenty: {
    sp500: { kurs: 7327, zmiana: -1.07, tydzien: 0.4, notka: "CFD przed sesją (Trading Economics). Szkic wzrostowy: cel 7 516, unieważnienie 7 305.", notka_en: "Pre-market CFD (Trading Economics). Bullish draft: target 7,516, invalidation 7,305.", zrodlo: 1 },
    nasdaq: { kurs: 27059, zmiana: -2.0, tydzien: 1.24, notka: "Czwartkowe zamknięcie (CNBC) skorygowane o ruch kontraktów (-2%). Szkic wzrostowy: cel 27 749, unieważnienie 26 167.", notka_en: "Thursday's close (CNBC) adjusted for the futures move (-2%). Bullish draft: target 27,749, invalidation 26,167.", zrodlo: 1 },
    xauusd: { kurs: 3651.08, zmiana: -2.19, tydzien: 0.0, notka: "Nowy szkic spadkowy: cel 3 571, unieważnienie 3 775.", notka_en: "New bearish draft: target 3,571, invalidation 3,775.", zrodlo: 0 },
    eurusd: { kurs: 1.081, zmiana: -0.06, tydzien: -1.13, notka: "Szkic spadkowy: cel 1,0762, unieważnienie 1,1023.", notka_en: "Bearish draft: target 1.0762, invalidation 1.1023.", zrodlo: 2 },
    gbpusd: { kurs: 1.2949, zmiana: -0.15, tydzien: -1.11, notka: "Nowy szkic wzrostowy: cel 1,3095, unieważnienie 1,2949 (tuż pod ceną).", notka_en: "New bullish draft: target 1.3095, invalidation 1.2949 (just below the price).", zrodlo: 2 },
    usdjpy: { kurs: 160.69, zmiana: -0.11, tydzien: 0.71, notka: "Szkic wzrostowy: cel 162,83, unieważnienie 158,40.", notka_en: "Bullish draft: target 162.83, invalidation 158.40.", zrodlo: 2 },
    xagusd: { kurs: 43.5, zmiana: -4.52, tydzien: -0.54, notka: "Nowy szkic spadkowy: cel 42,22, unieważnienie 46,82.", notka_en: "New bearish draft: target 42.22, invalidation 46.82.", zrodlo: 0 },
    usdpln: { kurs: 4.0979, zmiana: 0.0, tydzien: 0.45, notka: "Czwartkowe zamknięcie (CNBC). Szkic spadkowy: cel 4,0114, unieważnienie 4,1127.", notka_en: "Thursday's close (CNBC). Bearish draft: target 4.0114, invalidation 4.1127.", zrodlo: 5 },
    wti: { kurs: 83.97, zmiana: -0.46, tydzien: 1.07, notka: "Najbliższy kontrakt. Szkic wzrostowy: cel 89,15, unieważnienie 82,28.", notka_en: "Front-month contract. Bullish draft: target 89.15, invalidation 82.28.", zrodlo: 3 },
    dax: { kurs: 25751, zmiana: -0.24, tydzien: 1.22, notka: "CFD przed otwarciem (Trading Economics). Szkic wzrostowy: cel 25 946 (czwartkowe maksimum 25 940,5), unieważnienie 24 698.", notka_en: "Pre-open CFD (Trading Economics). Bullish draft: target 25,946 (Thursday's high 25,940.5), invalidation 24,698.", zrodlo: 5 },
    btcusd: { kurs: 52257, zmiana: -0.94, tydzien: -12.7, notka: "Gemini. Nowy szkic wzrostowy: cel 55 111, unieważnienie 50 730.", notka_en: "Gemini. New bullish draft: target $55,111, invalidation $50,730.", zrodlo: 6 }
  },
  kalendarz: [
    { dzien: "Pt 4 gru", wydarzenia: ["USA: raport z rynku pracy (14:30)"] }
  ],
  zrodla: [
    { nazwa: "Trading Economics: Gold Slides on Renewed AI-Driven Selloff (4 gru 2026)", nazwa_en: "Trading Economics: Gold Slides on Renewed AI-Driven Selloff (4 Dec 2026)", url: "https://tradingeconomics.com/commodity/gold" },
    { nazwa: "Trading Economics: US Futures Slide Amid OpenAI Revenue Concerns (4 gru 2026)", nazwa_en: "Trading Economics: US Futures Slide Amid OpenAI Revenue Concerns (4 Dec 2026)", url: "https://tradingeconomics.com/united-states/stock-market" },
    { nazwa: "Trading Economics: Dollar Heads for Sixth Straight Weekly Rise (4 gru 2026)", nazwa_en: "Trading Economics: Dollar Heads for Sixth Straight Weekly Rise (4 Dec 2026)", url: "https://tradingeconomics.com/united-states/currency" },
    { nazwa: "Trading Economics: ropa poniżej 84 USD (4 gru 2026)", nazwa_en: "Trading Economics: crude below $84 (4 Dec 2026)", url: "https://tradingeconomics.com/commodity/crude-oil" },
    { nazwa: "Trading Economics: The Nikkei 225 Index Closes 2.76% Lower (4 gru 2026)", nazwa_en: "Trading Economics: The Nikkei 225 Index Closes 2.76% Lower (4 Dec 2026)", url: "https://tradingeconomics.com/japan/stock-market" },
    { nazwa: "Trading Economics: DAX (4 gru 2026); USD/PLN: zamknięcie CNBC", nazwa_en: "Trading Economics: DAX (4 Dec 2026); USD/PLN: CNBC close", url: "https://tradingeconomics.com/germany/stock-market" },
    { nazwa: "Gemini: notowanie BTC/USD (4 gru 2026)", nazwa_en: "Gemini: BTC/USD quote (4 Dec 2026)", url: "https://www.gemini.com/prices/bitcoin" },
    { nazwa: "Trading Economics: raport z rynku pracy USA (kalendarz)", nazwa_en: "Trading Economics: US jobs report (calendar)", url: "https://tradingeconomics.com/united-states/non-farm-payrolls" },
    { nazwa: "Trading Economics: inflacja CPI w Polsce (prognoza)", nazwa_en: "Trading Economics: Poland CPI inflation (forecast)", url: "https://tradingeconomics.com/poland/inflation-cpi" },
    { nazwa: "Wells Fargo (ActionForex): Economics Week Ahead (26 lis 2026)", nazwa_en: "Wells Fargo (ActionForex): Economics Week Ahead (26 Nov 2026)", url: "https://www.actionforex.com/contributors/fundamental-analysis/662125-economics-week-ahead-35/" }
  ]
};
