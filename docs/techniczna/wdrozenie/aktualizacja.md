# Aktualizacja i wycofanie zmian

> **Opis ogólny.** Strona przedstawia rozwiązania typowe dla systemów ERP. Dostępność funkcji, nazwy i uprawnienia w Twojej instancji SELCOM mogą być inne.

Każdą aktualizację najpierw sprawdź na środowisku testowym zbliżonym do produkcyjnego.

## Przed aktualizacją

1. Przeczytaj informacje o wydaniu i wymagane kroki pośrednie.
2. Sprawdź zgodność modułów, bazy i integracji.
3. Ustal okno serwisowe i powiadom użytkowników.
4. Zapisz bieżącą wersję.
5. Wykonaj kopię bazy, plików i konfiguracji.
6. Sprawdź możliwość odtworzenia kopii.

## Aktualizacja

1. Zablokuj pracę użytkowników.
2. Zatrzymaj aplikację i zadania w tle.
3. Zainstaluj nową wersję zgodnie z instrukcją wydania.
4. Zaktualizuj strukturę bazy, jeśli jest to wymagane.
5. Uruchom aplikację i sprawdź logi.
6. Wykonaj krótką listę testów.
7. Przywróć dostęp i obserwuj system.

## Kiedy wycofać

Ustal warunki wcześniej, np. brak możliwości logowania, błędne dane lub niedziałający proces krytyczny po upływie określonego czasu.

Starsza wersja aplikacji może nie działać z bazą zmienioną przez aktualizację. Wycofanie zwykle wymaga więc przywrócenia aplikacji **i** odpowiadającej jej kopii bazy. Dane dodane po kopii trzeba wtedy wprowadzić ponownie.
