// src/data/dane.js
export const miastaDane = [
  {
    id: 1,
    nazwa: "Wrocław",
    temp: 15,
    opis: "Słonecznie",
    ikona: "☀️", 
    wiatr: 12,
    kierunekWiatru: "NW",
    zachmurzenie: 10,
    opady: { szansa: 0, rodzaj: "brak", ilosc: 0 },
    prognoza: [
      { dzien: "Jutro", temp: 16, opis: "Słonecznie" },
      { dzien: "Pojutrze", temp: 14, opis: "Chmury" },
      { dzien: "Dzień 3", temp: 12, opis: "Deszcz" },
      { dzien: "Dzień 4", temp: 10, opis: "Deszcz" },
      { dzien: "Dzień 5", temp: 11, opis: "Chmury" },
    ]
  },
  {
    id: 2,
    nazwa: "Londyn",
    temp: 8,
    opis: "Deszczowo",
    ikona: "🌧️",
    wiatr: 25,
    kierunekWiatru: "W",
    zachmurzenie: 90,
    opady: { szansa: 80, rodzaj: "deszcz", ilosc: 5.5 },
    prognoza: [
      { dzien: "Jutro", temp: 9, opis: "Deszcz" },
      { dzien: "Pojutrze", temp: 9, opis: "Deszcz" },
      { dzien: "Dzień 3", temp: 10, opis: "Chmury" },
      { dzien: "Dzień 4", temp: 11, opis: "Słońce" },
      { dzien: "Dzień 5", temp: 12, opis: "Słońce" },
    ]
  },
  {
    id: 3,
    nazwa: "Madryt",
    temp: 25,
    opis: "Upał",
    ikona: "🔥",
    wiatr: 5,
    kierunekWiatru: "S",
    zachmurzenie: 0,
    opady: { szansa: 0, rodzaj: "brak", ilosc: 0 },
    prognoza: [
        { dzien: "Jutro", temp: 26, opis: "Upał" },
        { dzien: "Pojutrze", temp: 27, opis: "Upał" },
        { dzien: "Dzień 3", temp: 25, opis: "Słońce" },
        { dzien: "Dzień 4", temp: 24, opis: "Słońce" },
        { dzien: "Dzień 5", temp: 23, opis: "Słońce" },
    ]
  },
  {
    id: 4,
    nazwa: "Oslo",
    temp: -2,
    opis: "Śnieg",
    ikona: "❄️",
    wiatr: 30,
    kierunekWiatru: "N",
    zachmurzenie: 100,
    opady: { szansa: 90, rodzaj: "śnieg", ilosc: 10 },
    prognoza: [
        { dzien: "Jutro", temp: -3, opis: "Śnieg" },
        { dzien: "Pojutrze", temp: -5, opis: "Śnieg" },
        { dzien: "Dzień 3", temp: -2, opis: "Chmury" },
        { dzien: "Dzień 4", temp: 0, opis: "Słońce" },
        { dzien: "Dzień 5", temp: 1, opis: "Słońce" },
    ]
  },
  {
    id: 5,
    nazwa: "Berlin",
    temp: 12,
    opis: "Pochmurno",
    ikona: "☁️",
    wiatr: 10,
    kierunekWiatru: "E",
    zachmurzenie: 60,
    opady: { szansa: 20, rodzaj: "mżawka", ilosc: 0.5 },
    prognoza: [
        { dzien: "Jutro", temp: 13, opis: "Chmury" },
        { dzien: "Pojutrze", temp: 14, opis: "Słońce" },
        { dzien: "Dzień 3", temp: 15, opis: "Deszcz" },
        { dzien: "Dzień 4", temp: 12, opis: "Chmury" },
        { dzien: "Dzień 5", temp: 11, opis: "Chmury" },
    ]
  }
];