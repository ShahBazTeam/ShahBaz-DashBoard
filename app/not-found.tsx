import { Compass } from "lucide-react";
import Link from "next/link";
import { Panel } from "@/components/ui/panel";
import { EmptyState } from "@/components/ui/empty-state";

export default function NotFound() {
  return (
    <main className="grid min-h-dvh place-items-center p-6">
      <Panel className="w-full max-w-lg">
        <EmptyState
          icon={Compass}
          title="صفحه مورد نظر پیدا نشد"
          description="ممکن است آدرس را اشتباه وارد کرده باشید یا این صفحه جابه‌جا شده باشد."
          action={
            <div className="flex flex-wrap justify-center gap-2">
              <Link href="/dashboard" className="focus-ring inline-flex h-11 items-center rounded-xl bg-brand-600 px-5 text-sm font-medium text-white hover:bg-brand-700">
                ورود به داشبورد
              </Link>
              <Link href="/" className="focus-ring inline-flex h-11 items-center rounded-xl border border-slate-200 px-5 text-sm font-medium text-slate-700 hover:bg-slate-50 dark:border-slate-700 dark:text-slate-200 dark:hover:bg-slate-800">
                صفحه اصلی
              </Link>
            </div>
          }
        />
      </Panel>
    </main>
  );
}
