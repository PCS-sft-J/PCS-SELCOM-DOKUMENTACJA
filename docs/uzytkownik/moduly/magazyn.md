# Magazyn

> **Opis ogólny.** Strona przedstawia rozwiązania typowe dla systemów ERP. Dostępność funkcji, nazwy i uprawnienia w Twojej instancji SELCOM mogą być inne.

Obszar magazynowy pokazuje, co firma ma na stanie, gdzie to jest i jakie operacje zmieniły ilość.

## Typowe dokumenty

| Dokument | Skutek |
| --- | --- |
| PZ, przyjęcie zewnętrzne | Zwiększa stan po dostawie |
| WZ, wydanie zewnętrzne | Zmniejsza stan po wydaniu odbiorcy |
| MM, przesunięcie | Przenosi towar między magazynami |
| PW, przychód wewnętrzny | Zwiększa stan z przyczyny wewnętrznej, np. produkcji |
| RW, rozchód wewnętrzny | Zmniejsza stan na potrzeby firmy |

## Rodzaje stanów

- **Stan fizyczny**: ilość znajdująca się w magazynie.
- **Rezerwacja**: ilość przeznaczona do konkretnych zamówień.
- **Stan dostępny**: zwykle stan fizyczny pomniejszony o rezerwacje.
- **W drodze**: towar zamówiony, ale jeszcze nieprzyjęty.

Przykład: przy 100 sztukach na stanie i 30 zarezerwowanych dostępnych jest 70.

## Przyjęcie dostawy

1. Znajdź zamówienie do dostawcy.
2. Policz towar i sprawdź jego stan.
3. Wprowadź rzeczywistą ilość, a w razie potrzeby partię, numer seryjny i termin ważności.
4. Opisz braki lub uszkodzenia.
5. Zatwierdź przyjęcie i odłóż towar we wskazane miejsce.

## Typowe problemy

| Problem | Co sprawdzić |
| --- | --- |
| Towar jest na półce, ale system go nie pokazuje | Niezatwierdzone przyjęcie, inny magazyn lub partię |
| Nie można wydać towaru | Rezerwacje, blokadę jakościową i stan dostępny |
| Stan ujemny | Kolejność i daty dokumentów |

Sposób liczenia stanów opisuje [Inwentaryzacja](../procesy/inwentaryzacja.md).
