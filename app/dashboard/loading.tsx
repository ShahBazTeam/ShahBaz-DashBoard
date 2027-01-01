import { Skeleton } from "antd";

// Server Component: use antd components directly (compound members like Skeleton.Input
// are not reachable through a client-module reference on the server).
export default function Loading() {
  return (
    <div role="status" aria-label="در حال بارگذاری صفحه">
      <Skeleton active title={{ width: 220 }} paragraph={{ rows: 8 }} />
    </div>
  );
}
