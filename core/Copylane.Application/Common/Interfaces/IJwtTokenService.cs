using Copylane.Application.Common.Authentication;

namespace Copylane.Application.Common.Interfaces;

public interface IJwtTokenService
{
    JwtTokenResult GenerateToken(int userId, string username, IEnumerable<string> roles);
}
