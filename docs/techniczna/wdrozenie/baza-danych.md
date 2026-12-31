# Baza danych

> **Opis ogólny.** Strona przedstawia rozwiązania typowe dla systemów ERP. Dostępność funkcji, nazwy i uprawnienia w Twojej instancji SELCOM mogą być inne.

Baza przechowuje dane biznesowe i konfigurację. Jej wydajność, dostępność i kopie bezpośrednio wpływają na cały system. Wspierany silnik i wersję potwierdź przed instalacją z dostawcą SELCOM.

## Przygotowanie

1. Zainstaluj wspieraną wersję silnika i aktualizacje bezpieczeństwa.
2. Utwórz osobną bazę dla każdej instancji.
3. Utwórz osobne konto techniczne aplikacji.
4. Nadaj tylko potrzebne uprawnienia.
5. Ogranicz dostęp sieciowy do serwera aplikacji i administratorów.
6. Ustaw kopie zapasowe i sprawdź ich odtworzenie.

## Baza lokalna czy oddzielny serwer

| Wariant | Zalety | Ograniczenia |
| --- | --- | --- |
| Ta sama maszyna | Prostsza instalacja, brak połączenia sieciowego między serwerami | Wspólne zasoby i jeden punkt awarii |
| Oddzielny serwer | Osobne zasoby, niezależne skalowanie | Większy koszt, konieczne zabezpieczenie sieci |

## Bieżące utrzymanie

- kontroluj wolne miejsce i tempo przyrostu danych,
- analizuj wolne zapytania,
- utrzymuj indeksy i statystyki zgodnie z zaleceniami silnika,
- sprawdzaj wynik zadań kopii zapasowych,
- nie zmieniaj danych bezpośrednio w tabelach. Pomijasz wtedy walidację i historię zmian aplikacji.
