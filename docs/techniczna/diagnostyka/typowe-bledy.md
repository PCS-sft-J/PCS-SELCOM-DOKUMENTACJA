# Typowe błędy

> **Opis ogólny.** Strona przedstawia rozwiązania typowe dla systemów ERP. Dostępność funkcji, nazwy i uprawnienia w Twojej instancji SELCOM mogą być inne.

| Objaw | Możliwe przyczyny | Co sprawdzić |
| --- | --- | --- |
| Aplikacja się nie uruchamia | Konfiguracja, zajęty port, brak zależności lub praw | Pierwszy błąd w logu, port i konto usługi |
| Brak połączenia z bazą | Adres, hasło, zapora lub zatrzymana usługa | Połączenie z serwera aplikacji |
| Ostrzeżenie o certyfikacie | Wygasł, ma inną nazwę lub niepełny łańcuch | Datę, nazwę i wystawcę |
| Poprawne hasło nie działa | Zablokowane konto lub dostęp dla innego adresu | Stan konta i adres logowania |
| Błąd 403 | Rola, licencja lub ograniczenie adresu | Uprawnienia do konkretnej operacji |
| Błąd 404 | Adres, brak modułu lub błąd wdrożenia | Ścieżkę i zainstalowane moduły |
| Błąd 500 | Nieobsłużony problem w aplikacji | Log z dokładnej godziny |
| Błąd 502 lub 503 | Aplikacja zatrzymana albo przeciążona | Usługę, zasoby i serwer pośredniczący |
| Wolne działanie | Zapytania, zasoby, sieć lub zadania w tle | Moment, zasięg i użycie zasobów |
| Integracja nie działa | Token, sieć, format lub awaria drugiej strony | Kod i treść odpowiedzi |

## Zajęty port w Windows

```powershell
# Zamień 443 na sprawdzany port
Get-NetTCPConnection -LocalPort 443 -State Listen |
    Select-Object LocalAddress, LocalPort, OwningProcess
```

Przed zatrzymaniem procesu ustal, do czego należy.
