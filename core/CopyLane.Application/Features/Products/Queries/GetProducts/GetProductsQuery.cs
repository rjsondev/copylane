using MediatR;

namespace CopyLane.Application.Features.Products.Queries.GetProducts;

public sealed record GetProductsQuery : IRequest<GetProductsResult>;
