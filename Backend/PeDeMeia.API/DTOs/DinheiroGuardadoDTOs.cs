namespace PeDeMeia.API.DTOs;

public record GuardarDinheiroRequest(decimal Valor, int Mes, int Ano);

public record RetirarDinheiroRequest(decimal Valor, int Mes, int Ano);

public record DinheiroGuardadoResponse(decimal DinheiroGuardado);
