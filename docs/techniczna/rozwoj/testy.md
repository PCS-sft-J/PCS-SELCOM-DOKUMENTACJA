# Testy i publikacja

> **Opis ogólny.** Strona przedstawia rozwiązania typowe dla systemów ERP. Dostępność funkcji, nazwy i uprawnienia w Twojej instancji SELCOM mogą być inne.

## Rodzaje testów

| Test | Co sprawdza |
| --- | --- |
| Jednostkowy | Pojedynczą regułę |
| Integracyjny | Współpracę z bazą lub usługą |
| Kompleksowy | Cały proces użytkownika |
| Uprawnień | Brak dostępu dla nieuprawnionych ról |
| Wydajnościowy | Zachowanie przy dużych danych i ruchu |
| Regresji | Czy zmiana nie zepsuła istniejących funkcji |

## Przypadki, o których łatwo zapomnieć

- puste, długie i nietypowe wartości,
- zaokrąglenia, korekty i różne waluty,
- przełom miesiąca, roku i zmiana czasu,
- równoczesna edycja,
- ponowienie tego samego żądania,
- awaria usługi zewnętrznej w połowie operacji.

## Publikacja

1. Zbuduj wersję z zatwierdzonego kodu.
2. Uruchom testy automatyczne.
3. Wdróż ten sam pakiet na środowisko testowe.
4. Wykonaj testy akceptacyjne.
5. Przygotuj opis zmian i plan wycofania.
6. Opublikuj na produkcji i sprawdź kluczowe procesy.

Numer wersji powinien jednoznacznie wskazywać kod, z którego powstał pakiet.
