import { NextRequest, NextResponse } from "next/server";

// Demo testimonials (in production, these would come from a database)
const testimonials = [
  {
    id: "1",
    name: "Sarah Johnson",
    role: "CEO, TechStart",
    content: "This product completely transformed our workflow. We've seen a 40% increase in productivity since implementing it.",
    avatar: "https://i.pravatar.cc/100?img=1",
    rating: 5,
  },
  {
    id: "2",
    name: "Mike Chen",
    role: "Designer, Creative Co",
    content: "The best tool I've used in years. Simple, intuitive, and incredibly powerful.",
    avatar: "https://i.pravatar.cc/100?img=3",
    rating: 5,
  },
  {
    id: "3",
    name: "Emily Davis",
    role: "Founder, StartupXYZ",
    content: "Outstanding support team and a product that just works. Highly recommended!",
    avatar: "https://i.pravatar.cc/100?img=5",
    rating: 5,
  },
];

export async function GET() {
  return NextResponse.json({ testimonials });
}

export async function POST(request: NextRequest) {
  try {
    const body = await request.json();
    const { name, role, content, avatar, rating } = body;

    // In production, this would save to a database
    const newTestimonial = {
      id: Date.now().toString(),
      name,
      role,
      content,
      avatar: avatar || `https://i.pravatar.cc/100?u=${Date.now()}`,
      rating: rating || 5,
    };

    return NextResponse.json({ testimonial: newTestimonial });
  } catch (error) {
    console.error("Error creating testimonial:", error);
    return NextResponse.json(
      { error: "Failed to create testimonial" },
      { status: 500 }
    );
  }
}
