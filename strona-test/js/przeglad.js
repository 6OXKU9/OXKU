// PRZEGLĄD RYNKU AI. Plik nadpisywany przez Claude przy każdej aktualizacji.
// Każda liczba ma źródło. Gdy dana nie została potwierdzona w źródle, pole zostaje puste (null) i strona pokazuje „brak danych”.
window.PRZEGLAD = {
  aktualizacja: "2026-12-07T22:35:00+01:00",
  stanNa_en: "Monday, 7 Dec 2026 (after the US session)",
  stanNa: "poniedziałek, 7 gru 2026 (po sesji w USA)",
  naglowek_en: "Nasdaq 100 -1.6%, S&P 500 -1% after Nvidia delayed its quarterly filing (-5.7%) and Tesla fell about 10%. WTI crude -2.2% to $81.3, below the bullish draft's invalidation level. The dollar eases ahead of Wednesday's Fed decision.",
  naglowek: "Nasdaq 100 -1,6%, S&P 500 -1% po opóźnieniu raportu kwartalnego Nvidii (-5,7%) i spadku Tesli o około 10%. Ropa WTI -2,2% do 81,3 USD, pod poziomem unieważnienia szkicu wzrostowego. Dolar słabnie przed środową decyzją Fed.",
  punkty: [
    "Według Trading Economics S&P 500 stracił około 1% do 7 219, Nasdaq 100 1,6% do 26 448, Dow 0,75%. Nvidia spadła o około 5,7% po opóźnieniu raportu kwartalnego z powodu słabości kontroli wewnętrznej, a Tesla o około 10% po zakończeniu planu fuzji.",
    "DAX zamknął się spadkiem o około 0,45% do około 25 800, ciągnięty przez Infineon (-4%) i Siemens Energy. Rano zamówienia w niemieckim przemyśle spadły w październiku o 3,1% przy konsensusie +1,0%.",
    "Indeks dolara spadł o 0,2% do 104,7 przed środową decyzją Fed (rynek wycenia podwyżkę o 25 pb). EUR/USD 1,0869, GBP/USD 1,2995, USD/JPY 160,39.",
    "Złoto -0,5% do 3 778 USD, srebro -2% do 45,30. Ropa WTI -2,2% do 81,3 USD przy oczekiwaniach dalszego wzrostu eksportu z Bliskiego Wschodu i nadwyżki podaży w 2027 r. Bitcoin około 47 470 USD (Gemini).",
    "Ropa zamknęła się pod poziomem unieważnienia 82,28 szkicu wzrostowego, a S&P 500 zbliżył się do celu 7 211 szkicu spadkowego; rozliczenie po świecach dziennych jutro rano. W nocy PKB Japonii (0:50), koniunktura NAB w Australii (1:30) i bilans handlowy Chin (4:00)."
  ],
  punkty_en: [
    "According to Trading Economics the S&P 500 lost about 1% to 7,219, the Nasdaq 100 1.6% to 26,448 and the Dow 0.75%. Nvidia fell about 5.7% after delaying its quarterly filing over internal-controls weakness, and Tesla about 10% after a merger plan ended.",
    "The DAX closed about 0.45% lower at around 25,800, dragged by Infineon (-4%) and Siemens Energy. In the morning German factory orders fell 3.1% in October against a +1.0% consensus.",
    "The dollar index fell 0.2% to 104.7 ahead of Wednesday's Fed decision (markets price a 25bp hike). EUR/USD 1.0869, GBP/USD 1.2995, USD/JPY 160.39.",
    "Gold -0.5% to $3,778, silver -2% to 45.30. WTI crude -2.2% to $81.3 on expectations of further Middle East export gains and a 2027 supply surplus. Bitcoin around $47,470 (Gemini).",
    "Crude closed below the bullish draft's 82.28 invalidation level, and the S&P 500 approached the bearish draft's 7,211 target; settlement on daily candles tomorrow morning. Overnight: Japan GDP (0:50), Australia NAB business confidence (1:30) and China's trade balance (4:00)."
  ],
  instrumenty: {
    sp500: { kurs: 7219.5, zmiana: -1.06, tydzien: -1.07, notka: "Trading Economics, po sesji. Szkic spadkowy: cel 7 211 blisko ceny, unieważnienie 7 372.", notka_en: "Trading Economics, after the session. Bearish draft: 7,211 target close to the price, invalidation 7,372.", zrodlo: 1 },
    nasdaq: { kurs: 26448, zmiana: -1.66, tydzien: -1.04, notka: "Trading Economics, po sesji. Szkic wzrostowy: cel 27 749, unieważnienie 26 167.", notka_en: "Trading Economics, after the session. Bullish draft: target 27,749, invalidation 26,167.", zrodlo: 1 },
    xauusd: { kurs: 3778.3, zmiana: -0.31, tydzien: 3.48, notka: "Szkic wzrostowy: cel 3 855, unieważnienie 3 631.", notka_en: "Bullish draft: target 3,855, invalidation 3,631.", zrodlo: 0 },
    eurusd: { kurs: 1.0869, zmiana: 0.4, tydzien: -0.59, notka: "Szkic spadkowy: cel 1,0762, unieważnienie 1,1023.", notka_en: "Bearish draft: target 1.0762, invalidation 1.1023.", zrodlo: 2 },
    gbpusd: { kurs: 1.2995, zmiana: 0.07, tydzien: -0.76, notka: "Szkic wzrostowy: cel 1,3095, unieważnienie 1,2949.", notka_en: "Bullish draft: target 1.3095, invalidation 1.2949.", zrodlo: 2 },
    usdjpy: { kurs: 160.39, zmiana: -0.19, tydzien: 0.53, notka: "Szkic wzrostowy: cel 162,83, unieważnienie 158,40.", notka_en: "Bullish draft: target 162.83, invalidation 158.40.", zrodlo: 2 },
    xagusd: { kurs: 45.3, zmiana: -2.02, tydzien: 3.57, notka: "Szkic spadkowy: cel 42,22, unieważnienie 46,82.", notka_en: "Bearish draft: target 42.22, invalidation 46.82.", zrodlo: 0 },
    usdpln: { kurs: 4.1055, zmiana: 0.0, tydzien: 0.64, notka: "Piątkowe zamknięcie (CNBC). Szkic spadkowy: cel 4,0114, unieważnienie 4,1127.", notka_en: "Friday's close (CNBC). Bearish draft: target 4.0114, invalidation 4.1127.", zrodlo: 5 },
    wti: { kurs: 81.25, zmiana: -2.29, tydzien: -2.2, notka: "Trading Economics (CFD). Szkic wzrostowy: cel 89,15, unieważnienie 82,28 (cena pod nim).", notka_en: "Trading Economics (CFD). Bullish draft: target 89.15, invalidation 82.28 (price below it).", zrodlo: 3 },
    dax: { kurs: 25807, zmiana: -0.42, tydzien: 1.44, notka: "Zamknięcie według Trading Economics. Szkic wzrostowy: cel 26 441, unieważnienie 25 603.", notka_en: "Close according to Trading Economics. Bullish draft: target 26,441, invalidation 25,603.", zrodlo: 4 },
    btcusd: { kurs: 47474, zmiana: 3.33, tydzien: -20.8, notka: "Gemini. Szkic spadkowy: cel 45 871, unieważnienie 50 730.", notka_en: "Gemini. Bearish draft: target 45,871, invalidation 50,730.", zrodlo: 6 }
  },
  kalendarz: [
    { dzien: "Wt 8 gru", wydarzenia: ["Japonia: PKB za III kw. (0:50)", "Australia: koniunktura NAB (1:30)", "Chiny: bilans handlowy (4:00)"] },
    { dzien: "Śr 9 gru", wydarzenia: ["USA: decyzja Fed (20:00)"] },
    { dzien: "Czw 10 gru", wydarzenia: ["USA: inflacja CPI (14:30)"] }
  ],
  zrodla: [
    { nazwa: "Trading Economics: złoto (7 gru 2026)", nazwa_en: "Trading Economics: gold (7 Dec 2026)", url: "https://tradingeconomics.com/commodity/gold" },
    { nazwa: "Trading Economics: giełda w USA (7 gru 2026)", nazwa_en: "Trading Economics: US stock market (7 Dec 2026)", url: "https://tradingeconomics.com/united-states/stock-market" },
    { nazwa: "Trading Economics: dolar amerykański (7 gru 2026)", nazwa_en: "Trading Economics: US dollar (7 Dec 2026)", url: "https://tradingeconomics.com/united-states/currency" },
    { nazwa: "Trading Economics: ropa naftowa (7 gru 2026)", nazwa_en: "Trading Economics: crude oil (7 Dec 2026)", url: "https://tradingeconomics.com/commodity/crude-oil" },
    { nazwa: "Trading Economics: DAX (7 gru 2026)", nazwa_en: "Trading Economics: DAX (7 Dec 2026)", url: "https://tradingeconomics.com/germany/stock-market" },
    { nazwa: "USD/PLN: zamknięcie CNBC", nazwa_en: "USD/PLN: CNBC close", url: "https://www.cnbc.com/quotes/PLN=" },
    { nazwa: "Gemini: notowanie BTC/USD (7 gru 2026)", nazwa_en: "Gemini: BTC/USD quote (7 Dec 2026)", url: "https://www.gemini.com/prices/bitcoin" },
    { nazwa: "Trading Economics: zamówienia w niemieckim przemyśle (październik 2026)", nazwa_en: "Trading Economics: German factory orders (October 2026)", url: "https://tradingeconomics.com/germany/factory-orders" },
    { nazwa: "Trading Economics: Week Ahead - Dec 7th (4 gru 2026)", nazwa_en: "Trading Economics: Week Ahead - Dec 7th (4 Dec 2026)", url: "https://tradingeconomics.com/articles/12042026175734.htm" },
    { nazwa: "Trading Economics: koniunktura NAB w Australii (kalendarz)", nazwa_en: "Trading Economics: Australia NAB business confidence (calendar)", url: "https://tradingeconomics.com/australia/business-confidence" }
  ]
};
