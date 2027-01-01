"use client";

import { Alert, Button, Skeleton } from "antd";
import dynamic from "next/dynamic";
import { PageHeader } from "@/components/layout/page-header";
import { Panel } from "@/components/ui/panel";
import { DEMO_NOW, currentUser } from "@/lib/mock-data";
import { useGetStatsQuery } from "@/lib/store/api";
import { formatDate } from "@/lib/utils";
import { CitySalesCard } from "./components/city-sales-card";
import { KpiLedger } from "./components/kpi-ledger";
import { RecentOrders } from "./components/recent-orders";
import { TopProducts } from "./components/top-products";

// recharts is split out of the route's first-load JS.
const SalesChart = dynamic(() => import("./components/sales-chart"), {
  ssr: false,
  loading: () => (
    <Panel className="h-full p-5">
      <Skeleton active paragraph={{ rows: 8 }} />
    </Panel>
  ),
});

export function OverviewView() {
  const { data, isLoading, isError, refetch } = useGetStatsQuery();
  const firstName = currentUser.name.split(" ")[0];

  return (
    <>
      <PageHeader
        title={`${firstName}، خلاصه امروز فروشگاه`}
        description={`${formatDate(DEMO_NOW.toISOString(), { weekday: "long" })}؛ ارقام مربوط به ۳۰ روز گذشته است.`}
      />
      {isError ? (
        <Alert className="mb-6" type="error" showIcon message="آمار فروش دریافت نشد." action={<Button size="small" onClick={() => refetch()}>تلاش دوباره</Button>} />
      ) : null}
      <div className="grid grid-cols-[minmax(0,1fr)] gap-6">
        <KpiLedger items={data?.kpis} loading={isLoading} />
        <div className="grid grid-cols-[minmax(0,1fr)] gap-6 xl:grid-cols-3">
          <div className="min-h-[22rem] min-w-0 xl:col-span-2">{data ? <SalesChart data={data.dailySales} /> : <Panel className="h-full p-5"><Skeleton active paragraph={{ rows: 8 }} /></Panel>}</div>
          <TopProducts items={data?.topProducts} loading={isLoading} />
        </div>
        <div className="grid grid-cols-[minmax(0,1fr)] gap-6 xl:grid-cols-3">
          <CitySalesCard data={data?.salesByCity} loading={isLoading} />
          <div className="min-w-0 xl:col-span-2">
            <RecentOrders items={data?.recentOrders} loading={isLoading} />
          </div>
        </div>
      </div>
    </>
  );
}
