# Obsługa błędów integracji

> **Opis ogólny.** Strona przedstawia rozwiązania typowe dla systemów ERP. Dostępność funkcji, nazwy i uprawnienia w Twojej instancji SELCOM mogą być inne.

## Czy ponawiać

| Odpowiedź | Działanie |
| --- | --- |
| 400 lub 422 | Popraw dane, nie ponawiaj bez zmian |
| 401 | Odnów uwierzytelnienie |
| 403 | Sprawdź uprawnienia |
| 404 | Sprawdź adres i identyfikator |
| 409 | Odczytaj aktualny stan i rozwiąż konflikt |
| 429 | Odczekaj, uwzględniając nagłówek Retry-After |
| 500, 502, 503, 504 | Ponów z rosnącym opóźnieniem i limitem prób |
| Brak odpowiedzi | Najpierw ustal, czy operacja się wykonała |

## Ochrona przed duplikatami

Brak odpowiedzi nie oznacza braku wykonania. Nadaj operacji stały identyfikator i używaj go przy każdej próbie. Odbiorca powinien rozpoznać powtórzenie i zwrócić wcześniejszy wynik.

## Po wyczerpaniu prób

1. Oznacz operację jako wymagającą uwagi.
2. Zachowaj dane potrzebne do ponowienia, bez sekretów.
3. Powiadom właściciela integracji.
4. Po usunięciu przyczyny ponów kontrolowaną partię.
5. Uzgodnij liczbę i sumy po obu stronach.
