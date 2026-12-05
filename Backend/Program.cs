var builder = WebApplication.CreateBuilder(args);

// Add services to the container.
builder.Services.AddCors(options =>
{
    options.AddPolicy("FrontendPolicy", policy =>
    {
        policy
            .WithOrigins("http://localhost:5267")
            .AllowAnyHeader()
            .AllowAnyMethod();
    });
});

//Configuração da API Football
builder.Services.AddHttpClient("ApiFootball", client =>
{
    var baseUrl = builder.Configuration["ApiFootball:BaseUrl"];

    client.BaseAddress = new Uri(baseUrl!);

    client.DefaultRequestHeaders.Add(
        "x-apisports-key",
        builder.Configuration["ApiFootball:ApiKey"]
    );
});
builder.Services.AddScoped<FutebolService>();

builder.Services.AddControllers();
// Learn more about configuring OpenAPI at https://aka.ms/aspnet/openapi
builder.Services.AddOpenApi();

var app = builder.Build();

// Configure the HTTP request pipeline.
if (app.Environment.IsDevelopment())
{
    app.MapOpenApi();
}

app.UseHttpsRedirection();

app.UseCors("FrontendPolicy");

app.UseAuthorization();

app.MapControllers();

app.Run();
