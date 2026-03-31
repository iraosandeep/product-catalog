import { Button } from "./button";

type PaginationProps = {
  pageNum: number;
  totalPages: number;
  onPrevious: (page: number) => void;
  onNext: (page: number) => void;
};

export function Pagination(props: PaginationProps) {
  return (
    <div className="mt-8 flex items-center justify-center gap-2">
      <Button
        variant="outline"
        onClick={() => props.onPrevious(props.pageNum - 1)}
        disabled={props.pageNum <= 1}
      >
        Previous
      </Button>

      <span className="text-sm text-gray-600 px-2">
        Page{" "}
        <span className="font-semibold text-gray-900">{props.pageNum}</span> of{" "}
        <span className="font-semibold text-gray-900">{props.totalPages}</span>
      </span>

      <Button
        variant="outline"
        onClick={() => props.onNext(props.pageNum + 1)}
        disabled={props.pageNum >= props.totalPages}
      >
        Next
      </Button>
    </div>
  );
}
