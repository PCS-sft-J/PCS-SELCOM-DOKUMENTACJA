# Środowisko developerskie

> **Opis ogólny.** Strona przedstawia rozwiązania typowe dla systemów ERP. Dostępność funkcji, nazwy i uprawnienia w Twojej instancji SELCOM mogą być inne.

## Przygotowanie

1. Uzyskaj dostęp do repozytorium i przeczytaj instrukcję projektu.
2. Zainstaluj wymagane narzędzia w ustalonych wersjach.
3. Utwórz lokalną lub testową bazę.
4. Skonfiguruj sekrety poza repozytorium.
5. Pobierz zależności i zbuduj projekt.
6. Uruchom testy, a potem aplikację.

## Rozdzielenie środowisk

| Środowisko | Przeznaczenie | Dane |
| --- | --- | --- |
| Developerskie | Tworzenie zmian | Sztuczne |
| Testowe | Integracja i testy | Sztuczne lub zanonimizowane |
| Przedprodukcyjne | Próba wydania | Zanonimizowane |
| Produkcyjne | Rzeczywista praca | Prawdziwe, chronione |

Nie używaj produkcyjnych kluczy lokalnie. Wyraźnie oznaczaj środowisko w interfejsie, aby uniknąć pomyłki.
