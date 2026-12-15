# Nauka bez chaosu — landing page

Responsywna, jednostronicowa strona sprzedażowa dla publikacji PDF „Nauka bez chaosu — przewodnik + zeszyt ćwiczeń”. Projekt nie zawiera pełnego pliku PDF.

## Uruchomienie lokalne

Otwórz `index.html` w przeglądarce albo uruchom prosty serwer w katalogu projektu:

```bash
python -m http.server 8000
```

Następnie przejdź pod `http://localhost:8000`.

## Podłączenie płatności

W pliku `index.html` znajdź sekcję `KONFIGURACJA SPRZEDAŻY` i uzupełnij:

```js
const PAYMENT_URL = "";
```

Wklej pełny adres koszyka / checkoutu z Naffy, Easycart lub innej wybranej platformy. Puste pole pozostawia bezpieczny tryb demonstracyjny — przycisk nie symuluje zakupu.

Na platformie sprzedażowej skonfiguruj produkt cyfrowy, cenę, dane sprzedawcy, komunikaty dla kupującego oraz automatyczne udostępnienie oryginalnego PDF po potwierdzeniu płatności.

## Przed publikacją uzupełnij

- cenę produktu w sekcji oferty;
- link do koszyka w `PAYMENT_URL`;
- dane sprzedawcy i kontakt;
- regulamin, politykę prywatności oraz informacje o prawach konsumenta;
- zasady i sposób dostarczenia pliku na platformie płatniczej.

## Publikacja

Projekt jest statyczny i nie wymaga procesu budowania. Można go opublikować na Netlify lub innym hostingu statycznym. W Netlify katalog publikacji to `.`.

## Bezpieczeństwo pliku

Kompletny e-book PDF nie znajduje się w repozytorium ani katalogu strony. Po zakupie powinien być dostarczany przez skonfigurowaną platformę sprzedażową. Podglądy arkuszy są wizualizacjami HTML, nie kopiami pełnych stron PDF.
