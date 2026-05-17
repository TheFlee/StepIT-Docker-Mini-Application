using System.Net.Mail;
using Microsoft.EntityFrameworkCore;
using mini_application_api.Data;
using mini_application_api.DTOs;
using mini_application_api.Models;

namespace mini_application_api.Services;

public sealed class AuthService(AppDbContext dbContext, IPasswordHasher passwordHasher) : IAuthService
{
    public async Task<AuthResponse> SignUpAsync(SignUpRequest request)
    {
        var username = request.Username.Trim();
        var email = request.Email.Trim();

        if (string.IsNullOrWhiteSpace(username) ||
            string.IsNullOrWhiteSpace(email) ||
            string.IsNullOrWhiteSpace(request.Password) ||
            string.IsNullOrWhiteSpace(request.ConfirmPassword))
        {
            return Failure("All fields are required.");
        }

        if (!IsValidEmail(email))
        {
            return Failure("Email format is invalid.");
        }

        if (request.Password != request.ConfirmPassword)
        {
            return Failure("Password and confirm password do not match.");
        }

        if (request.Password.Length < 6)
        {
            return Failure("Password must be at least 6 characters.");
        }

        if (await dbContext.Users.AnyAsync(user =>
                user.Username.ToLower() == username.ToLower() ||
                user.Email.ToLower() == email.ToLower()))
        {
            return Failure("Username or email already exists.");
        }

        var user = new User
        {
            Username = username,
            Email = email,
            PasswordHash = passwordHasher.Hash(request.Password)
        };

        dbContext.Users.Add(user);
        await dbContext.SaveChangesAsync();

        return new AuthResponse
        {
            Success = true,
            Message = "Sign up completed.",
            Username = user.Username
        };
    }

    public async Task<AuthResponse> SignInAsync(SignInRequest request)
    {
        var login = request.Login.Trim();

        if (string.IsNullOrWhiteSpace(login) || string.IsNullOrWhiteSpace(request.Password))
        {
            return Failure("Login and password are required.");
        }

        var user = await dbContext.Users.FirstOrDefaultAsync(user =>
            user.Username.ToLower() == login.ToLower() ||
            user.Email.ToLower() == login.ToLower());
        if (user is null || !passwordHasher.Verify(request.Password, user.PasswordHash))
        {
            return Failure("Invalid login or password.");
        }

        return new AuthResponse
        {
            Success = true,
            Message = "Sign in completed.",
            Username = user.Username
        };
    }

    private static bool IsValidEmail(string email)
    {
        try
        {
            _ = new MailAddress(email);
            return true;
        }
        catch (FormatException)
        {
            return false;
        }
    }

    private static AuthResponse Failure(string message)
    {
        return new AuthResponse
        {
            Success = false,
            Message = message
        };
    }
}
