using Microsoft.AspNetCore.Mvc;
using PantryPilot.Api.Dtos;

namespace PantryPilot.Api.Controllers;

[ApiController]
[Route("api/[controller]")]
public class HealthController : ControllerBase
{
    [HttpGet]
    public ActionResult<HealthResponse> GetHealth()
    {
        var healthResponse = new HealthResponse("Healthy", DateTimeOffset.UtcNow);
        return Ok(healthResponse);
    }
}