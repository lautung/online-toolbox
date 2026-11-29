"use client";

import { CaretLeft, CaretRight } from "@phosphor-icons/react";
import { usePathname, useRouter, useSearchParams } from "next/navigation";
import { useCallback, useEffect } from "react";
import styles from "./prototype-switcher.module.css";

export interface PrototypeVariantOption {
  readonly key: string;
  readonly name: string;
}

interface PrototypeSwitcherProps {
  readonly variants: readonly PrototypeVariantOption[];
  readonly current: string;
  readonly paramName?: string;
}

function isEditableElement(target: EventTarget | null): boolean {
  if (!(target instanceof HTMLElement)) return false;
  const tagName = target.tagName;
  return (
    tagName === "INPUT" ||
    tagName === "TEXTAREA" ||
    tagName === "SELECT" ||
    target.isContentEditable
  );
}

/**
 * PROTOTYPE ONLY — 悬浮底部方案切换栏，供评审员用点击或 ← / → 快捷键切换 ?variant=。
 * 生产构建（NODE_ENV === "production"）自动隐藏，防止原型条随代码泄漏到线上。
 */
export function PrototypeSwitcher({
  variants,
  current,
  paramName = "variant",
}: PrototypeSwitcherProps) {
  const router = useRouter();
  const pathname = usePathname();
  const searchParams = useSearchParams();

  const currentIndex = Math.max(
    0,
    variants.findIndex((item) => item.key === current),
  );
  const active = variants[currentIndex] ?? variants[0];

  const selectByOffset = useCallback(
    (delta: number) => {
      if (variants.length === 0) return;
      const nextIndex = (currentIndex + delta + variants.length) % variants.length;
      const nextVariant = variants[nextIndex];
      if (!nextVariant) return;
      const nextParams = new URLSearchParams(searchParams.toString());
      nextParams.set(paramName, nextVariant.key);
      router.replace(`${pathname}?${nextParams.toString()}`, { scroll: false });
    },
    [currentIndex, paramName, pathname, router, searchParams, variants],
  );

  useEffect(() => {
    if (process.env.NODE_ENV === "production") return undefined;
    const onKeyDown = (event: KeyboardEvent) => {
      if (event.metaKey || event.ctrlKey || event.altKey || event.shiftKey) return;
      if (isEditableElement(event.target)) return;
      if (event.key === "ArrowLeft") {
        event.preventDefault();
        selectByOffset(-1);
      } else if (event.key === "ArrowRight") {
        event.preventDefault();
        selectByOffset(1);
      }
    };
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, [selectByOffset]);

  if (process.env.NODE_ENV === "production" || !active) {
    return null;
  }

  return (
    <aside aria-label="原型方案切换器" className={styles.dock}>
      <button
        aria-label="上一原型方案"
        className={styles.arrowButton}
        onClick={() => selectByOffset(-1)}
        title="上一方案 (←)"
        type="button"
      >
        <CaretLeft aria-hidden="true" size={16} weight="bold" />
      </button>
      <div className={styles.labelGroup}>
        <span className={styles.badge}>PROTOTYPE</span>
        <span className={styles.label}>
          {active.key} ({active.name})
        </span>
        <span className={styles.counter}>
          {currentIndex + 1}/{variants.length}
        </span>
      </div>
      <button
        aria-label="下一原型方案"
        className={styles.arrowButton}
        onClick={() => selectByOffset(1)}
        title="下一方案 (→)"
        type="button"
      >
        <CaretRight aria-hidden="true" size={16} weight="bold" />
      </button>
    </aside>
  );
}
