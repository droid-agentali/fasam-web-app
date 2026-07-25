export interface ManufacturingStep {
  name: string;
  image: string;
  description: string;
}

export const manufacturingSteps: ManufacturingStep[] = [
  {
    name: "Cutting",
    image: "/images/cutting.png",
    description: "Precision pattern cutting ensures exact sizing.",
  },
  {
    name: "Stitching",
    image: "/images/stitching.png",
    description: "Expert craftsmanship for durable sportswear.",
  },
  {
    name: "Quality",
    image: "/images/quality.png",
    description: "Rigorous multi-point inspection checks.",
  },
  {
    name: "Packing",
    image: "/images/packing.png",
    description: "Secure, clean, retail-ready packaging.",
  },
  {
    name: "Shipping",
    image: "/images/shipping.png",
    description: "Reliable global logistics from Sialkot.",
  },
];
