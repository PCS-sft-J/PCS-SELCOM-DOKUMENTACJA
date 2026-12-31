# Formularze i walidacja

> **Opis ogólny.** Strona przedstawia rozwiązania typowe dla systemów ERP. Dostępność funkcji, nazwy i uprawnienia w Twojej instancji SELCOM mogą być inne.

## Poziomy walidacji

| Poziom | Przykład |
| --- | --- |
| Pole | Wymagana nazwa, poprawna data |
| Formularz | Data końca nie wcześniejsza od początku |
| Reguła biznesowa | Rabat w granicach uprawnień |
| Baza danych | Unikalny numer dokumentu |

Walidacja w przeglądarce przyspiesza pracę, ale walidacja na serwerze jest obowiązkowa.

## Bezpieczny zapis

1. Przyjmij tylko oczekiwane pola.
2. Sprawdź sesję, uprawnienia i ochronę przed CSRF.
3. Zweryfikuj format i reguły.
4. Sprawdź wersję edytowanego rekordu.
5. Zapisz dane w transakcji.
6. Zwróć jednoznaczny wynik.

Zabezpiecz operację przed podwójnym wysłaniem. Samo wyłączenie przycisku nie wystarczy, gdy żądanie zostanie ponowione przez sieć.

## Komunikaty

Dobry komunikat wskazuje pole i rozwiązanie, np. „Podaj termin płatności nie wcześniejszy niż data wystawienia”. Szczegóły techniczne zapisuj w logu, a nie w interfejsie.
