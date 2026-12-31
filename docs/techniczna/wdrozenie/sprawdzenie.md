# Sprawdzenie po instalacji

> **Opis ogólny.** Strona przedstawia rozwiązania typowe dla systemów ERP. Dostępność funkcji, nazwy i uprawnienia w Twojej instancji SELCOM mogą być inne.

Wykonaj listę przed przekazaniem instancji użytkownikom. Używaj danych testowych.

## Dostęp

- [ ] Strona otwiera się pod docelowym adresem przez HTTPS.
- [ ] Przeglądarka nie zgłasza problemu z certyfikatem.
- [ ] Administrator i zwykły użytkownik mogą się zalogować.
- [ ] Zwykły użytkownik nie widzi funkcji administratora.
- [ ] Wylogowanie kończy sesję.

## Działanie

- [ ] Można dodać, odczytać i zmienić rekord testowy.
- [ ] Działają najważniejsze procesy i wydruki.
- [ ] Licencje modułów są prawidłowe.
- [ ] Integracje korzystają z właściwego środowiska.
- [ ] Daty, waluty i polskie znaki wyświetlają się poprawnie.

## Utrzymanie

- [ ] Usługa uruchamia się po restarcie serwera.
- [ ] Logi są zapisywane i nie zawierają haseł.
- [ ] Kopia zapasowa została wykonana i odtworzona w teście.
- [ ] Monitoring wysyła powiadomienie próbne.
- [ ] Usunięto konta i dane testowe.

Zapisz wynik każdego punktu, datę i osobę sprawdzającą. Problemy krytyczne usuń przed uruchomieniem produkcyjnym.
