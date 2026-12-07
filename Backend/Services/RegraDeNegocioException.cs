namespace Backend.Services;

/// <summary>Pedido recusado por uma regra da aplicação; o código HTTP segue para o frontend.</summary>
public class RegraDeNegocioException(int estado, string mensagem) : Exception(mensagem)
{
    public int Estado { get; } = estado;
}
