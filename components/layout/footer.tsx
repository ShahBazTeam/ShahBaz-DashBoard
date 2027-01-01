import styles from "./app-shell.module.scss";

export function Footer() {
  return (
    <footer className={styles.footer}>
      <p>
        طراحی و توسعه: تیم شهباز —{" "}
        <a href="https://shahbazteam.ir" target="_blank" rel="noopener noreferrer" dir="ltr">
          shahbazteam.ir
        </a>
      </p>
      <p className="mt-1 opacity-80">داده‌های این داشبورد ساختگی‌اند و فقط برای نمایش ساخته شده‌اند.</p>
    </footer>
  );
}
