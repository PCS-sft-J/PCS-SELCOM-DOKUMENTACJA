# Standardy kodu

> **Opis ogólny.** Strona przedstawia rozwiązania typowe dla systemów ERP. Dostępność funkcji, nazwy i uprawnienia w Twojej instancji SELCOM mogą być inne.

## Podstawy

- Nazwy powinny opisywać znaczenie biznesowe.
- Metoda powinna mieć jedną czytelną odpowiedzialność.
- Regułę biznesową utrzymuj w jednym miejscu.
- Komentarz ma wyjaśniać powód, a nie powtarzać kod.
- Nie ukrywaj wyjątków. Obsłuż je albo przekaż dalej z kontekstem.

## Bezpieczeństwo

- Używaj zapytań parametryzowanych.
- Koduj dane wyświetlane w HTML.
- Sprawdzaj dostęp do konkretnego rekordu, a nie tylko do ekranu.
- Ogranicz typ i rozmiar przesyłanych plików.
- Nie zapisuj sekretów w kodzie, logach ani komunikatach.
- Aktualizuj zależności i sprawdzaj znane podatności.

## Przegląd zmiany

- [ ] Zmiana rozwiązuje opisany problem.
- [ ] Dodano testy ważnych przypadków.
- [ ] Sprawdzono uprawnienia i błędne dane.
- [ ] Migracja bazy jest bezpieczna dla istniejących danych.
- [ ] Zaktualizowano dokumentację.
- [ ] W kodzie nie ma sekretów ani danych klientów.
