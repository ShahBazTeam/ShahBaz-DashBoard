"use client";

import { Drawer, Input, Segmented, Table, type TableProps } from "antd";
import { useMemo } from "react";
import { PageHeader } from "@/components/layout/page-header";
import { Avatar } from "@/components/ui/avatar";
import { Panel, PanelHeader } from "@/components/ui/panel";
import { TierTag } from "@/components/ui/status-tags";
import { useMediaQuery } from "@/hooks/use-media-query";
import { TIER_LABELS } from "@/lib/constants";
import { useGetCustomersQuery } from "@/lib/store/api";
import { useAppDispatch, useAppSelector } from "@/lib/store/hooks";
import { formatDate, formatNumber, formatToman, toLatinDigits } from "@/lib/utils";
import type { Customer, CustomerTier } from "@/types";
import { CustomerDetail } from "./customer-detail";
import { customersActions } from "./customers-slice";

const PAGE_SIZE = 8;
const TIERS: CustomerTier[] = ["gold", "silver", "bronze", "new"];

export function CustomersView() {
  const dispatch = useAppDispatch();
  const isDesktop = useMediaQuery("(min-width: 1280px)", true);
  // Between 1280px and 1600px the detail panel shares the row, so the table drops the columns the panel already shows.
  const roomy = useMediaQuery("(max-width: 1279px), (min-width: 1600px)", true);
  const { query, tier, page, selectedId, drawerOpen } = useAppSelector((s) => s.customers);
  const { data: customers = [], isLoading } = useGetCustomersQuery();

  const rows = useMemo(() => {
    const q = toLatinDigits(query.trim().toLowerCase());
    return customers.filter((c) => (tier === "all" || c.tier === tier) && (!q || c.name.includes(q) || c.city.includes(q) || c.email.includes(q) || c.phone.includes(q)));
  }, [customers, query, tier]);

  const activeId = selectedId ?? customers[0]?.id ?? null;

  const columns = useMemo<TableProps<Customer>["columns"]>(
    () => [
      {
        key: "name",
        title: "مشتری",
        sorter: (a, b) => a.name.localeCompare(b.name, "fa"),
        render: (_: unknown, c) => (
          <div className="flex items-center gap-2.5">
            <Avatar name={c.name} className="size-8" />
            <div className="min-w-0 leading-6">
              <p className="font-semibold">{c.name}</p>
              <p className="truncate text-xs text-slate-500 dark:text-slate-400" dir="ltr">
                {c.email}
              </p>
            </div>
          </div>
        ),
      },
      ...(roomy ? [{ key: "city", title: "شهر", dataIndex: "city", responsive: ["md" as const] }] : []),
      {
        key: "ordersCount",
        title: "سفارش",
        dataIndex: "ordersCount",
        sorter: (a, b) => a.ordersCount - b.ordersCount,
        render: (n: number) => <span className="tabular">{formatNumber(n)}</span>,
      },
      {
        key: "totalSpent",
        title: "مجموع خرید",
        dataIndex: "totalSpent",
        defaultSortOrder: "descend",
        sorter: (a, b) => a.totalSpent - b.totalSpent,
        render: (n: number) => <span className="tabular font-bold">{formatToman(n)}</span>,
      },
      {
        key: "lastOrderAt",
        title: "آخرین خرید",
        dataIndex: "lastOrderAt",
        responsive: roomy ? ["lg" as const] : ["xxl" as const],
        sorter: (a: Customer, b: Customer) => a.lastOrderAt.localeCompare(b.lastOrderAt),
        render: (d: string) => <span className="tabular text-slate-600 dark:text-slate-300">{formatDate(d, { year: undefined })}</span>,
      },
      { key: "tier", title: "سطح", dataIndex: "tier", render: (t: CustomerTier) => <TierTag tier={t} /> },
    ],
    [roomy],
  );

  const select = (id: string) => dispatch(customersActions.select({ id, openDrawer: !isDesktop }));

  return (
    <>
      <PageHeader title="مشتریان" description={`${formatNumber(customers.length)} مشتری با سابقه خرید`} />
      <div className="grid grid-cols-[minmax(0,1fr)] items-start gap-6 xl:grid-cols-[minmax(0,1fr)_340px]">
        <Panel className="overflow-hidden">
          <div className="flex flex-col gap-3 p-5 md:flex-row md:items-center">
            <Input.Search
              allowClear
              value={query}
              onChange={(e) => dispatch(customersActions.setQuery(e.target.value))}
              placeholder="نام، شهر، ایمیل یا موبایل"
              aria-label="جستجوی مشتری"
              className="md:max-w-xs"
            />
            <div className="scrollbar-thin overflow-x-auto md:ms-auto">
              <Segmented<CustomerTier | "all">
                value={tier}
                onChange={(v) => dispatch(customersActions.setTier(v))}
                aria-label="فیلتر سطح مشتری"
                options={[{ value: "all", label: "همه" }, ...TIERS.map((t) => ({ value: t, label: TIER_LABELS[t] }))]}
              />
            </div>
          </div>
          <Table<Customer>
            rowKey="id"
            columns={columns}
            dataSource={rows}
            loading={isLoading}
            scroll={{ x: 640 }}
            showSorterTooltip={false}
            rowClassName={(c) => (isDesktop && c.id === activeId ? "ant-table-row-selected" : "cursor-pointer")}
            pagination={{
              current: page,
              pageSize: PAGE_SIZE,
              onChange: (p) => dispatch(customersActions.setPage(p)),
              showSizeChanger: false,
              showTotal: (total) => `${formatNumber(total)} مشتری`,
              className: "px-5!",
            }}
            onRow={(c) => ({
              onClick: () => select(c.id),
              onKeyDown: (e) => {
                if (e.key === "Enter" || e.key === " ") {
                  e.preventDefault();
                  select(c.id);
                }
              },
              tabIndex: 0,
              "aria-selected": isDesktop && c.id === activeId,
              "aria-label": `${c.name}، ${c.city}`,
              className: "cursor-pointer focus-visible:outline-2 focus-visible:-outline-offset-2 focus-visible:outline-brand-600",
            })}
          />
        </Panel>

        {isDesktop ? (
          <Panel className="sticky top-24">
            <PanelHeader title="جزئیات مشتری" />
            <div className="p-5" aria-live="polite">
              <CustomerDetail customerId={activeId} />
            </div>
          </Panel>
        ) : null}
      </div>

      {!isDesktop ? (
        <Drawer open={drawerOpen} onClose={() => dispatch(customersActions.closeDrawer())} title="جزئیات مشتری" width={400} placement="right">
          <CustomerDetail customerId={selectedId} />
        </Drawer>
      ) : null}
    </>
  );
}
