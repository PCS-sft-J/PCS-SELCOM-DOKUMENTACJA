# Projektowanie integracji

> **Opis ogólny.** Strona przedstawia rozwiązania typowe dla systemów ERP. Dostępność funkcji, nazwy i uprawnienia w Twojej instancji SELCOM mogą być inne.

## Pytania na początek

- Który system jest źródłem prawdy dla danych?
- Jakie zdarzenie rozpoczyna wymianę?
- Jak szybko dane muszą dotrzeć?
- Co zrobić, gdy druga strona nie odpowiada?
- Kto otrzyma informację o błędzie?

## Sposoby wymiany

| Sposób | Kiedy pasuje | Na co uważać |
| --- | --- | --- |
| API | Szybka wymiana pojedynczych operacji | Limity, dostępność i wersje |
| Webhook | Powiadomienie o zdarzeniu | Podpis, duplikaty i kolejność |
| Kolejka | Duży ruch i praca niezależna od dostępności | Monitoring zaległości |
| Plik | Wymiana okresowa lub starszy system | Format, częściowy import i duplikaty |

Typowe integracje ERP obejmują bank, sklep internetowy, kuriera, system e-faktur, pocztę i hurtownię danych. Dostępność konkretnej integracji w SELCOM wymaga potwierdzenia.

## Mapowanie

Dla każdego pola opisz nazwę po obu stronach, format, wymagalność, wartość domyślną i regułę przekształcenia. Powiązuj rekordy po stabilnym identyfikatorze, a nie po nazwie.
