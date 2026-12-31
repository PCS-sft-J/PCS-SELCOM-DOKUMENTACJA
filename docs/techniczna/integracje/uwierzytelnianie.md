# Uwierzytelnianie integracji

> **Opis ogólny.** Strona przedstawia rozwiązania typowe dla systemów ERP. Dostępność funkcji, nazwy i uprawnienia w Twojej instancji SELCOM mogą być inne.

| Metoda | Charakterystyka |
| --- | --- |
| Klucz API | Prosta, wymaga ochrony i regularnej wymiany |
| OAuth 2.0 | Tokeny o ograniczonym czasie i zakresie |
| Certyfikat klienta | Wzajemne potwierdzenie systemów |
| Podpis wiadomości | Potwierdza nadawcę i brak zmiany treści |

Tabela przedstawia popularne metody. Sprawdź, której wymaga konkretna integracja.

## Zasady

1. Utwórz osobne konto dla każdej integracji i środowiska.
2. Nadaj najmniejszy potrzebny zakres.
3. Przechowuj sekret w chronionym magazynie.
4. Przesyłaj go tylko przez HTTPS, nigdy w adresie URL.
5. Ustal termin i procedurę wymiany.
6. Po podejrzeniu wycieku natychmiast unieważnij dostęp.

Weryfikuj certyfikat serwera. Wyłączenie tej kontroli usuwa objaw, ale pozwala podszyć się pod drugą stronę.
