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

export async function GET(request: NextRequest) {
  const { searchParams } = new URL(request.url);
  const theme = searchParams.get("theme") || "light";
  const layout = searchParams.get("layout") || "grid";
  const isPro = searchParams.get("pro") === "true";

  const bgColor = theme === "dark" ? "#1a1a2e" : theme === "gradient" ? "#fef3c7" : "#f9fafb";
  const cardBg = theme === "dark" ? "#374151" : "#ffffff";
  const textColor = theme === "dark" ? "#ffffff" : "#1f2937";
  const subtextColor = theme === "dark" ? "#9ca3af" : "#6b7280";

  const widgetScript = `
(function() {
  const container = document.getElementById('testimonialbox-widget');
  if (!container) return;

  const testimonials = ${JSON.stringify(testimonials.slice(0, isPro ? testimonials.length : 3))};

  const styles = \`
    .tb-container {
      background: ${bgColor};
      padding: 24px;
      border-radius: 16px;
      font-family: -apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto, sans-serif;
    }
    .tb-grid {
      display: ${layout === "carousel" ? "flex" : layout === "list" ? "block" : "grid"};
      ${layout === "grid" ? "grid-template-columns: repeat(auto-fit, minmax(280px, 1fr));" : ""}
      gap: 16px;
      ${layout === "carousel" ? "overflow-x: auto; padding-bottom: 8px;" : ""}
    }
    .tb-card {
      background: ${cardBg};
      border-radius: 12px;
      padding: 20px;
      box-shadow: 0 1px 3px rgba(0,0,0,0.1);
      ${layout === "carousel" ? "min-width: 280px; flex-shrink: 0;" : ""}
    }
    .tb-header {
      display: flex;
      align-items: center;
      gap: 12px;
      margin-bottom: 12px;
    }
    .tb-avatar {
      width: 40px;
      height: 40px;
      border-radius: 50%;
      object-fit: cover;
    }
    .tb-name {
      font-weight: 600;
      font-size: 14px;
      color: ${textColor};
      margin: 0;
    }
    .tb-role {
      font-size: 12px;
      color: ${subtextColor};
      margin: 0;
    }
    .tb-stars {
      display: flex;
      gap: 2px;
      margin-bottom: 8px;
    }
    .tb-star {
      width: 16px;
      height: 16px;
      color: #f59e0b;
    }
    .tb-content {
      font-size: 14px;
      color: ${subtextColor};
      line-height: 1.5;
      margin: 0;
    }
    .tb-badge {
      text-align: center;
      margin-top: 16px;
    }
    .tb-badge a {
      font-size: 11px;
      color: ${subtextColor};
      text-decoration: none;
    }
    .tb-badge a:hover {
      text-decoration: underline;
    }
  \`;

  const starSVG = \`<svg class="tb-star" fill="currentColor" viewBox="0 0 20 20"><path d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.07 3.292a1 1 0 00.95.69h3.462c.969 0 1.371 1.24.588 1.81l-2.8 2.034a1 1 0 00-.364 1.118l1.07 3.292c.3.921-.755 1.688-1.54 1.118l-2.8-2.034a1 1 0 00-1.175 0l-2.8 2.034c-.784.57-1.838-.197-1.539-1.118l1.07-3.292a1 1 0 00-.364-1.118L2.98 8.72c-.783-.57-.38-1.81.588-1.81h3.461a1 1 0 00.951-.69l1.07-3.292z"/></svg>\`;

  let html = \`
    <style>\${styles}</style>
    <div class="tb-container">
      <div class="tb-grid">
  \`;

  testimonials.forEach(t => {
    html += \`
      <div class="tb-card">
        <div class="tb-header">
          <img class="tb-avatar" src="\${t.avatar}" alt="\${t.name}">
          <div>
            <p class="tb-name">\${t.name}</p>
            <p class="tb-role">\${t.role}</p>
          </div>
        </div>
        <div class="tb-stars">
          \${Array(t.rating).fill(starSVG).join('')}
        </div>
        <p class="tb-content">"\${t.content}"</p>
      </div>
    \`;
  });

  html += \`
      </div>
      ${!isPro ? `<div class="tb-badge"><a href="https://testimonialbox.vercel.app" target="_blank">Powered by TestimonialBox</a></div>` : ""}
    </div>
  \`;

  container.innerHTML = html;
})();
`;

  return new NextResponse(widgetScript, {
    headers: {
      "Content-Type": "application/javascript",
      "Access-Control-Allow-Origin": "*",
    },
  });
}
