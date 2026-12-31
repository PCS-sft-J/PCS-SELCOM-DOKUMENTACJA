# Kopie zapasowe i odtwarzanie

> **Opis ogólny.** Strona przedstawia rozwiązania typowe dla systemów ERP. Dostępność funkcji, nazwy i uprawnienia w Twojej instancji SELCOM mogą być inne.

Kopia jest wiarygodna dopiero po udanym teście odtworzenia.

## Co objąć kopią

- bazę danych,
- pliki i załączniki,
- konfigurację,
- certyfikaty i klucze, w osobnym, chronionym miejscu,
- informacje o wersji i procedurę odtworzenia.

## Ustal dwa cele

| Cel | Pytanie | Przykład |
| --- | --- | --- |
| RPO | Ile danych możemy maksymalnie stracić? | 1 godzina |
| RTO | Jak szybko system musi wrócić do pracy? | 4 godziny |

Dzienna kopia nie wystarczy, gdy firma może stracić najwyżej godzinę pracy.

## Zasada 3-2-1

Przechowuj co najmniej **3** kopie danych, na **2** rodzajach nośników, z czego **1** poza główną lokalizacją. Jedna kopia powinna być odporna na usunięcie z przejętego konta administratora.

## Test odtworzenia

1. Przygotuj odizolowane środowisko.
2. Odtwórz bazę, pliki i konfigurację.
3. Wyłącz wysyłkę wiadomości i integracje produkcyjne.
4. Uruchom zgodną wersję aplikacji.
5. Sprawdź logowanie, liczbę rekordów i ostatnie dokumenty.
6. Zmierz czas i porównaj go z RTO.
7. Zapisz wynik i popraw procedurę.

Wykonuj test co najmniej raz na kwartał oraz po większej zmianie infrastruktury.
