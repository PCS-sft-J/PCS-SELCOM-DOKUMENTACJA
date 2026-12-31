# Logi

> **Opis ogólny.** Strona przedstawia rozwiązania typowe dla systemów ERP. Dostępność funkcji, nazwy i uprawnienia w Twojej instancji SELCOM mogą być inne.

Logi opisują zdarzenia w aplikacji i pomagają odtworzyć przebieg błędu.

| Poziom | Znaczenie |
| --- | --- |
| Debug | Szczegóły potrzebne podczas diagnozy |
| Information | Normalne zdarzenie |
| Warning | Nietypowa sytuacja, system działa dalej |
| Error | Operacja się nie powiodła |
| Critical | Awaria zagrażająca działaniu systemu |

## Analiza

1. Ustal godzinę problemu i strefę czasową logu.
2. Zacznij od pierwszego błędu, a nie ostatniego. Kolejne mogą być skutkiem.
3. Odczytaj wyjątek główny i wewnętrzny.
4. Powiąż wpisy po identyfikatorze żądania, jeśli jest dostępny.
5. Porównaj zapis z poprawnym wykonaniem.

## Przeszukiwanie w PowerShell

```powershell
# Ostatnie 200 wierszy
Get-Content .\aplikacja.log -Tail 200

# Błędy z trzema wierszami przed i po
Select-String -Path .\aplikacja.log -Pattern "Error|Critical" -Context 3,3
```

Nazwa pliku jest przykładowa.

## Zasady

- nie zapisuj haseł, tokenów ani pełnych danych osobowych,
- ogranicz dostęp do logów,
- ustaw rotację i okres przechowywania,
- włącz poziom Debug tylko na czas potrzebny do diagnozy.
