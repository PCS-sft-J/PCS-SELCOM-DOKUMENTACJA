# Sieć i certyfikaty

> **Opis ogólny.** Strona przedstawia rozwiązania typowe dla systemów ERP. Dostępność funkcji, nazwy i uprawnienia w Twojej instancji SELCOM mogą być inne.

## Plan połączeń

Przed instalacją zapisz każde wymagane połączenie:

| Źródło | Cel | Do ustalenia |
| --- | --- | --- |
| Przeglądarka użytkownika | Instancja SELCOM | Adres, protokół i port |
| Instancja SELCOM | Baza danych | Serwer, port i szyfrowanie |
| Instancja SELCOM | Usługi zewnętrzne | Domeny, porty i ewentualny serwer proxy |
| Administrator | Serwer | VPN i sposób zdalnego dostępu |

## Adres instancji

Ustal jeden docelowy adres i nazwę DNS przed utworzeniem kont. Dostęp użytkownika może być skonfigurowany dla określonego adresu, więc zmiana domeny lub portu może wymagać zmiany konfiguracji. Zobacz [Logowanie](../../uzytkownik/pierwsze-kroki/logowanie.md).

## HTTPS

1. Uzyskaj certyfikat zgodny z nazwą używaną w przeglądarce.
2. Zainstaluj cały wymagany łańcuch certyfikatów.
3. Przekieruj HTTP na HTTPS, jeśli HTTP jest dostępne.
4. Wyłącz przestarzałe protokoły.
5. Ustaw przypomnienie przed końcem ważności i przetestuj odnowienie.

## Zapora

- Domyślnie blokuj ruch przychodzący i otwórz tylko wymagane porty.
- Nie wystawiaj bazy danych do internetu.
- Dostęp administracyjny zapewnij przez VPN lub ograniczoną listę adresów.
- Dokumentuj powód i właściciela każdej reguły.

## Diagnostyka w PowerShell

```powershell
# Sprawdzenie nazwy DNS
Resolve-DnsName selcom.example.com

# Sprawdzenie dostępności portu
Test-NetConnection selcom.example.com -Port 443
```

Zamień przykładową nazwę i port na wartości swojej instancji.
