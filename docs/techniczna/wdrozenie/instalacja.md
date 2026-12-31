# Instalacja

> **Opis ogólny.** Strona przedstawia rozwiązania typowe dla systemów ERP. Dostępność funkcji, nazwy i uprawnienia w Twojej instancji SELCOM mogą być inne.

Strona opisuje bezpieczny przebieg instalacji. Nazwy pakietów, polecenia i wartości konfiguracji weź z instrukcji dołączonej do konkretnego wydania SELCOM.

## Przed instalacją

- [ ] Sprzęt spełnia [wymagania](wymagania-sprzetowe.md).
- [ ] System operacyjny ma aktualizacje i poprawną strefę czasową.
- [ ] Przygotowano [bazę danych](baza-danych.md).
- [ ] Ustalono adres i certyfikat.
- [ ] Pobrano właściwy pakiet z zaufanego źródła.
- [ ] Przygotowano konto usługi bez zbędnych praw administratora.
- [ ] Ustalono miejsce przechowywania haseł i kluczy.

## Przebieg

1. Zapisz wersję i pochodzenie pakietu.
2. Rozpakuj lub zainstaluj aplikację w ustalonym katalogu.
3. Wprowadź konfigurację, w tym połączenie z bazą.
4. Ogranicz prawa do plików konfiguracyjnych.
5. Uruchom przygotowanie struktury bazy, jeśli wymaga tego wydanie.
6. Skonfiguruj automatyczny start usługi.
7. Skonfiguruj HTTPS i zaporę.
8. Uruchom aplikację i sprawdź logi.
9. Zmień dane początkowego administratora, jeśli istnieją.
10. Wykonaj [sprawdzenie po instalacji](sprawdzenie.md).

## Dokumentacja instalacji

Zapisz datę, osobę, wersję, serwer, adres instancji, lokalizację konfiguracji i kopii oraz odstępstwa od standardu. Haseł nie wpisuj do dokumentu. Wskaż tylko sejf, w którym się znajdują.
