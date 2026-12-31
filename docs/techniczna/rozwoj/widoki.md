# Widoki i nawigacja

> **Opis ogólny.** Strona przedstawia rozwiązania typowe dla systemów ERP. Dostępność funkcji, nazwy i uprawnienia w Twojej instancji SELCOM mogą być inne.

## Projekt widoku

1. Określ główne zadanie użytkownika.
2. Wybierz dane potrzebne do decyzji.
3. Ustal jedną główną akcję.
4. Zaprojektuj wszystkie stany.
5. Sprawdź uprawnienia na serwerze.

## Wymagane stany

| Stan | Co pokazać |
| --- | --- |
| Ładowanie | Informację, że trwa pobieranie |
| Dane | Treść i dostępne akcje |
| Brak danych | Przyczynę i możliwy następny krok |
| Błąd | Zrozumiały opis i ponowienie, jeśli jest bezpieczne |
| Brak dostępu | Informację bez ujawniania chronionych danych |

## Nawigacja

- Adres powinien jednoznacznie wskazywać widok i rekord.
- Odświeżenie strony nie powinno zmieniać danych.
- Sprawdzaj parametry i prawo do rekordu, także przy wejściu z bezpośredniego linku.
- Ostrzegaj przed utratą niezapisanych zmian.

## Dostępność

Zapewnij obsługę klawiaturą, widoczny fokus, etykiety pól, odpowiedni kontrast i tekstowy opis statusów. Nie przekazuj znaczenia wyłącznie kolorem.
