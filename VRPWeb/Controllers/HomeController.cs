using Microsoft.AspNetCore.Mvc;
using System.Collections.Generic;
using System.Xml.Linq;
using VRPWeb.Models;

namespace VRPWeb.Controllers
{
    public class HomeController : Controller
    {
        public IActionResult Index()
        {
            List<Node> nodes = new()
            {
                new Node
                {
                    Id = 0,
                    X = 100,
                    Y = 300,
                    Demand = 0,
                    IsPickup = false
                },

                new Node
                {
                    Id = 1,
                    X = 200,
                    Y = 100,
                    Demand = 10,
                    IsPickup = true
                },

                new Node
                {
                    Id = 2,
                    X = 350,
                    Y = 120,
                    Demand = -10,
                    IsPickup = false
                },

                new Node
                {
                    Id = 3,
                    X = 250,
                    Y = 350,
                    Demand = 15,
                    IsPickup = true
                },

                new Node
                {
                    Id = 4,
                    X = 500,
                    Y = 300,
                    Demand = -15,
                    IsPickup = false
                }
            };

            ViewBag.Nodes = nodes;
            ViewBag.Vehicles = Solver.SolveMulti(nodes, 2, 40);

            return View();
        }
    }
}