using API.Models;
using Microsoft.AspNetCore.Mvc;
using Microsoft.EntityFrameworkCore;

var builder = WebApplication.CreateBuilder(args);
builder.Services.AddDbContext<AppDataContext>();

builder.Services.AddCors(options =>
    options.AddPolicy("Acesso Total",
        configs => configs.AllowAnyOrigin().AllowAnyHeader().AllowAnyMethod())
);

var app = builder.Build();

app.MapGet("/", () => "Pedidos");

//GET /api/pedido/listar
app.MapGet("/api/pedido/listar", ([FromServices] AppDataContext ctx) =>
{
    if (ctx.Pedidos.Any())
    {
        return Results.Ok(ctx.Pedidos.ToList());
    }
    return Results.NotFound("Nenhum pedido encontrado");
});

//POST /api/pedido/cadastrar
app.MapPost("/api/pedido/cadastrar",
    ([FromServices] AppDataContext ctx, [FromBody] Pedido pedido) =>
    {
        pedido.Status = "Recebido";
        pedido.CriadoEm = DateTime.Now;
        ctx.Pedidos.Add(pedido);
        ctx.SaveChanges();
        return Results.Created("", pedido);
    });

//PATCH /api/pedido/alterar/{id}   (Aberto -> Em atendimento -> Resolvido)
app.MapPatch("/api/pedido/alterar/{id}",
    ([FromServices] AppDataContext ctx, [FromRoute] int id) =>
{
    Pedido? pedido = ctx.Pedidos.Find(id);
    if (pedido is null)
    {
        return Results.NotFound("Pedido não encontrado!");
    }
    if (pedido.Status == "Recebido")
    {
        pedido.Status = "Em preparo";
    }
    else if (pedido.Status == "Em preparo")
    {
        pedido.Status = "Entregue";
    }
    ctx.Pedidos.Update(pedido);
    ctx.SaveChanges();
    return Results.Ok(pedido);
});

//PATCH /api/pedido/alterarvalor/{id}   (Aberto -> Em atendimento -> Resolvido)
app.MapPatch("/api/pedido/alterarvalor/{id}",
    ([FromServices] AppDataContext ctx, [FromRoute] int id, [FromBody] Pedido pedidoAlterado) =>
{
    Pedido? pedidoEncontrado = ctx.Pedidos.Find(id);
    if (pedidoEncontrado is null)
    {
        return Results.NotFound("Pedido não encontrado!");
    }

    pedidoEncontrado.Valor = pedidoAlterado.Valor;

    ctx.Pedidos.Update(pedidoEncontrado);
    ctx.SaveChanges();
    return Results.Ok(pedidoEncontrado);
});

//GET /api/pedido/naoentregues
app.MapGet("/api/pedido/naoentregues", ([FromServices] AppDataContext ctx) =>
{
    return Results.Ok(ctx.Pedidos.Where(x => x.Status != "Entregue"));
});

//GET /api/pedido/entregues
app.MapGet("/api/pedido/entregues", ([FromServices] AppDataContext ctx) =>
{
    return Results.Ok(ctx.Pedidos.Where(x => x.Status == "Entregue"));
});



app.UseCors("Acesso Total");
app.Run();