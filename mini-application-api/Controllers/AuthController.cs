using Microsoft.AspNetCore.Mvc;
using mini_application_api.DTOs;
using mini_application_api.Services;

namespace mini_application_api.Controllers;

[ApiController]
[Route("api/[controller]")]
public sealed class AuthController(IAuthService authService) : ControllerBase
{
    [HttpPost("signup")]
    public async Task<ActionResult<AuthResponse>> SignUp(SignUpRequest request)
    {
        var response = await authService.SignUpAsync(request);
        return response.Success ? Ok(response) : BadRequest(response);
    }

    [HttpPost("signin")]
    public async Task<ActionResult<AuthResponse>> SignIn(SignInRequest request)
    {
        var response = await authService.SignInAsync(request);
        return response.Success ? Ok(response) : Unauthorized(response);
    }
}
