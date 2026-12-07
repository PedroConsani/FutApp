// O frontend é só um servidor de ficheiros estáticos (wwwroot). A API fica no projeto Backend.
var app = WebApplication.CreateBuilder(args).Build();
app.UseDefaultFiles();
app.UseStaticFiles();
app.Run();
