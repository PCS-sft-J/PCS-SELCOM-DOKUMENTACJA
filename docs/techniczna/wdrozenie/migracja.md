# Migracja danych

> **Opis ogólny.** Strona przedstawia rozwiązania typowe dla systemów ERP. Dostępność funkcji, nazwy i uprawnienia w Twojej instancji SELCOM mogą być inne.

Migracja przenosi wybrane dane z poprzedniego systemu lub plików. Najpierw popraw ich jakość, bo import utrwali istniejące błędy.

## Co przenosić

| Dane | Typowa decyzja |
| --- | --- |
| Aktywni kontrahenci i produkty | Przenieść po usunięciu duplikatów |
| Otwarte należności i zobowiązania | Przenieść i uzgodnić |
| Stany magazynowe | Przenieść na ustalony dzień |
| Bilans otwarcia | Przygotować z księgowością |
| Stara historia | Przenieść, zarchiwizować lub zostawić do odczytu |

## Przebieg

1. Określ zakres i właściciela każdego zbioru.
2. Przygotuj mapowanie pól źródłowych na docelowe.
3. Wyczyść duplikaty i wartości nieprawidłowe.
4. Wykonaj import na środowisku testowym.
5. Porównaj liczbę rekordów, sumy i wybrane przykłady.
6. Popraw błędy i powtórz próbę.
7. Zablokuj zmiany w starym systemie przed importem końcowym.
8. Uzyskaj pisemną akceptację wyników.

## Kontrola

- liczba rekordów wejściowych, zaimportowanych i odrzuconych,
- suma należności i zobowiązań,
- ilość i wartość zapasów,
- polskie znaki, daty i separatory dziesiętne,
- losowa próbka oraz przypadki nietypowe.
