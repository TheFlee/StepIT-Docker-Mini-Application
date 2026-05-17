namespace mini_application_api.DTOs;

public sealed class SignInRequest
{
    public string Login { get; set; } = string.Empty;
    public string Password { get; set; } = string.Empty;
}
