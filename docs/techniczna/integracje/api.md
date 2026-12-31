# Interfejsy API

> **Opis ogólny.** Strona przedstawia rozwiązania typowe dla systemów ERP. Dostępność funkcji, nazwy i uprawnienia w Twojej instancji SELCOM mogą być inne.

Strona przedstawia ogólne zasady API opartego na HTTP. Przykłady są fikcyjne i nie opisują adresów API SELCOM.

## Metody

| Metoda | Typowe użycie |
| --- | --- |
| GET | Odczyt |
| POST | Utworzenie lub uruchomienie operacji |
| PUT | Zastąpienie rekordu |
| PATCH | Zmiana wybranych pól |
| DELETE | Usunięcie |

## Przykład

```http
POST /przyklad/kontrahenci HTTP/1.1
Host: api.example.com
Authorization: Bearer [TOKEN]
Content-Type: application/json
Idempotency-Key: 6f1c2a34-0000-4000-8000-000000000001
```

```json
{
  "nazwa": "Przykładowa Firma",
  "kraj": "PL",
  "email": "biuro@example.com"
}
```

Przykładowa odpowiedź:

```json
{
  "id": "1001",
  "nazwa": "Przykładowa Firma",
  "status": "aktywny"
}
```

## Dobry kontrakt

- opisuje pola, typy, limity i wymagane uprawnienia,
- stronicuje długie listy,
- podaje daty w ISO 8601, a kwoty razem z walutą,
- zwraca stały kod błędu oraz identyfikator żądania,
- pozwala bezpiecznie ponowić operację tworzenia,
- zapowiada zmiany niezgodne i wersjonuje interfejs.
