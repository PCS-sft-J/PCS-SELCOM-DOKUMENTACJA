# Import i eksport plików

> **Opis ogólny.** Strona przedstawia rozwiązania typowe dla systemów ERP. Dostępność funkcji, nazwy i uprawnienia w Twojej instancji SELCOM mogą być inne.

## Specyfikacja

Przed wymianą ustal format, kodowanie, separator, zapis dat i liczb, kolumny wymagane, nazwę pliku, harmonogram i sposób przekazania.

```csv
kod;nazwa;jednostka;cena_netto;waluta
TEST-001;Produkt testowy;szt.;100,00;PLN
```

## Bezpieczny import

1. Sprawdź nadawcę, rozmiar i typ pliku.
2. Zweryfikuj strukturę przed zapisem danych.
3. Pokaż podsumowanie i błędy z numerem wiersza.
4. Ustal, czy błąd odrzuca cały plik, czy jeden rekord.
5. Zablokuj ponowny import tego samego pliku.
6. Zapisz wynik i zachowaj oryginał przez ustalony czas.

## Typowe problemy

| Problem | Przyczyna |
| --- | --- |
| Błędne polskie znaki | Niezgodne kodowanie, najlepiej uzgodnić UTF-8 |
| Kwota sto razy większa | Pomylony separator dziesiętny |
| Zniknęły zera na początku kodu | Arkusz potraktował kod jako liczbę |
| Zamieniony dzień i miesiąc | Niejednoznaczny format daty |

Pliki XML odczytuj z wyłączonymi zewnętrznymi encjami i sprawdzaj ze schematem, jeśli jest dostępny.
