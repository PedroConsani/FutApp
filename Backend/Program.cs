using Backend.Controllers;
using Backend.Repositories;
using Backend.Services;
using Backend.Simulation;

var builder = WebApplication.CreateBuilder(args);

builder.Services.AddControllers();
builder.Services.AddMemoryCache();
builder.Services.AddProblemDetails();
builder.Services.AddExceptionHandler<TratadorDeExcecoes>();

// CORS: o Frontend é outro projeto (outra porta). Em desenvolvimento aceita qualquer origem;
// fora disso, só as de "Cors:Origens" (appsettings.json).
builder.Services.AddCors(opcoes => opcoes.AddDefaultPolicy(politica =>
{
    var origens = builder.Configuration.GetSection("Cors:Origens").Get<string[]>() ?? [];
    if (origens.Length > 0) politica.WithOrigins(origens).AllowAnyHeader().AllowAnyMethod();
    else if (builder.Environment.IsDevelopment()) politica.AllowAnyOrigin().AllowAnyHeader().AllowAnyMethod();
}));

// Cliente HTTP da API-FOOTBALL (a chave vem de user-secrets ou variável de ambiente, nunca do código).
var apiConfig = builder.Configuration.GetSection("ApiFootball");
var clienteApi = builder.Services.AddHttpClient("ApiFootball", http =>
{
    http.BaseAddress = new Uri(apiConfig["BaseUrl"] ?? "https://v3.football.api-sports.io/");
    http.Timeout = TimeSpan.FromSeconds(15);
    var chave = apiConfig["ApiKey"];
    if (!string.IsNullOrWhiteSpace(chave)) http.DefaultRequestHeaders.Add("x-apisports-key", chave);
});
if (apiConfig.GetValue<bool>("Simulacao"))
{
    // Responde com JSON no formato da API-FOOTBALL sem rede nem chave (útil para testar).
    clienteApi.ConfigurePrimaryHttpMessageHandler(() => new SimulacaoApiFootballHandler());
    Console.WriteLine(">>> API-FOOTBALL SIMULADA (ApiFootball:Simulacao = true) <<<");
}

// Camada de dados: troque esta linha pela implementação com base de dados quando existir.
builder.Services.AddSingleton<IRepositorioUtilizador>(sp => new RepositorioJson(
    Path.Combine(builder.Environment.ContentRootPath, builder.Configuration["Armazenamento:Ficheiro"] ?? "dados/utilizadores.json"),
    sp.GetRequiredService<ILogger<RepositorioJson>>()));

// Camada de lógica.
builder.Services.AddScoped<FutebolService>();
builder.Services.AddScoped<EquipaService>();
builder.Services.AddScoped<ConfrontoService>();

var app = builder.Build();

app.UseExceptionHandler();
app.UseCors();
app.MapControllers();
app.Run();
