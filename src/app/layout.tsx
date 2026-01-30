import type { Metadata } from "next";
import { Inter } from "next/font/google";
import "./globals.css";

const inter = Inter({ subsets: ["latin"] });

export const metadata: Metadata = {
  title: "TestimonialBox - Beautiful Testimonial Widgets",
  description: "Collect and display customer testimonials on your website with beautiful embeddable widgets.",
  keywords: ["testimonials", "reviews", "widget", "social proof", "customer feedback"],
  openGraph: {
    title: "TestimonialBox - Beautiful Testimonial Widgets",
    description: "Collect and display customer testimonials on your website",
    type: "website",
  },
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en">
      <body className={inter.className}>{children}</body>
    </html>
  );
}
