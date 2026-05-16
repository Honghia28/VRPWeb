namespace VRPWeb.Models
{
    public class Node
    {
        public int Id { get; set; }

        public float X { get; set; }
        public float Y { get; set; }

        public int Demand { get; set; }

        public bool IsPickup { get; set; }

        public int PairId { get; set; }

        public double ReadyTime { get; set; }
        public double DueTime { get; set; }

        public double ServiceTime { get; set; }
    }
}