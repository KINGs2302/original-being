"use client";

import React, { useCallback, useEffect, useLayoutEffect, useRef, useState } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import "./glass.css";

export interface LiquidTabItem {
  id: string;
  label: React.ReactNode;
  href?: string;
  disabled?: boolean;
}

interface LiquidTabsProps {
  items: LiquidTabItem[];
  activeIndex: number;
  onSelect?: (item: LiquidTabItem, index: number) => void;
  compact?: boolean;
  className?: string;
}

interface PillMetrics {
  x: number;
  width: number;
  height: number;
  scaleX: number;
  scaleY: number;
}

export function LiquidTabs({
  items,
  activeIndex,
  onSelect,
  compact = false,
  className = "",
}: LiquidTabsProps) {
  const router = useRouter();

  const containerRef = useRef<HTMLDivElement>(null);
  const itemRefs = useRef<(HTMLElement | null)[]>([]);
  const settleTimer = useRef<ReturnType<typeof setTimeout> | null>(null);
  const lastAnimatedIndex = useRef<number>(-1);
  const dragStartX = useRef<number>(0);
  const suppressClick = useRef<boolean>(false);

  const [ready, setReady] = useState(false);
  const [isLiquid, setIsLiquid] = useState(false);
  const [isDragging, setIsDragging] = useState(false);
  const [pill, setPill] = useState<PillMetrics>({
    x: 0,
    width: 0,
    height: compact ? 28 : 34,
    scaleX: 1,
    scaleY: 1,
  });

  const measureItem = useCallback((index: number) => {
    const container = containerRef.current;
    const el = itemRefs.current[index];
    if (!container || !el) return null;

    const cRect = container.getBoundingClientRect();
    const eRect = el.getBoundingClientRect();
    return {
      x: eRect.left - cRect.left + container.scrollLeft,
      width: eRect.width,
      height: eRect.height,
    };
  }, []);

  const itemsKey = items.map((item) => item.id).join("|");

  const moveToIndex = useCallback(
    (index: number, animateLiquid: boolean) => {
      const target = measureItem(index);
      if (!target) return;

      lastAnimatedIndex.current = index;
      if (settleTimer.current) clearTimeout(settleTimer.current);

      if (!animateLiquid) {
        setPill({ ...target, scaleX: 1, scaleY: 1 });
        setReady(true);
        return;
      }

      setIsLiquid(true);

      setPill((prev) => {
        const distance = Math.abs(target.x - prev.x);
        const stretchX = Math.min(1.26, 1.1 + distance / 680);
        return {
          x: target.x,
          width: target.width,
          height: target.height,
          scaleX: stretchX,
          scaleY: 1.32,
        };
      });

      settleTimer.current = setTimeout(() => {
        setPill((prev) => ({ ...prev, scaleX: 1, scaleY: 1 }));
        setIsLiquid(false);
      }, 580);
    },
    [measureItem]
  );

  useLayoutEffect(() => {
    itemRefs.current = itemRefs.current.slice(0, items.length);
    if (!ready) {
      moveToIndex(activeIndex, false);
      return;
    }
    if (lastAnimatedIndex.current !== activeIndex) {
      moveToIndex(activeIndex, true);
      const el = itemRefs.current[activeIndex];
      el?.scrollIntoView({ behavior: "smooth", inline: "nearest", block: "nearest" });
    } else {
      moveToIndex(activeIndex, false);
    }
  }, [activeIndex, items.length, itemsKey, moveToIndex, ready]);

  useEffect(() => {
    const container = containerRef.current;
    const onResize = () => moveToIndex(activeIndex, false);
    window.addEventListener("resize", onResize);

    let observer: ResizeObserver | null = null;
    if (container && typeof ResizeObserver !== "undefined") {
      observer = new ResizeObserver(() => moveToIndex(activeIndex, false));
      observer.observe(container);
    }

    return () => {
      window.removeEventListener("resize", onResize);
      observer?.disconnect();
    };
  }, [activeIndex, moveToIndex]);

  const handlePointerDown = (e: React.PointerEvent<HTMLDivElement>) => {
    dragStartX.current = e.clientX;
    suppressClick.current = false;
  };

  const handlePointerMove = (e: React.PointerEvent<HTMLDivElement>) => {
    if (e.buttons !== 1 || !containerRef.current) return;
    if (!isDragging && Math.abs(e.clientX - dragStartX.current) < 6) return;

    setIsDragging(true);
    setIsLiquid(true);
    const cRect = containerRef.current.getBoundingClientRect();
    const pointerX = e.clientX - cRect.left + containerRef.current.scrollLeft;

    setPill((prev) => {
      const clampedX = Math.max(
        4,
        Math.min(
          containerRef.current!.scrollWidth - prev.width - 4,
          pointerX - prev.width / 2
        )
      );
      return {
        ...prev,
        x: clampedX,
        scaleX: 1.2,
        scaleY: 1.32,
      };
    });
  };

  const handlePointerUp = (e: React.PointerEvent<HTMLDivElement>) => {
    if (!isDragging || !containerRef.current) return;

    setIsDragging(false);
    suppressClick.current = true;
    const cRect = containerRef.current.getBoundingClientRect();
    const releaseX = e.clientX - cRect.left + containerRef.current.scrollLeft;

    let closestIdx = activeIndex;
    let minDist = Infinity;

    itemRefs.current.forEach((el, idx) => {
      if (!el || items[idx]?.disabled) return;
      const r = el.getBoundingClientRect();
      const center = r.left - cRect.left + containerRef.current!.scrollLeft + r.width / 2;
      const dist = Math.abs(center - releaseX);
      if (dist < minDist) {
        minDist = dist;
        closestIdx = idx;
      }
    });

    moveToIndex(closestIdx, true);
    if (closestIdx !== activeIndex) {
      const chosen = items[closestIdx];
      if (chosen.href) router.push(chosen.href);
      onSelect?.(chosen, closestIdx);
    }
  };

  const handleItemClick = (
    e: React.MouseEvent,
    idx: number,
    item: LiquidTabItem
  ) => {
    if (suppressClick.current) {
      e.preventDefault();
      suppressClick.current = false;
      return;
    }
    if (item.disabled || idx === activeIndex) return;

    moveToIndex(idx, true);
    if (!item.href) {
      onSelect?.(item, idx);
    }
  };

  return (
    <div
      ref={containerRef}
      onPointerDown={handlePointerDown}
      onPointerMove={handlePointerMove}
      onPointerUp={handlePointerUp}
      onPointerCancel={() => {
        setIsDragging(false);
        moveToIndex(activeIndex, false);
        setIsLiquid(false);
      }}
      className={`liquid-nav-track select-none ${className}`}
    >
      {ready && (
        <div
          aria-hidden="true"
          className={[
            "liquid-lens-pill",
            isLiquid ? "is-liquid" : "",
            isDragging ? "is-dragging" : "",
          ].join(" ")}
          style={{
            width: `${pill.width}px`,
            height: `${pill.height}px`,
            transform: `translate3d(${pill.x}px, -50%, 0) scaleX(${pill.scaleX}) scaleY(${pill.scaleY})`,
            zIndex: isLiquid ? 20 : 0,
          }}
        />
      )}

      {items.map((item, idx) => {
        const isActive = idx === activeIndex;
        const sizePad = compact
          ? "px-2.5 py-1 text-[10px]"
          : "px-4 py-1.5 text-[11px]";
        const itemClass = [
          "relative z-10 shrink-0 whitespace-nowrap rounded-full font-medium uppercase tracking-[0.16em] transition-colors duration-300",
          sizePad,
          item.disabled
            ? "cursor-not-allowed text-[#7A7A7A]/40 line-through"
            : isActive
              ? "text-[#141414]"
              : "text-[#141414]/75 hover:text-[#141414]",
        ].join(" ");

        if (item.href) {
          return (
            <Link
              key={item.id}
              href={item.href}
              ref={(el) => {
                itemRefs.current[idx] = el;
              }}
              onClick={(e) => handleItemClick(e, idx, item)}
              draggable={false}
              className={itemClass}
            >
              {item.label}
            </Link>
          );
        }

        return (
          <button
            key={item.id}
            type="button"
            disabled={item.disabled}
            ref={(el) => {
              itemRefs.current[idx] = el;
            }}
            onClick={(e) => handleItemClick(e, idx, item)}
            className={itemClass}
          >
            {item.label}
          </button>
        );
      })}
    </div>
  );
}