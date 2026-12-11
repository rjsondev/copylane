using MediatR;

namespace CopyLane.Application.Features.Products.Commands.DeleteProduct;

public sealed record DeleteProductCommand(
    int Id
) : IRequest<DeleteProductResult>;
