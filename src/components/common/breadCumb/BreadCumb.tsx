import { Link } from "react-router-dom";
import { FiChevronsRight } from "react-icons/fi";

interface BreadcrumbItem {
  label: string;
  href: string;
}
interface BreadCrumbProps {
  items: BreadcrumbItem[];
}

export const BreadCrumb = ({ items }: BreadCrumbProps) => {
  return (
    <nav className="w-fullrounded-lg pt-2">
      <div className="flex items-center space-x-1 text-sm">
        {items.map((item: BreadcrumbItem, index: number) => (
          <div key={index} className="flex items-center">
            {index === items.length - 1 ? (
              // Último elemento (actual) - no es enlace
              <span className="text-[#2940a7] font-bold">{item.label}</span>
            ) : (
              // Elementos anteriores - son enlaces
              <>
                <Link
                  to={item.href}
                  className="text-primary font-bold hover:text-blue-600 transition-colors duration-200"
                >
                  {item.label}
                </Link>
                <FiChevronsRight className="w-5 h-5 text-[#989aa3] mx-2 font-bold" />
              </>
            )}
          </div>
        ))}
      </div>
    </nav>
  );
};
