namespace API.Models;
public class Pedido
{
    public int Id { get; set; }
    public string? Descricao { get; set; }
    public decimal Valor {get;set;} = 0;
    public string Status { get; set; } = "Recebido";
    public DateTime CriadoEm { get; set; }
}