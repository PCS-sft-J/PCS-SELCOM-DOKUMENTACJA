# Warstwy i moduły

> **Opis ogólny.** Strona przedstawia rozwiązania typowe dla systemów ERP. Dostępność funkcji, nazwy i uprawnienia w Twojej instancji SELCOM mogą być inne.

Strona opisuje typową budowę webowego systemu ERP. Nie przedstawia wewnętrznej architektury SELCOM.

## Warstwy

| Warstwa | Odpowiedzialność |
| --- | --- |
| Interfejs | Widoki, formularze i reakcje na działania użytkownika |
| Aplikacja | Przebieg operacji, uprawnienia i transakcje |
| Domena | Reguły biznesowe |
| Dane | Zapis i odczyt z bazy |
| Integracje | Komunikacja z usługami zewnętrznymi |

## Granice modułów

- Moduł odpowiada za spójny obszar biznesowy i własne dane.
- Inne moduły korzystają z jego uzgodnionego interfejsu, a nie bezpośrednio z tabel.
- Wspólne elementy, np. tożsamość i logi, mają jedno źródło.
- Zależności powinny prowadzić w jedną stronę, bez cykli.

## Kiedy wydzielić moduł

Wydzielenie ma sens, gdy obszar ma własne reguły, właściciela, uprawnienia lub cykl wydań. Sam podział na mniejsze projekty bez wyraźnych granic zwiększa złożoność.
