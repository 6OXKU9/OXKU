// PRZEGLĄD RYNKU AI. Plik nadpisywany przez Claude przy każdej aktualizacji.
// Każda liczba ma źródło. Gdy dana nie została potwierdzona w źródle, pole zostaje puste (null) i strona pokazuje „brak danych”.
window.PRZEGLAD = {
  aktualizacja: "2026-12-07T07:55:00+01:00",
  stanNa_en: "Monday, 7 Dec 2026 (morning)",
  stanNa: "poniedziałek, 7 gru 2026 (rano)",
  naglowek_en: "Fed decision week: markets price about a 95% chance of a rate hike on Wednesday. Nikkei -0.5%, Nasdaq 100 futures -0.7%. Bitcoin rebounds to about $48,300 after a weekend drop to 40,811. We settled four drafts.",
  naglowek: "Tydzień decyzji Fed: rynek wycenia w około 95% podwyżkę stóp w środę. Nikkei -0,5%, kontrakty na Nasdaq 100 -0,7%. Bitcoin odbija do około 48 300 USD po weekendowym spadku do 40 811. Rozliczyliśmy cztery szkice.",
  punkty: [
    "Nikkei stracił 0,46% do 59 669 pkt przy spadkach spółek związanych z AI (Resonac, Sumitomo Electric, Fujikura) i ostrożności przed posiedzeniem Fed. Kioxia zyskała około 7% po zapowiedzi notowania w USA i skupu akcji.",
    "Według Trading Economics kontrakty na Nasdaq 100 tracą około 0,7%, a na S&P 500 i Dow około 0,4% po piątkowej wyprzedaży (S&P 500 -1,5%, Nasdaq 100 -2,6%). DAX zamknął piątek na 25 917, piątą wzrostową sesję z rzędu.",
    "Indeks dolara przy 105, blisko najwyżej od marca 2025 r. EUR/USD 1,0825, GBP/USD 1,2990, USD/JPY 160,8. Rynek wycenia w około 95% podwyżkę stóp Fed o 25 pb w środę; w czwartek inflacja CPI w USA.",
    "Złoto cofa się o 0,8% do 3 767 USD z dwutygodniowego maksimum, srebro -0,6% do 45,9. Ropa WTI +1,2% do 84,2 USD po atakach na tankowce w Zatoce Perskiej. Bitcoin spadł w weekend do 40 811 USD (Coinbase), teraz odbija do około 48 300 (Gemini).",
    "Rozliczyliśmy cztery szkice na świecach z piątku: DAX trafiony (cel 25 946 osiągnięty), złoto, S&P 500 i bitcoin nietrafione, bo zamknięcia przekroczyły poziomy unieważnienia (120 rozliczonych, 64 trafione). Dla tych instrumentów są nowe szkice. Dziś o 8:00 zamówienia w niemieckim przemyśle."
  ],
  punkty_en: [
    "The Nikkei lost 0.46% to 59,669 as AI-related stocks fell (Resonac, Sumitomo Electric, Fujikura) and investors stayed cautious ahead of the Fed meeting. Kioxia gained about 7% after proposing a US listing and a share buyback.",
    "According to Trading Economics Nasdaq 100 futures lose about 0.7%, and S&P 500 and Dow futures about 0.4%, after Friday's sell-off (S&P 500 -1.5%, Nasdaq 100 -2.6%). The DAX closed Friday at 25,917, its fifth straight up session.",
    "The dollar index near 105, close to its highest since March 2025. EUR/USD 1.0825, GBP/USD 1.2990, USD/JPY 160.8. Markets price about a 95% chance of a 25bp Fed hike on Wednesday; US CPI inflation follows on Thursday.",
    "Gold slips 0.8% to $3,767 from a two-week high, silver -0.6% to 45.9. WTI crude +1.2% to $84.2 after attacks on tankers in the Persian Gulf. Bitcoin fell to $40,811 over the weekend (Coinbase) and now rebounds to about 48,300 (Gemini).",
    "We settled four drafts on Friday's candles: the DAX was a hit (its 25,946 target was reached), while gold, the S&P 500 and bitcoin were misses because closes crossed their invalidation levels (120 settled, 64 hits). There are new drafts for these instruments. German factory orders are due at 8:00 today."
  ],
  instrumenty: {
    sp500: { kurs: 7268, zmiana: -0.4, tydzien: -0.4, notka: "Piątkowe zamknięcie (CNBC) skorygowane o ruch kontraktów (-0,4%). Nowy szkic spadkowy: cel 7 211, unieważnienie 7 372.", notka_en: "Friday's close (CNBC) adjusted for the futures move (-0.4%). New bearish draft: target 7,211, invalidation 7,372.", zrodlo: 1 },
    nasdaq: { kurs: 26707, zmiana: -0.7, tydzien: -0.07, notka: "Piątkowe zamknięcie (CNBC) skorygowane o ruch kontraktów (-0,7%). Szkic wzrostowy: cel 27 749, unieważnienie 26 167.", notka_en: "Friday's close (CNBC) adjusted for the futures move (-0.7%). Bullish draft: target 27,749, invalidation 26,167.", zrodlo: 1 },
    xauusd: { kurs: 3767, zmiana: -0.61, tydzien: 3.17, notka: "Nowy szkic wzrostowy: cel 3 855, unieważnienie 3 631.", notka_en: "New bullish draft: target 3,855, invalidation 3,631.", zrodlo: 0 },
    eurusd: { kurs: 1.0825, zmiana: -0.01, tydzien: -1.0, notka: "Szkic spadkowy: cel 1,0762, unieważnienie 1,1023.", notka_en: "Bearish draft: target 1.0762, invalidation 1.1023.", zrodlo: 2 },
    gbpusd: { kurs: 1.299, zmiana: 0.03, tydzien: -0.8, notka: "Szkic wzrostowy: cel 1,3095, unieważnienie 1,2949.", notka_en: "Bullish draft: target 1.3095, invalidation 1.2949.", zrodlo: 2 },
    usdjpy: { kurs: 160.8, zmiana: 0.06, tydzien: 0.78, notka: "Szkic wzrostowy: cel 162,83, unieważnienie 158,40.", notka_en: "Bullish draft: target 162.83, invalidation 158.40.", zrodlo: 2 },
    xagusd: { kurs: 45.94, zmiana: -0.63, tydzien: 5.03, notka: "Szkic spadkowy: cel 42,22, unieważnienie 46,82.", notka_en: "Bearish draft: target 42.22, invalidation 46.82.", zrodlo: 0 },
    usdpln: { kurs: 4.1055, zmiana: 0.0, tydzien: 0.64, notka: "Piątkowe zamknięcie (CNBC). Szkic spadkowy: cel 4,0114, unieważnienie 4,1127.", notka_en: "Friday's close (CNBC). Bearish draft: target 4.0114, invalidation 4.1127.", zrodlo: 5 },
    wti: { kurs: 84.17, zmiana: 1.23, tydzien: 1.31, notka: "Najbliższy kontrakt. Szkic wzrostowy: cel 89,15, unieważnienie 82,28.", notka_en: "Front-month contract. Bullish draft: target 89.15, invalidation 82.28.", zrodlo: 3 },
    dax: { kurs: 25917, zmiana: 0.0, tydzien: 1.87, notka: "Piątkowe zamknięcie (CNBC). Nowy szkic wzrostowy: cel 26 441, unieważnienie 25 603.", notka_en: "Friday's close (CNBC). New bullish draft: target 26,441, invalidation 25,603.", zrodlo: 5 },
    btcusd: { kurs: 48277, zmiana: 5.08, tydzien: -19.46, notka: "Gemini. Nowy szkic spadkowy: cel 45 871, unieważnienie 50 730.", notka_en: "Gemini. New bearish draft: target 45,871, invalidation 50,730.", zrodlo: 6 }
  },
  kalendarz: [
    { dzien: "Pn 7 gru", wydarzenia: ["Niemcy: zamówienia w przemyśle (8:00)"] },
    { dzien: "Wt 8 gru", wydarzenia: ["Japonia: PKB za III kw. (0:50)", "Chiny: bilans handlowy (4:00)"] },
    { dzien: "Śr 9 gru", wydarzenia: ["USA: decyzja Fed (20:00)"] },
    { dzien: "Czw 10 gru", wydarzenia: ["USA: inflacja CPI (14:30)"] }
  ],
  zrodla: [
    { nazwa: "Trading Economics: złoto (7 gru 2026)", nazwa_en: "Trading Economics: gold (7 Dec 2026)", url: "https://tradingeconomics.com/commodity/gold" },
    { nazwa: "Trading Economics: giełda w USA (7 gru 2026)", nazwa_en: "Trading Economics: US stock market (7 Dec 2026)", url: "https://tradingeconomics.com/united-states/stock-market" },
    { nazwa: "Trading Economics: dolar amerykański (7 gru 2026)", nazwa_en: "Trading Economics: US dollar (7 Dec 2026)", url: "https://tradingeconomics.com/united-states/currency" },
    { nazwa: "Trading Economics: ropa naftowa (6 gru 2026)", nazwa_en: "Trading Economics: crude oil (6 Dec 2026)", url: "https://tradingeconomics.com/commodity/crude-oil" },
    { nazwa: "Trading Economics: Nikkei 225 (7 gru 2026)", nazwa_en: "Trading Economics: Nikkei 225 (7 Dec 2026)", url: "https://tradingeconomics.com/japan/stock-market" },
    { nazwa: "Trading Economics: DAX; USD/PLN i DAX: zamknięcia CNBC", nazwa_en: "Trading Economics: DAX; USD/PLN and DAX: CNBC closes", url: "https://tradingeconomics.com/germany/stock-market" },
    { nazwa: "Gemini: notowanie BTC/USD (7 gru 2026)", nazwa_en: "Gemini: BTC/USD quote (7 Dec 2026)", url: "https://www.gemini.com/prices/bitcoin" },
    { nazwa: "Trading Economics: zamówienia w niemieckim przemyśle (kalendarz)", nazwa_en: "Trading Economics: German factory orders (calendar)", url: "https://tradingeconomics.com/germany/factory-orders" },
    { nazwa: "Trading Economics: Week Ahead - Dec 7th (4 gru 2026)", nazwa_en: "Trading Economics: Week Ahead - Dec 7th (4 Dec 2026)", url: "https://tradingeconomics.com/articles/12042026175734.htm" },
    { nazwa: "Trading Economics: bilans handlowy Chin (kalendarz)", nazwa_en: "Trading Economics: China trade balance (calendar)", url: "https://tradingeconomics.com/china/balance-of-trade" }
  ]
};
