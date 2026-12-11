// PRZEGLĄD RYNKU AI. Plik nadpisywany przez Claude przy każdej aktualizacji.
// Każda liczba ma źródło. Gdy dana nie została potwierdzona w źródle, pole zostaje puste (null) i strona pokazuje „brak danych”.
window.PRZEGLAD = {
  aktualizacja: "2026-12-11T07:55:00+01:00",
  stanNa_en: "Friday, 11 Dec 2026 (morning, before the European session)",
  stanNa: "piątek, 11 gru 2026 (rano, przed sesją w Europie)",
  naglowek_en: "Nikkei -3.5% after Thursday's US sell-off; Nasdaq 100 futures -0.5%. WTI crude -3.3% below $80, gold and silver lose about 1%. Six drafts settled: two hits, four misses.",
  naglowek: "Nikkei -3,5% po czwartkowej wyprzedaży w USA; kontrakty na Nasdaq 100 -0,5%. Ropa WTI -3,3% poniżej 80 USD, złoto i srebro tracą około 1%. Rozliczono sześć szkiców: dwa trafione, cztery nietrafione.",
  punkty: [
    "W Tokio Nikkei 225 stracił około 3,5% do około 57 700 pkt (Trading Economics). Spadki prowadziły spółki technologiczne (Kioxia, Advantest, SoftBank, Tokyo Electron) i duże banki, po czwartkowej wyprzedaży na Wall Street na obawach o koszt finansowania AI i wyższe stopy.",
    "W czwartek S&P 500 zamknął się na 7 046,57 (-2,9%), a Nasdaq 100 na 25 980,1 (-3,2%) według świec CNBC. Rano kontrakty na Nasdaq 100 tracą około 0,5%, a na S&P 500 i Dow około 0,1%.",
    "Dolar pozostaje blisko 21-miesięcznego maksimum po jastrzębim Fed; indeks dolara 105,58 (-0,1%). EUR/USD 1,0777, GBP/USD 1,2912, USD/JPY 161,46. O 8:00 Wielka Brytania podaje PKB za październik (konsensus +0,1% m/m).",
    "Złoto traci 0,9% do około 3 652 USD, a srebro 1,1% do 42,64. Ropa WTI spada o 3,3% do 79,24 USD na prognozach nadwyżki podaży w 2027 r., mimo ataków na tankowce w pobliżu Ormuzu. Bitcoin około 46 900 USD (Gemini).",
    "Na świecach z 10 grudnia rozliczyliśmy sześć szkiców: trafione S&P 500 i srebro (spadkowe), nietrafione Nasdaq 100, EUR/USD, GBP/USD i USD/PLN. Dla tych instrumentów są nowe szkice. Ropa WTI jest rano pod celem 79,87 szkicu spadkowego; rozliczenie po świecy dziennej."
  ],
  punkty_en: [
    "In Tokyo the Nikkei 225 lost about 3.5% to around 57,700 (Trading Economics). Tech stocks (Kioxia, Advantest, SoftBank, Tokyo Electron) and the big banks led the losses, after Thursday's Wall Street sell-off on worries about the cost of funding AI and higher rates.",
    "On Thursday the S&P 500 closed at 7,046.57 (-2.9%) and the Nasdaq 100 at 25,980.1 (-3.2%) according to CNBC candles. This morning Nasdaq 100 futures lose about 0.5%, and S&P 500 and Dow futures about 0.1%.",
    "The dollar stays near a 21-month high after a hawkish Fed; the dollar index is at 105.58 (-0.1%). EUR/USD 1.0777, GBP/USD 1.2912, USD/JPY 161.46. At 8:00 Warsaw time the UK publishes October GDP (consensus +0.1% m/m).",
    "Gold loses 0.9% to around $3,652 and silver 1.1% to 42.64. WTI crude falls 3.3% to $79.24 on forecasts of a 2027 supply surplus, despite tanker attacks near Hormuz. Bitcoin around $46,900 (Gemini).",
    "On the 10 December candles we settled six drafts: hits for the S&P 500 and silver (bearish), misses for the Nasdaq 100, EUR/USD, GBP/USD and USD/PLN. These instruments have new drafts. WTI crude is below the 79.87 target of its bearish draft this morning; settlement follows the daily candle."
  ],
  instrumenty: {
    sp500: { kurs: 7046.57, zmiana: 0.0, tydzien: -4.85, notka: "Czwartkowe zamknięcie (CNBC); kontrakty rano około -0,1%. Nowy szkic spadkowy: cel 6 970, unieważnienie 7 266.", notka_en: "Thursday's close (CNBC); futures about -0.1% this morning. New bearish draft: target 6,970, invalidation 7,266.", zrodlo: 1 },
    nasdaq: { kurs: 25980.1, zmiana: 0.0, tydzien: -5.91, notka: "Czwartkowe zamknięcie (CNBC); kontrakty rano około -0,5%. Nowy szkic spadkowy: cel 24 971, unieważnienie 26 863.", notka_en: "Thursday's close (CNBC); futures about -0.5% this morning. New bearish draft: target 24,971, invalidation 26,863.", zrodlo: 1 },
    xauusd: { kurs: 3651.8, zmiana: -0.82, tydzien: -2.17, notka: "Szkic wzrostowy: cel 3 855, unieważnienie 3 631.", notka_en: "Bullish draft: target 3,855, invalidation 3,631.", zrodlo: 0 },
    eurusd: { kurs: 1.0777, zmiana: 0.15, tydzien: -0.37, notka: "Nowy szkic wzrostowy: cel 1,0897, unieważnienie 1,0752.", notka_en: "New bullish draft: target 1.0897, invalidation 1.0752.", zrodlo: 2 },
    gbpusd: { kurs: 1.2912, zmiana: 0.05, tydzien: -0.43, notka: "Nowy szkic wzrostowy: cel 1,3053, unieważnienie 1,2899.", notka_en: "New bullish draft: target 1.3053, invalidation 1.2899.", zrodlo: 2 },
    usdjpy: { kurs: 161.46, zmiana: -0.09, tydzien: 0.37, notka: "Szkic wzrostowy: cel 162,83, unieważnienie 158,40.", notka_en: "Bullish draft: target 162.83, invalidation 158.40.", zrodlo: 2 },
    xagusd: { kurs: 42.64, zmiana: -1.06, tydzien: -6.41, notka: "Nowy szkic spadkowy: cel 42,22, unieważnienie 44,38.", notka_en: "New bearish draft: target 42.22, invalidation 44.38.", zrodlo: 7 },
    usdpln: { kurs: 4.158, zmiana: 0.0, tydzien: 1.47, notka: "Czwartkowe zamknięcie (CNBC). Nowy szkic spadkowy: cel 4,1127, unieważnienie 4,1659.", notka_en: "Thursday's close (CNBC). New bearish draft: target 4.1127, invalidation 4.1659.", zrodlo: 5 },
    wti: { kurs: 79.24, zmiana: -3.26, tydzien: -6.07, notka: "Trading Economics (CFD). Szkic spadkowy: cel 79,87 (cena pod nim), unieważnienie 84,58.", notka_en: "Trading Economics (CFD). Bearish draft: target 79.87 (price below it), invalidation 84.58.", zrodlo: 3 },
    dax: { kurs: 25605, zmiana: 0.0, tydzien: -0.8, notka: "Czwartkowe zamknięcie (CNBC). Szkic wzrostowy: cel 26 441, unieważnienie 25 603 (cena przy nim).", notka_en: "Thursday's close (CNBC). Bullish draft: target 26,441, invalidation 25,603 (price at it).", zrodlo: 5 },
    btcusd: { kurs: 46855, zmiana: -0.06, tydzien: -11.18, notka: "Gemini. Szkic spadkowy: cel 45 871, unieważnienie 50 730.", notka_en: "Gemini. Bearish draft: target 45,871, invalidation 50,730.", zrodlo: 6 }
  },
  kalendarz: [

  ],
  zrodla: [
    { nazwa: "Trading Economics: złoto (11 gru 2026)", nazwa_en: "Trading Economics: gold (11 Dec 2026)", url: "https://tradingeconomics.com/commodity/gold" },
    { nazwa: "Trading Economics: giełda w USA (11 gru 2026)", nazwa_en: "Trading Economics: US stock market (11 Dec 2026)", url: "https://tradingeconomics.com/united-states/stock-market" },
    { nazwa: "Trading Economics: dolar amerykański (11 gru 2026)", nazwa_en: "Trading Economics: US dollar (11 Dec 2026)", url: "https://tradingeconomics.com/united-states/currency" },
    { nazwa: "Trading Economics: ropa naftowa (11 gru 2026)", nazwa_en: "Trading Economics: crude oil (11 Dec 2026)", url: "https://tradingeconomics.com/commodity/crude-oil" },
    { nazwa: "Trading Economics: giełda w Japonii (11 gru 2026)", nazwa_en: "Trading Economics: Japan stock market (11 Dec 2026)", url: "https://tradingeconomics.com/japan/stock-market" },
    { nazwa: "CNBC: zamknięcia USD/PLN i DAX", nazwa_en: "CNBC: USD/PLN and DAX closes", url: "https://www.cnbc.com/quotes/PLN=" },
    { nazwa: "Gemini: notowanie BTC/USD (11 gru 2026)", nazwa_en: "Gemini: BTC/USD quote (11 Dec 2026)", url: "https://www.gemini.com/prices/bitcoin" },
    { nazwa: "Trading Economics: srebro (11 gru 2026)", nazwa_en: "Trading Economics: silver (11 Dec 2026)", url: "https://tradingeconomics.com/commodity/silver" },
    { nazwa: "Trading Economics: miesięczny PKB Wielkiej Brytanii (11 gru 2026)", nazwa_en: "Trading Economics: UK monthly GDP (11 Dec 2026)", url: "https://tradingeconomics.com/united-kingdom/monthly-gdp-mom" },
    { nazwa: "Trading Economics: inflacja PPI w USA (kalendarz)", nazwa_en: "Trading Economics: US PPI inflation (calendar)", url: "https://tradingeconomics.com/united-states/producer-prices-change" }
  ]
};
