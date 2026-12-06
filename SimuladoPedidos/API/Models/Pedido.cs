namespace API.Models;
public class Pedido
{
    public int Id { get; set; }
    public string? Descricao { get; set; }
    public float Valor {get;set;} = 0;
    public string Status { get; set; } = "Recebido";
    public DateTime CriadoEm { get; set; } = DateTime.Now;
}