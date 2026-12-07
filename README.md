# MeuProjeto — Backend + Frontend

Dois projetos ASP.NET Core 11 independentes, sem pacotes NuGet extra. Consome a [API-FOOTBALL](https://www.api-football.com/documentation-v3).

## Executar (dois terminais)
```
dotnet watch --project Backend run      # API:      http://localhost:5000
dotnet watch --project Frontend run     # Frontend: http://localhost:5001
```
O endereço do Backend usado pelo frontend está em `Frontend/wwwroot/js/config.js`.
Se a porta do seu Backend for outra (ver `Backend/Properties/launchSettings.json`), altere esse ficheiro.

### Chave da API-FOOTBALL
```
dotnet user-secrets set "ApiFootball:ApiKey" "A_SUA_CHAVE" --project Backend
```
`LeagueId` (94 = Primeira Liga) e `Season` estão em `Backend/appsettings.json`.

### Sem chave / sem rede: API simulada (dados inventados)
```
ApiFootball__Simulacao=true dotnet watch --project Backend run        # PowerShell: $env:ApiFootball__Simulacao="true"
```

## Backend
```
Controllers/    FutebolController      endpoints INTERNOS (frontend -> backend); decide Service ou Repository
                TratadorDeExcecoes     erros -> respostas HTTP (404/409/502/504)
Services/       FutebolService         endpoints EXTERNOS (backend -> API-FOOTBALL), com cache em memória
                EquipaService, ConfrontoService   regras da aplicação
Responses/      Dtos.cs + Mapeador.cs  o JSON enviado ao frontend
Repositories/   IRepositorioUtilizador contrato dos dados
                RepositorioJson        implementação provisória (memória + ficheiro JSON)
Simulation/     API-FOOTBALL falsa para testes
```
CORS: em desenvolvimento aceita qualquer origem; em produção só as de `Cors:Origens` (`appsettings.json`).

## Requisições
| # | Endpoint interno (`api/futebol/...`) | Destino | Endpoint externo (API-FOOTBALL) |
|---|---|---|---|
| 1 | `GET equipas?nome=` | Service | `teams?league&season` |
| 2 | `POST equipas/{id}/seguir` | Service, depois Repository | `teams?league&season` (valida que a equipa é da liga) |
| 2 | `DELETE equipas/{id}/seguir` | Repository | — |
| 2 | `GET equipas/seguidas` | Repository | — |
| 3 | `GET equipas/{id}/confrontos` | Service (exige seguir) | `fixtures?team&league&season` |
| 4 | `POST confrontos/{id}/assistido` | Service, depois Repository | `fixtures?id` |
| 4 | `DELETE confrontos/{id}/assistido` | Repository | — |
| 5 | `GET historico` | Repository | — (guarda uma cópia do jogo) |

Regras: só se vê confrontos de equipas seguidas (409); só se marca jogos **terminados** (FT/AET/PEN) de equipas seguidas (409).
Deixar de seguir não apaga o histórico. Testes manuais: `Backend/Futebol.http`.

## Controlar o JSON enviado ao frontend
- `Backend/Responses/Dtos.cs`: os campos que o frontend recebe.
- `Backend/Responses/Mapeador.cs`: de onde vem cada campo no JSON da API (`Logo: item.Texto("team", "logo")`). Caminhos inexistentes dão `null`.
- O que é guardado tem formato próprio em `Repositories/Registros.cs`.

## Persistência
`RepositorioJson` guarda tudo em memória e grava `Backend/dados/utilizadores.json` a cada alteração (atómico). A pasta `dados/` está
excluída no `Backend.csproj` para o `dotnet watch` não reiniciar a cada gravação. Quem fizer a base de dados implementa
`IRepositorioUtilizador` e troca uma linha em `Backend/Program.cs`.

## Frontend
`wwwroot/index.html`, `css/style.css`, `js/main.js` (entrada) → `js/App.js` (ecrã) → `js/Services/FutebolService.js` (único ficheiro que fala com o backend).

## Utilizador
Sem login: o cabeçalho `X-Utilizador-Id` identifica o utilizador (por omissão `demo`). Ver `UtilizadorId` em `FutebolController`.

## Encaixar na sua solução existente
Os ficheiros estão pela mesma estrutura da sua árvore. No `Backend.csproj` mantenha o seu e acrescente (ver o `Backend.csproj` deste zip):
`UserSecretsId` e `<Content Remove="dados/**" /><None Remove="dados/**" />`. Pode apagar `WeatherForecast*` e `WebApplication1.http`.
Se o namespace raiz do seu Backend não for `Backend`, ajuste os `using`/`namespace`.
