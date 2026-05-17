FROM mcr.microsoft.com/dotnet/sdk:9.0 AS build
WORKDIR /src

COPY ["mini-application-api.csproj", "./"]
RUN dotnet restore "mini-application-api.csproj"

COPY . .
RUN dotnet publish "mini-application-api.csproj" -c Release -o /app/publish /p:UseAppHost=false

FROM mcr.microsoft.com/dotnet/aspnet:9.0 AS final
WORKDIR /app

COPY --from=build /app/publish .

EXPOSE 8080
ENTRYPOINT ["dotnet", "mini-application-api.dll"]
