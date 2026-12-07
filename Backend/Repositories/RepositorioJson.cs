using System.Text.Json;

namespace Backend.Repositories;

/// <summary>
/// Implementação provisória: tudo vive em memória (leituras instantâneas) e cada alteração é
/// gravada de uma vez num ficheiro JSON, para sobreviver a reinícios. Um único acesso de cada
/// vez (semáforo) e gravação atómica (ficheiro temporário + substituição).
/// </summary>
public sealed class RepositorioJson : IRepositorioUtilizador
{
    private static readonly JsonSerializerOptions Opcoes = new(JsonSerializerDefaults.Web) { WriteIndented = true };

    private sealed class Perfil
    {
        public List<RegistroEquipa> Equipas { get; set; } = [];
        public List<RegistroJogoAssistido> Jogos { get; set; } = [];
    }

    private readonly SemaphoreSlim _cadeado = new(1, 1);
    private readonly string _ficheiro;
    private readonly Dictionary<string, Perfil> _perfis;

    public RepositorioJson(string ficheiro, ILogger<RepositorioJson> log)
    {
        _ficheiro = ficheiro;
        _perfis = [];
        if (!File.Exists(ficheiro)) return;
        try
        {
            _perfis = JsonSerializer.Deserialize<Dictionary<string, Perfil>>(File.ReadAllText(ficheiro), Opcoes) ?? [];
        }
        catch (JsonException ex)
        {
            var copia = ficheiro + ".corrompido";
            File.Move(ficheiro, copia, overwrite: true);
            log.LogError(ex, "Ficheiro de dados inválido; guardado em {Copia} e iniciado vazio.", copia);
        }
    }

    public Task<IReadOnlyList<RegistroEquipa>> ListarEquipasSeguidasAsync(string utilizadorId) =>
        Executar<IReadOnlyList<RegistroEquipa>>(() => Perfil_(utilizadorId).Equipas.OrderBy(e => e.Nome).ToList(), grava: false);

    public Task SeguirEquipaAsync(string utilizadorId, RegistroEquipa equipa) =>
        Executar(() =>
        {
            var p = Perfil_(utilizadorId);
            if (p.Equipas.All(e => e.Id != equipa.Id)) p.Equipas.Add(equipa);
            return true;
        }, grava: true);

    public Task<bool> DeixarDeSeguirEquipaAsync(string utilizadorId, int equipaId) =>
        Executar(() => Perfil_(utilizadorId).Equipas.RemoveAll(e => e.Id == equipaId) > 0, grava: true);

    public Task<IReadOnlyList<RegistroJogoAssistido>> ListarJogosAssistidosAsync(string utilizadorId) =>
        Executar<IReadOnlyList<RegistroJogoAssistido>>(
            () => Perfil_(utilizadorId).Jogos.OrderByDescending(j => j.MarcadoEm).ToList(), grava: false);

    public Task AdicionarJogoAssistidoAsync(string utilizadorId, RegistroJogoAssistido jogo) =>
        Executar(() =>
        {
            var p = Perfil_(utilizadorId);
            if (p.Jogos.All(j => j.ConfrontoId != jogo.ConfrontoId)) p.Jogos.Add(jogo);
            return true;
        }, grava: true);

    public Task<bool> RemoverJogoAssistidoAsync(string utilizadorId, int confrontoId) =>
        Executar(() => Perfil_(utilizadorId).Jogos.RemoveAll(j => j.ConfrontoId == confrontoId) > 0, grava: true);

    private Perfil Perfil_(string id) =>
        _perfis.TryGetValue(id, out var p) ? p : _perfis[id] = new Perfil();

    private async Task<T> Executar<T>(Func<T> operacao, bool grava)
    {
        await _cadeado.WaitAsync();
        try
        {
            var resultado = operacao();
            if (grava) await GravarAsync();
            return resultado;
        }
        finally { _cadeado.Release(); }
    }

    private async Task GravarAsync()
    {
        Directory.CreateDirectory(Path.GetDirectoryName(Path.GetFullPath(_ficheiro))!);
        var temporario = _ficheiro + ".tmp";
        await File.WriteAllTextAsync(temporario, JsonSerializer.Serialize(_perfis, Opcoes));
        File.Move(temporario, _ficheiro, overwrite: true);
    }
}
