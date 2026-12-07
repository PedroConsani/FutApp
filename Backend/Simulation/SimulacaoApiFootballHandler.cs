using System.Net;
using System.Text;
using System.Text.Json;
using System.Web;

namespace Backend.Simulation;

/// <summary>
/// Faz de API-FOOTBALL: devolve JSON no mesmo formato (teams e fixtures) sem rede nem chave.
/// Os dados são inventados (ids e resultados): servem só para testar. Ativar com ApiFootball:Simulacao = true.
/// O calendário é calculado em relação a hoje, por isso há sempre jogos passados e futuros.
/// </summary>
public class SimulacaoApiFootballHandler : HttpMessageHandler
{
    private record Clube(int Id, string Nome, string Codigo, string Cidade, string Estadio);

    private static readonly Clube[] Clubes =
    [
        new(1001, "Benfica", "BEN", "Lisboa", "Estádio da Luz"),
        new(1002, "FC Porto", "POR", "Porto", "Estádio do Dragão"),
        new(1003, "Sporting CP", "SCP", "Lisboa", "Estádio José Alvalade"),
        new(1004, "Braga", "BRA", "Braga", "Estádio Municipal de Braga"),
        new(1005, "Vitória de Guimarães", "VSC", "Guimarães", "Estádio D. Afonso Henriques"),
        new(1006, "Famalicão", "FAM", "Vila Nova de Famalicão", "Estádio Municipal 22 de Junho"),
        new(1007, "Gil Vicente", "GIL", "Barcelos", "Estádio Cidade de Barcelos"),
        new(1008, "Estoril", "EST", "Estoril", "Estádio António Coimbra da Mota"),
        new(1009, "Moreirense", "MOR", "Moreira de Cónegos", "Parque de Jogos Comendador Joaquim de Almeida Freitas"),
        new(1010, "Rio Ave", "RIO", "Vila do Conde", "Estádio dos Arcos"),
        new(1011, "Santa Clara", "SAC", "Ponta Delgada", "Estádio de São Miguel"),
        new(1012, "Arouca", "ARO", "Arouca", "Estádio Municipal de Arouca"),
        new(1013, "Casa Pia", "CPI", "Lisboa", "Estádio Pina Manique"),
        new(1014, "Nacional", "NAC", "Funchal", "Estádio da Madeira"),
        new(1015, "Alverca", "ALV", "Alverca do Ribatejo", "Complexo Desportivo do Alverca"),
        new(1016, "Tondela", "TON", "Tondela", "Estádio João Cardoso"),
        new(1017, "Estrela da Amadora", "AMA", "Amadora", "Estádio José Gomes"),
        new(1018, "AVS", "AVS", "Vila das Aves", "Estádio do CD Aves"),
    ];

    private record Jogo(int Id, int Ronda, DateTimeOffset Data, Clube Casa, Clube Fora, int GolosCasa, int GolosFora);

    private static readonly Lazy<List<Jogo>> Calendario = new(GerarCalendario);

    protected override Task<HttpResponseMessage> SendAsync(HttpRequestMessage pedido, CancellationToken ct)
    {
        var uri = pedido.RequestUri!;
        var q = HttpUtility.ParseQueryString(uri.Query);
        var recurso = uri.AbsolutePath.Trim('/');

        object resposta = recurso switch
        {
            "teams" => Embrulhar(recurso, Clubes.Select(ItemEquipa)),
            "fixtures" => Embrulhar(recurso, FiltrarJogos(q).Select(ItemJogo)),
            _ => new { errors = new { endpoint = "Endpoint simulado inexistente." }, response = Array.Empty<object>() }
        };
        return Task.FromResult(new HttpResponseMessage(HttpStatusCode.OK)
        {
            Content = new StringContent(JsonSerializer.Serialize(resposta), Encoding.UTF8, "application/json")
        });
    }

    private static object Embrulhar(string recurso, IEnumerable<object> itens)
    {
        var lista = itens.ToList();
        return new { get = recurso, errors = Array.Empty<string>(), results = lista.Count, response = lista };
    }

    private static IEnumerable<Jogo> FiltrarJogos(System.Collections.Specialized.NameValueCollection q)
    {
        IEnumerable<Jogo> jogos = Calendario.Value;
        if (int.TryParse(q["id"], out var id)) jogos = jogos.Where(j => j.Id == id);
        if (int.TryParse(q["team"], out var equipa)) jogos = jogos.Where(j => j.Casa.Id == equipa || j.Fora.Id == equipa);
        return jogos;
    }

    private static object ItemEquipa(Clube c) => new
    {
        team = new { id = c.Id, name = c.Nome, code = c.Codigo, country = "Portugal", founded = (int?)null, national = false, logo = (string?)null },
        venue = new { id = c.Id + 5000, name = c.Estadio, city = c.Cidade }
    };

    private static object ItemJogo(Jogo j)
    {
        var terminado = j.Data.AddHours(2) <= DateTimeOffset.UtcNow;
        return new
        {
            fixture = new
            {
                id = j.Id,
                date = j.Data.ToString("yyyy-MM-ddTHH:mm:sszzz"),
                venue = new { name = j.Casa.Estadio, city = j.Casa.Cidade },
                status = terminado ? new { @long = "Match Finished", @short = "FT" } : new { @long = "Not Started", @short = "NS" }
            },
            league = new { id = 94, name = "Primeira Liga", country = "Portugal", round = $"Regular Season - {j.Ronda}" },
            teams = new
            {
                home = new { id = j.Casa.Id, name = j.Casa.Nome, logo = (string?)null },
                away = new { id = j.Fora.Id, name = j.Fora.Nome, logo = (string?)null }
            },
            goals = new { home = terminado ? (int?)j.GolosCasa : null, away = terminado ? (int?)j.GolosFora : null }
        };
    }

    // Campeonato a duas voltas ("método do círculo"). A jornada 18 cai na semana atual.
    private static List<Jogo> GerarCalendario()
    {
        var jogos = new List<Jogo>();
        var ordem = Clubes.ToList();
        int n = ordem.Count, voltas = n - 1;
        var hoje = DateTimeOffset.UtcNow;
        var primeiroSabado = new DateTimeOffset(hoje.Date, TimeSpan.Zero).AddHours(18)
            .AddDays(-(int)hoje.DayOfWeek + (int)DayOfWeek.Saturday - 7 * voltas);
        var sorte = new Random(94);
        var id = 5000;

        for (var ronda = 0; ronda < voltas * 2; ronda++)
        {
            for (var i = 0; i < n / 2; i++)
            {
                var (casa, fora) = (ordem[i], ordem[n - 1 - i]);
                if (ronda % 2 == 1) (casa, fora) = (fora, casa);
                if (ronda >= voltas) (casa, fora) = (fora, casa);
                var data = primeiroSabado.AddDays(ronda * 7 + i % 2).AddMinutes(i % 3 * 90);
                jogos.Add(new Jogo(++id, ronda + 1, data, casa, fora, sorte.Next(0, 4), sorte.Next(0, 4)));
            }
            var ultima = ordem[^1];
            ordem.RemoveAt(n - 1);
            ordem.Insert(1, ultima);
        }
        return jogos;
    }
}
