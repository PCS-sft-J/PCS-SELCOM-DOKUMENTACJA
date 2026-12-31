# Przepływ danych

> **Opis ogólny.** Strona przedstawia rozwiązania typowe dla systemów ERP. Dostępność funkcji, nazwy i uprawnienia w Twojej instancji SELCOM mogą być inne.

## Typowe żądanie

1. Przeglądarka wysyła żądanie przez HTTPS.
2. Serwer rozpoznaje sesję i użytkownika.
3. System sprawdza uprawnienia, a w razie potrzeby licencję.
4. Dane wejściowe przechodzą walidację.
5. Logika biznesowa wykonuje operację.
6. Zmiany są zapisywane w transakcji.
7. System rejestruje ważne zdarzenie.
8. Użytkownik otrzymuje wynik.

Uprawnienia i dane zawsze sprawdzaj na serwerze. Ukrycie przycisku w interfejsie nie jest zabezpieczeniem.

## Transakcje

Operacje, które muszą udać się razem, powinny należeć do jednej transakcji. Przykład: zatwierdzenie wydania i zmiana stanu magazynu. Nie utrzymuj transakcji bazy podczas oczekiwania na usługę zewnętrzną.

## Zadania w tle

Dłuższe operacje, np. importy i wysyłki, warto wykonywać w tle. Zadanie powinno mieć status, limit ponowień i ochronę przed podwójnym wykonaniem.
