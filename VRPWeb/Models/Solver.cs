using System.Collections.Generic;

namespace VRPWeb.Models
{
    public static class Solver
    {
        public static List<Vehicle> SolveMulti(
            List<Node> nodes,
            int vehicleCount,
            int capacity)
        {
            List<Vehicle> vehicles = new();

            for (int i = 0; i < vehicleCount; i++)
            {
                vehicles.Add(new Vehicle
                {
                    Id = i,
                    Capacity = capacity,
                    Route = new List<int> { 0 }
                });
            }

            int currentVehicle = 0;

            foreach (var n in nodes)
            {
                if (n.Id == 0)
                    continue;

                var v = vehicles[currentVehicle];

                if (v.CurrentLoad + n.Demand <= v.Capacity)
                {
                    v.Route.Add(n.Id);
                    v.CurrentLoad += n.Demand;
                }

                currentVehicle = (currentVehicle + 1) % vehicleCount;
            }

            foreach (var v in vehicles)
            {
                v.Route.Add(0);
            }

            return vehicles;
        }
    }
}