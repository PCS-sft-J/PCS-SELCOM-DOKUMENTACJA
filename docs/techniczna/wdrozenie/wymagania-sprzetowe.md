# Wymagania sprzętowe

Ta strona opisuje sprzęt potrzebny do postawienia instancji SELCOM. Sprawdź go przed rozpoczęciem instalacji.

Wymagania dotyczą maszyny, na której działa instancja SELCOM, a nie komputerów osób korzystających z systemu.

## Dostępność systemów

| System | Dostępność w Polsce |
| --- | --- |
| Windows | Dostępny |
| Linux | Niedostępny |

## Windows

| Element | Minimum | Zalecane |
| --- | --- | --- |
| Procesor Intel | Core i5-10400 lub nowszy, co najmniej 6 rdzeni | Core i5-12400 lub nowszy |
| Procesor AMD | Ryzen 5 3600 lub nowszy, co najmniej 6 rdzeni i 12 wątków | Ryzen 5 5600 lub nowszy |
| Pamięć RAM | 8 GB | 16 GB |
| Dysk | 250 GB | 500 GB |

Wystarczy jeden z podanych procesorów: Intel albo AMD.

## Linux

**Instancja SELCOM dla systemu Linux nie jest dostępna w Polsce.** Do wdrożenia w Polsce przygotuj maszynę z systemem Windows, zgodną z wymaganiami powyżej.

## Jak sprawdzić sprzęt w Windows

### W ustawieniach Windows

1. Otwórz **Ustawienia**, a następnie **System** i **Informacje**.
2. Odczytaj model procesora i ilość zainstalowanej pamięci RAM.
3. Wróć do sekcji **System** i otwórz **Pamięć**, aby sprawdzić pojemność i wolne miejsce na dysku.

Nazwy pozycji mogą się nieznacznie różnić zależnie od wersji Windows.

### W programie PowerShell

Otwórz PowerShell i wklej poniższe polecenia. Tylko odczytują informacje i niczego nie zmieniają.

```powershell
# Model procesora
(Get-CimInstance Win32_Processor).Name

# Zainstalowana pamięć RAM w GB
(Get-CimInstance Win32_PhysicalMemory | Measure-Object Capacity -Sum).Sum / 1GB

# Pojemność i wolne miejsce na dyskach lokalnych w GB
Get-CimInstance Win32_LogicalDisk -Filter "DriveType=3" |
    Select-Object DeviceID,
        @{ Name = "Pojemnosc"; Expression = { [math]::Round($_.Size / 1GB) } },
        @{ Name = "Wolne"; Expression = { [math]::Round($_.FreeSpace / 1GB) } }
```

## Jak odczytać wynik

### Model procesora

Porównaj cały model oraz liczbę rdzeni, a nie tylko nazwę serii. Do serii Core i5 i Ryzen 5 należą też słabsze procesory, które nie spełniają minimum.

| Przykładowy model | Rdzenie / wątki | Spełnia minimum |
| --- | --- | --- |
| Intel Core i5-9400 | 6 / 6 | Nie, starsza generacja |
| Intel Core i5-10210U | 4 / 8 | Nie, za mało rdzeni |
| Intel Core i5-10400 | 6 / 12 | Tak |
| Intel Core i5-12400 | 6 / 12 | Tak, zalecany |
| AMD Ryzen 5 3400G | 4 / 8 | Nie, za mało rdzeni |
| AMD Ryzen 5 3600 | 6 / 12 | Tak |
| AMD Ryzen 5 5600 | 6 / 12 | Tak, zalecany |

Liczbę rdzeni i wątków sprawdzisz poleceniem:

```powershell
Get-CimInstance Win32_Processor |
    Select-Object Name, NumberOfCores, NumberOfLogicalProcessors
```

### Pojemność dysku

Producenci dysków liczą 1 GB jako miliard bajtów, a Windows używa większej jednostki. Dlatego dysk sprzedawany jako 250 GB ma w Windows około 233 GB, a dysk 500 GB około 466 GB. To prawidłowy wynik.

## Lista kontrolna

- [ ] Maszyna działa pod kontrolą systemu Windows.
- [ ] Procesor to Intel Core i5-10400, AMD Ryzen 5 3600 lub nowszy i ma co najmniej 6 rdzeni.
- [ ] Zainstalowano co najmniej 8 GB pamięci RAM.
- [ ] Maszyna ma dysk o pojemności co najmniej 250 GB.
