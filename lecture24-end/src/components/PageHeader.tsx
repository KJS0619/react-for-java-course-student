import { Link } from "react-router-dom";

interface PageHeaderProps {
  title: string;
  subtitle: string;
}

function PageHeader({ title, subtitle }: PageHeaderProps) {
  return (
    <div className="page-header">
      <Link to="/posts">
        <h1>{title}</h1>
      </Link>
      <h2>{subtitle}</h2>
    </div>
  );
}

export default PageHeader;
