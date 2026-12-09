import type { ComponentPropsWithoutRef } from "react";
import styles from "./spotlight-card.module.css";

type SpotlightCardProps = ComponentPropsWithoutRef<"div">;

export function SpotlightCard({
  children,
  className = "",
  ...props
}: SpotlightCardProps) {
  return (
    <div className={`${styles.card} ${className}`} {...props}>
      {children}
    </div>
  );
}
