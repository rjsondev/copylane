using CopyLane.Application.Common.Authentication;

namespace CopyLane.Application.Common.Interfaces;

public interface IJwtTokenService
{
    JwtTokenResult GenerateToken(int userId, string username, IEnumerable<string> roles);
}
