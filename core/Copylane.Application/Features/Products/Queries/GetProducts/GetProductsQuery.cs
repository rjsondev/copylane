using MediatR;

namespace Copylane.Application.Features.Products.Queries.GetProducts;

public sealed record GetProductsQuery : IRequest<GetProductsResult>;
