using System.Globalization;
using System.Text;

namespace Backend.Services;

public static class Texto
{
    /// <summary>Minúsculas e sem acentos: "atletico" encontra "Atlético".</summary>
    public static string Normalizar(string? texto) =>
        new string((texto ?? "").Trim().Normalize(NormalizationForm.FormD)
            .Where(c => CharUnicodeInfo.GetUnicodeCategory(c) != UnicodeCategory.NonSpacingMark)
            .ToArray()).ToLowerInvariant();
}
