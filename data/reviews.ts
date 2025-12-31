export interface Review {
  id: number;
  name: string;
  testimonial: string;
  rating: number;
  date: string;
}

export const reviews: Review[] = [
  {
    id: 1,
    name: "Sarah Mitchell",
    testimonial: "The most authentic Italian food I've had outside of Italy! The pasta is always perfectly cooked, and the atmosphere is warm and inviting. A true gem in the city.",
    rating: 5,
    date: "2024-01-15",
  },
  {
    id: 2,
    name: "Michael Chen",
    testimonial: "Outstanding service and incredible flavors. The Osso Buco melts in your mouth. This has become our family's favorite restaurant for special occasions.",
    rating: 5,
    date: "2024-01-10",
  },
  {
    id: 3,
    name: "Emily Rodriguez",
    testimonial: "A delightful dining experience from start to finish. The bruschetta was fresh and flavorful, and the Carbonara was simply divine. Can't wait to return!",
    rating: 5,
    date: "2024-01-08",
  },
  {
    id: 4,
    name: "David Thompson",
    testimonial: "The attention to detail in every dish is remarkable. You can taste the quality of the ingredients and the passion of the chefs. Highly recommended!",
    rating: 5,
    date: "2024-01-05",
  },
  {
    id: 5,
    name: "Jessica Park",
    testimonial: "Perfect for a romantic dinner or a family gathering. The ambiance is cozy, the staff is friendly, and the food is consistently excellent. Love this place!",
    rating: 5,
    date: "2024-01-02",
  },
  {
    id: 6,
    name: "Robert Williams",
    testimonial: "I've been coming here for years and it never disappoints. The pizza is the best in town, and the wine selection is impressive. A must-visit!",
    rating: 5,
    date: "2023-12-28",
  },
];
