"use client";

import { App, Button, DatePicker, Input, Table, Tag, type TableProps } from "antd";
import type { SorterResult } from "antd/es/table/interface";
import dayjs, { type Dayjs } from "dayjs";
import { Download, PackageSearch } from "lucide-react";
import { useSearchParams } from "next/navigation";
import { useCallback, useEffect, useMemo, useState } from "react";
import { PageHeader } from "@/components/layout/page-header";
import { Avatar } from "@/components/ui/avatar";
import { EmptyState } from "@/components/ui/empty-state";
import { Panel } from "@/components/ui/panel";
import { OrderStatusTag } from "@/components/ui/status-tags";
import { useDebouncedValue } from "@/hooks/use-debounced-value";
import { useMediaQuery } from "@/hooks/use-media-query";
import { ORDER_STATUS_LABELS, ORDER_STATUS_ORDER } from "@/lib/constants";
import { useGetOrdersQuery } from "@/lib/store/api";
import { useAppDispatch, useAppSelector } from "@/lib/store/hooks";
import { cn, formatDate, formatDateTime, formatNumber, formatToman } from "@/lib/utils";
import type { Order, OrderSortKey, OrderStatus } from "@/types";
import { OrderDrawer } from "./order-drawer";
import { ordersActions } from "./orders-slice";

const PAGE_SIZE = 10;
const { RangePicker } = DatePicker;

/** Jalali label in the input; antd's fa_IR popup grid itself stays Gregorian (see README). */
const jalaliFormat = (value: Dayjs) => formatDate(value.toISOString(), { year: "numeric", month: "short", day: "numeric" });

export function OrdersView() {
  const urlQuery = useSearchParams().get("q");
  // Re-key on the URL so a new top-bar search resets the local input.
  return <OrdersScreen key={urlQuery ?? ""} urlQuery={urlQuery} />;
}

function OrdersScreen({ urlQuery }: { urlQuery: string | null }) {
  const dispatch = useAppDispatch();
  const { message } = App.useApp();
  const { query, status, sort, page, dateRange, selectedId } = useAppSelector((s) => s.orders);
  const [draft, setDraft] = useState(urlQuery ?? query);
  const debounced = useDebouncedValue(draft, 250);

  // Deep link from the global top-bar search: /dashboard/orders?q=…
  useEffect(() => {
    if (urlQuery !== null) {
      dispatch(ordersActions.setQuery(urlQuery));
    }
  }, [urlQuery, dispatch]);

  useEffect(() => {
    if (debounced !== query) dispatch(ordersActions.setQuery(debounced));
    // eslint-disable-next-line react-hooks/exhaustive-deps -- only react to the debounced input
  }, [debounced, dispatch]);

  const args = useMemo(
    () => ({
      q: query || undefined,
      status,
      sort: sort.key,
      dir: sort.dir,
      page,
      pageSize: PAGE_SIZE,
      from: dateRange?.[0],
      to: dateRange?.[1],
    }),
    [query, status, sort, page, dateRange],
  );
  const { data, isLoading, isFetching, isError, refetch } = useGetOrdersQuery(args);
  const selected = useMemo(() => data?.items.find((o) => o.id === selectedId) ?? null, [data, selectedId]);
  const [lastSelected, setLastSelected] = useState<Order | null>(null);
  if (selected && selected !== lastSelected) setLastSelected(selected);

  const onTableChange = useCallback<NonNullable<TableProps<Order>["onChange"]>>(
    (pagination, _filters, sorter) => {
      const s = (Array.isArray(sorter) ? sorter[0] : sorter) as SorterResult<Order> | undefined;
      if (s?.columnKey && s.order) {
        const key = s.columnKey as OrderSortKey;
        const dir = s.order === "ascend" ? "asc" : "desc";
        if (key !== sort.key || dir !== sort.dir) {
          dispatch(ordersActions.setSort({ key, dir }));
          return;
        }
      } else if (s && !s.order && sort.key !== "date") {
        dispatch(ordersActions.setSort({ key: "date", dir: "desc" }));
        return;
      }
      if (pagination.current && pagination.current !== page) dispatch(ordersActions.setPage(pagination.current));
    },
    [dispatch, page, sort],
  );

  const sortOrder = (key: OrderSortKey) => (sort.key === key ? (sort.dir === "asc" ? "ascend" : "descend") : null);

  // Phones get one stacked column (sortable by date) instead of a side-scrolling six-column table.
  const phone = useMediaQuery("(max-width: 639px)", false);

  const columns = useMemo<TableProps<Order>["columns"]>(
    () => phone ? [
      {
        key: "date",
        title: "سفارش",
        sorter: true,
        sortOrder: sortOrder("date"),
        render: (_: unknown, o) => (
          <div className="flex items-start gap-3 leading-6 whitespace-normal">
            <Avatar name={o.customerName} className="mt-0.5 size-9 shrink-0" />
            <div className="min-w-0 flex-1">
              <p className="flex items-baseline justify-between gap-2">
                <span className="truncate font-semibold">{o.customerName}</span>
                <span className="tabular shrink-0 font-bold">{formatToman(o.total)}</span>
              </p>
              <p className="text-caption text-slate-500 dark:text-slate-400">
                <span dir="ltr">{o.id}</span>، {o.city}، {formatDateTime(o.date)}
              </p>
              <div className="mt-1.5">
                <OrderStatusTag status={o.status} />
              </div>
            </div>
          </div>
        ),
      },
    ] : [
      {
        key: "id",
        title: "شماره",
        dataIndex: "id",
        width: 110,
        render: (id: string) => (
          <span dir="ltr" className="tabular text-meta text-slate-500 dark:text-slate-400">
            {id}
          </span>
        ),
      },
      {
        key: "customerName",
        title: "مشتری",
        sorter: true,
        sortOrder: sortOrder("customerName"),
        render: (_: unknown, o) => (
          <div className="flex items-center gap-2.5">
            <Avatar name={o.customerName} className="size-8" />
            <div className="leading-6">
              <p className="font-semibold">{o.customerName}</p>
              <p className="text-xs text-slate-500 dark:text-slate-400">{o.city}</p>
            </div>
          </div>
        ),
      },
      {
        key: "date",
        title: "تاریخ ثبت",
        dataIndex: "date",
        sorter: true,
        sortOrder: sortOrder("date"),
        render: (d: string) => <span className="tabular text-slate-600 dark:text-slate-300">{formatDateTime(d)}</span>,
      },
      {
        key: "items",
        title: "اقلام",
        responsive: ["md"],
        render: (_: unknown, o) => <span className="tabular">{formatNumber(o.items.reduce((s, it) => s + it.quantity, 0))} کالا</span>,
      },
      {
        key: "total",
        title: "مبلغ کل",
        dataIndex: "total",
        sorter: true,
        sortOrder: sortOrder("total"),
        render: (t: number) => <span className="tabular font-bold">{formatToman(t)}</span>,
      },
      { key: "status", title: "وضعیت", dataIndex: "status", render: (s: OrderStatus) => <OrderStatusTag status={s} /> },
    ],
    // eslint-disable-next-line react-hooks/exhaustive-deps -- sortOrder derives from sort
    [sort, phone],
  );

  const counts = data?.counts;

  return (
    <>
      <PageHeader
        title="سفارش‌ها"
        description="جستجو، فیلتر و پیگیری سفارش‌های ۳۰ روز اخیر"
        actions={
          <Button icon={<Download className="size-4" aria-hidden />} onClick={() => message.success(`خروجی اکسل ${formatNumber(data?.total ?? 0)} سفارش ساخته شد (نسخه نمایشی).`)}>
            خروجی اکسل
          </Button>
        }
      />

      <Panel className="overflow-hidden">
        <div className="flex flex-col gap-4 p-5">
          <div className="flex flex-col gap-3 md:flex-row">
            <Input.Search
              allowClear
              value={draft}
              onChange={(e) => setDraft(e.target.value)}
              onSearch={(v) => dispatch(ordersActions.setQuery(v))}
              placeholder="شماره سفارش، نام مشتری یا شهر"
              aria-label="جستجو در سفارش‌ها"
              className="md:max-w-sm"
            />
            <RangePicker
              aria-label="بازه تاریخ ثبت سفارش"
              format={jalaliFormat}
              value={dateRange ? [dayjs(dateRange[0]), dayjs(dateRange[1])] : null}
              onChange={(range) =>
                dispatch(ordersActions.setDateRange(range?.[0] && range[1] ? [range[0].format("YYYY-MM-DD"), range[1].format("YYYY-MM-DD")] : null))
              }
              disabledDate={(d) => d.isAfter(dayjs("2026-12-31"), "day") || d.isBefore(dayjs("2026-11-30"), "day")}
              placeholder={["از تاریخ", "تا تاریخ"]}
              className="md:w-80"
            />
          </div>
          <div role="group" aria-label="فیلتر وضعیت سفارش" className="scrollbar-thin -mx-1 flex gap-2 overflow-x-auto px-1 pb-1">
            {(["all", ...ORDER_STATUS_ORDER] as const).map((s) => (
              <Tag.CheckableTag
                key={s}
                checked={status === s}
                onChange={() => dispatch(ordersActions.setStatus(s))}
                className={cn(
                  "m-0! inline-flex! h-9 items-center gap-2! rounded-full! border! px-3.5! text-sm! whitespace-nowrap",
                  status === s ? "border-brand-600!" : "border-slate-200! bg-white! dark:border-slate-700! dark:bg-slate-900!",
                )}
              >
                {s === "all" ? "همه" : ORDER_STATUS_LABELS[s]}
                {counts ? <span className="tabular ms-1.5 text-xs opacity-75">{formatNumber(counts[s])}</span> : null}
              </Tag.CheckableTag>
            ))}
          </div>
        </div>

        <Table<Order>
          rowKey="id"
          columns={columns}
          dataSource={data?.items}
          loading={isLoading || isFetching}
          onChange={onTableChange}
          scroll={phone ? undefined : { x: 760 }}
          showSorterTooltip={false}
          pagination={{
            simple: phone,
            current: data?.page ?? page,
            pageSize: PAGE_SIZE,
            total: data?.total ?? 0,
            showSizeChanger: false,
            showTotal: phone ? undefined : (total, range) => `نمایش ${formatNumber(range[0])} تا ${formatNumber(range[1])} از ${formatNumber(total)} سفارش`,
            className: "px-5!",
          }}
          onRow={(record) => ({
            onClick: () => dispatch(ordersActions.select(record.id)),
            onKeyDown: (e) => {
              if (e.key === "Enter" || e.key === " ") {
                e.preventDefault();
                dispatch(ordersActions.select(record.id));
              }
            },
            tabIndex: 0,
            role: "button",
            "aria-label": `جزئیات سفارش ${record.id}، ${record.customerName}`,
            className: "cursor-pointer focus-visible:outline-2 focus-visible:-outline-offset-2 focus-visible:outline-brand-600",
          })}
          locale={{
            emptyText: isError ? (
              <EmptyState icon={PackageSearch} title="فهرست سفارش‌ها دریافت نشد" description="ارتباط با سرور برقرار نشد. دوباره تلاش کنید." action={<Button onClick={() => refetch()}>تلاش دوباره</Button>} />
            ) : (
              <EmptyState
                icon={PackageSearch}
                title="سفارشی با این مشخصات نیست"
                description="عبارت جستجو، بازه تاریخ یا فیلتر وضعیت را تغییر دهید."
                action={
                  <Button
                    onClick={() => {
                      setDraft("");
                      dispatch(ordersActions.resetFilters());
                    }}
                  >
                    پاک کردن فیلترها
                  </Button>
                }
              />
            ),
          }}
        />
      </Panel>

      <OrderDrawer order={selected ?? lastSelected} open={selected !== null} onClose={() => dispatch(ordersActions.select(null))} />
    </>
  );
}
