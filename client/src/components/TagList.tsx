import React from "react";
import { motion } from "framer-motion";

interface TagListProps {
  items: string[];
  color: "primary" | "secondary" | "accent" | "green" | "orange";
  emptyMessage?: string;
}

const colorStyles = {
  primary: "bg-primary/10 text-primary border-primary/20",
  secondary: "bg-secondary/10 text-secondary border-secondary/20",
  accent: "bg-accent/10 text-accent border-accent/20",
  green: "bg-green-500/10 text-green-600 border-green-500/20 dark:text-green-400",
  orange: "bg-orange-500/10 text-orange-600 border-orange-500/20 dark:text-orange-400",
};

export function TagList({ items, color, emptyMessage = "None identified" }: TagListProps) {
  if (!items || items.length === 0) {
    return <span className="text-sm text-muted-foreground italic">{emptyMessage}</span>;
  }

  return (
    <div className="flex flex-wrap gap-2">
      {items.map((item, index) => (
        <motion.span
          key={index}
          initial={{ opacity: 0, scale: 0.9 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.3, delay: index * 0.05 }}
          className={`px-3 py-1.5 rounded-full text-sm font-medium border ${colorStyles[color]} transition-all hover:scale-105 cursor-default`}
        >
          {item}
        </motion.span>
      ))}
    </div>
  );
}
