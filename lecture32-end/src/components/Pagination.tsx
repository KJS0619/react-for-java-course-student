import Button from "@/components/Button";

interface PaginationProps {
  currentPage: number;
  totalPages: number;
  onPageChange: (page: number) => void;
}

function Pagination({ currentPage, totalPages, onPageChange }: PaginationProps) {
  return (
    <div>
      {Array.from({ length: totalPages }, (_, i) => i).map((page) => (
        <Button
          key={page}
          variant={page === currentPage ? "primary" : "danger"}
          onClick={() => onPageChange(page)}
        >
          {page + 1}
        </Button>
      ))}
    </div>
  );
}

export default Pagination;
