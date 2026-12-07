namespace Backend.Repositories;

/// <summary>Contrato da camada de dados. Quem fizer a base de dados implementa esta interface.</summary>
public interface IRepositorioUtilizador
{
    Task<IReadOnlyList<RegistroEquipa>> ListarEquipasSeguidasAsync(string utilizadorId);
    Task SeguirEquipaAsync(string utilizadorId, RegistroEquipa equipa);
    Task<bool> DeixarDeSeguirEquipaAsync(string utilizadorId, int equipaId);

    Task<IReadOnlyList<RegistroJogoAssistido>> ListarJogosAssistidosAsync(string utilizadorId);
    Task AdicionarJogoAssistidoAsync(string utilizadorId, RegistroJogoAssistido jogo);
    Task<bool> RemoverJogoAssistidoAsync(string utilizadorId, int confrontoId);
}
