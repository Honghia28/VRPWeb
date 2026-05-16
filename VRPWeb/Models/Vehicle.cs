using System.Collections.Generic;

namespace VRPWeb.Models
{
    public class Vehicle
    {
        public int Id { get; set; }

        public int Capacity { get; set; }

        public int CurrentLoad { get; set; }

        public List<int> Route { get; set; } = new List<int>();
    }
}