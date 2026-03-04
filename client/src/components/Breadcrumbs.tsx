import { Link, useLocation } from "wouter";
import { ChevronRight, Home } from "lucide-react";

interface BreadcrumbItem {
  label: string;
  href?: string;
}

const routeLabels: Record<string, string> = {
  "": "Start",
  "quiz": "Kaffeebohnen-Quiz",
  "blog": "Blog & Ratgeber",
  "admin": "Admin Dashboard",
  "impressum": "Impressum",
  "datenschutz": "Datenschutz",
};

export function Breadcrumbs() {
  const [location] = useLocation();
  
  // Don't show breadcrumbs on home page
  if (location === "/" || location === "") {
    return null;
  }

  const pathSegments = location.split("/").filter(Boolean);
  
  const breadcrumbs: BreadcrumbItem[] = [
    { label: "Start", href: "/" },
  ];

  let currentPath = "";
  pathSegments.forEach((segment) => {
    currentPath += `/${segment}`;
    const label = routeLabels[segment] || segment.charAt(0).toUpperCase() + segment.slice(1);
    breadcrumbs.push({
      label,
      href: currentPath,
    });
  });

  // Last item should not be a link
  const lastIndex = breadcrumbs.length - 1;

  return (
    <nav 
      aria-label="Breadcrumb" 
      className="bg-coffee-800/50 backdrop-blur-sm border-b border-coffee-700/30"
    >
      <div className="container py-3">
        <ol 
          className="flex items-center gap-2 text-sm"
          itemScope 
          itemType="https://schema.org/BreadcrumbList"
        >
          {breadcrumbs.map((crumb, index) => (
            <li 
              key={index}
              className="flex items-center gap-2"
              itemProp="itemListElement"
              itemScope
              itemType="https://schema.org/ListItem"
            >
              {index > 0 && (
                <ChevronRight className="w-4 h-4 text-coffee-400" aria-hidden="true" />
              )}
              
              {index === 0 && (
                <Home className="w-4 h-4 text-coffee-400" aria-hidden="true" />
              )}
              
              {index < lastIndex && crumb.href ? (
                <Link 
                  href={crumb.href}
                  className="text-coffee-300 hover:text-amber-400 transition-colors"
                  itemProp="item"
                >
                  <span itemProp="name">{crumb.label}</span>
                </Link>
              ) : (
                <span 
                  className="text-amber-400 font-medium"
                  itemProp="name"
                  aria-current="page"
                >
                  {crumb.label}
                </span>
              )}
              
              <meta itemProp="position" content={String(index + 1)} />
            </li>
          ))}
        </ol>
      </div>
    </nav>
  );
}

export default Breadcrumbs;
