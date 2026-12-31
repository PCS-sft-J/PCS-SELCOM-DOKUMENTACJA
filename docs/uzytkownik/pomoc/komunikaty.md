# Komunikaty i błędy

> **Opis ogólny.** Strona przedstawia rozwiązania typowe dla systemów ERP. Dostępność funkcji, nazwy i uprawnienia w Twojej instancji SELCOM mogą być inne.

Przeczytaj cały komunikat i zapisz jego dokładną treść. Poniższa tabela opisuje typowe sytuacje, a nie dosłowne komunikaty SELCOM.

| Sytuacja | Znaczenie | Pierwszy krok |
| --- | --- | --- |
| Brak dostępu | Konto nie ma prawa do widoku lub operacji | Sprawdź, czy używasz właściwego konta |
| Sesja wygasła | Trzeba zalogować się ponownie | Zaloguj się i sprawdź, czy dane zapisano |
| Nie znaleziono | Rekord usunięto lub adres jest błędny | Wróć do listy i wyszukaj rekord |
| Błąd walidacji | Dane nie spełniają zasad | Popraw wskazane pola |
| Konflikt danych | Ktoś zmienił ten sam rekord | Odśwież i porównaj zmiany |
| Przekroczono czas | Serwer nie odpowiedział na czas | Sprawdź wynik, zanim powtórzysz operację |
| Błąd serwera | Wystąpił problem po stronie systemu | Zapisz godzinę i zgłoś problem |

## Kody HTTP

| Kod | Znaczenie |
| --- | --- |
| 400 | Nieprawidłowe żądanie |
| 401 | Wymagane uwierzytelnienie |
| 403 | Brak uprawnienia |
| 404 | Nie znaleziono zasobu |
| 409 | Konflikt z aktualnym stanem danych |
| 429 | Zbyt wiele żądań |
| 500 | Wewnętrzny błąd serwera |
| 502, 503, 504 | Usługa pośrednia lub serwer są niedostępne albo nie odpowiedziały na czas |
