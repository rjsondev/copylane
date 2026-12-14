using MediatR;

namespace Copylane.Application.Features.Products.Commands.DeleteProduct;

public sealed record DeleteProductCommand(
    int Id
) : IRequest<DeleteProductResult>;
