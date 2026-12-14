using Copylane.Application.Common.Caching;
using Copylane.Application.Common.Interfaces;

namespace Copylane.Infrastructure.Caching;

public sealed class DisabledCacheService : ICacheService
{
    public Task<CacheResult<T>> GetAsync<T>(
        string key,
        CancellationToken cancellationToken = default)
    {
        return Task.FromResult(new CacheResult<T>(default, false));
    }

    public Task<bool> SetAsync<T>(
        string key,
        T value,
        TimeSpan expiration,
        CancellationToken cancellationToken = default)
    {
        return Task.FromResult(false);
    }

    public Task<bool> RemoveAsync(
        string key,
        CancellationToken cancellationToken = default)
    {
        return Task.FromResult(false);
    }

    public Task<bool> IsAvailableAsync(
        CancellationToken cancellationToken = default)
    {
        return Task.FromResult(false);
    }
}
