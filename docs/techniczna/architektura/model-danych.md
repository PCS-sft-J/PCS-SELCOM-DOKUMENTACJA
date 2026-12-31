# Model danych

> **Opis ogólny.** Strona przedstawia rozwiązania typowe dla systemów ERP. Dostępność funkcji, nazwy i uprawnienia w Twojej instancji SELCOM mogą być inne.

## Rodzaje danych

| Rodzaj | Przykład | Cechy |
| --- | --- | --- |
| Kartoteki | Kontrahent, produkt | Długo używane i współdzielone |
| Dokumenty | Zamówienie, faktura | Mają numer, daty, pozycje i status |
| Operacje | Płatność, ruch magazynowy | Pokazują zmianę w czasie |
| Słowniki | Waluty, jednostki, stawki | Ograniczają dozwolone wartości |
| Historia | Zmiana statusu | Umożliwia kontrolę |

## Zasady

- Kwoty zapisuj w typie dziesiętnym, a nie zmiennoprzecinkowym.
- Razem z kwotą przechowuj walutę.
- Zachowuj na dokumencie dane z chwili wystawienia.
- Rozróżniaj datę biznesową od czasu zapisu.
- Czas techniczny zapisuj jednoznacznie, np. w UTC.
- Chroń numery i identyfikatory ograniczeniem unikalności w bazie.
- Wykrywaj równoczesną zmianę rekordu przez wersję wiersza.
- Zatwierdzone dokumenty koryguj, zamiast nadpisywać.

## Numer dokumentu

Oddziel techniczny identyfikator od numeru widocznego dla użytkownika. Nadawanie numeru musi być odporne na równoczesne zatwierdzanie przez kilka osób.
