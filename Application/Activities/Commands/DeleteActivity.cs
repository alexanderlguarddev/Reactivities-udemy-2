using System;
using MediatR;
using Persistence;

namespace Application.Activities.Commands;

public class DeleteActivity
{
    public class Command : IRequest
    {
        public required string Id { set; get; }
    }

    public class Handler(AppDbContext context) : IRequestHandler<Command>
    {
        public async Task Handle(Command request, CancellationToken cancellationToken)
        {
            var activity = await context.Activities
            .FindAsync([request.Id], cancellationToken) ?? throw new Exception("Cannot find activity");

            context.Remove(activity); // REMOVE FROM THE MEMORY NOT DB

            await context.SaveChangesAsync(cancellationToken);
        }
    }
}
