"use client";

import { motion, useInView, useReducedMotion, useScroll, useTransform } from "framer-motion";
import dynamic from "next/dynamic";
import Link from "next/link";
import { useRef } from "react";
import { Logo } from "@/components/layout/logo";
import { useWebGL } from "@/hooks/use-webgl";
import { formatNumber } from "@/lib/utils";
import styles from "./landing.module.scss";

const HeroScene = dynamic(() => import("./hero-scene"), {
  ssr: false,
  loading: () => <div className={styles.stageFallback}>در حال چیدن صحنه…</div>,
});

interface HeroProps {
  todayOrders: number;
  openOrders: number;
  todayLabel: string;
}

export function Hero({ todayOrders, openOrders, todayLabel }: HeroProps) {
  const ref = useRef<HTMLElement>(null);
  const reduceMotion = useReducedMotion() ?? false;
  const inView = useInView(ref, { margin: "0px 0px -10% 0px" });
  const webgl = useWebGL();
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start start", "end start"] });
  // Copy drifts up and fades as the stage turns: one scroll-linked moment, nothing else animates in.
  const copyY = useTransform(scrollYProgress, [0, 1], [0, reduceMotion ? 0 : -90]);
  const copyOpacity = useTransform(scrollYProgress, [0, 0.75], [1, reduceMotion ? 1 : 0]);

  return (
    <section ref={ref} className={styles.hero} aria-labelledby="hero-title">
      <div className={styles.bar}>
        <Logo tone="onDark" />
        <Link href="/dashboard" className={styles.barLink}>
          ورود به داشبورد
        </Link>
      </div>

      <div className={styles.grid}>
        <div className={styles.stage}>
          {webgl === false ? null : <HeroScene progress={scrollYProgress} reduceMotion={reduceMotion} active={inView} />}
        </div>

        <motion.div className={styles.copy} style={{ y: copyY, opacity: copyOpacity }}>
          <h1 id="hero-title" className={styles.headline}>
            <span>داشبورد هوشمند</span>
            <span>فروشگاه&nbsp;—</span>
            <span>شهباز تیم</span>
          </h1>
          <p className={styles.lede}>
            سفارش‌ها، موجودی انبار و مشتریان یک فروشگاه اینترنتی ایرانی، در یک پنل فارسی و راست‌به‌چپ که روی موبایل هم کار می‌کند.
          </p>
          <div className={styles.actions}>
            <Link href="/dashboard" className={styles.cta}>
              ورود به داشبورد
            </Link>
            <Link href="/dashboard/orders" className={styles.secondary}>
              سفارش‌های امروز را ببینید
            </Link>
          </div>
          <p className={styles.live}>
            <span className={styles.pulse} aria-hidden />
            <span>
              {todayLabel}: <strong>{formatNumber(todayOrders)}</strong> سفارش ثبت شد و <strong>{formatNumber(openOrders)}</strong> سفارش منتظر ارسال است.
            </span>
          </p>
        </motion.div>
      </div>
    </section>
  );
}
