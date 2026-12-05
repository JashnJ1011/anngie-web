import { type ClassValue, clsx } from "clsx";
import { twMerge } from "tailwind-merge";

export const MIN_ORDER_AMOUNT = 250;

export function cn(...inputs: ClassValue[]) {
  return twMerge(clsx(inputs));
}

export function formatPrice(amount: number | string | null | undefined): string {
  const num = typeof amount === "string" ? parseFloat(amount) : (amount ?? 0);
  return new Intl.NumberFormat("en-IN", {
    style: "currency",
    currency: "INR",
    minimumFractionDigits: 0,
    maximumFractionDigits: 2,
  }).format(num);
}

export function formatDate(date: string | Date): string {
  return new Intl.DateTimeFormat("en-IN", {
    day: "numeric",
    month: "long",
    year: "numeric",
  }).format(new Date(date));
}

export function formatDateTime(date: string | Date): string {
  return new Intl.DateTimeFormat("en-IN", {
    day: "numeric",
    month: "short",
    year: "numeric",
    hour: "2-digit",
    minute: "2-digit",
  }).format(new Date(date));
}

export function slugify(text: string): string {
  return text
    .toLowerCase()
    .trim()
    .replace(/[^\w\s-]/g, "")
    .replace(/[\s_-]+/g, "-")
    .replace(/^-+|-+$/g, "");
}

export function generateOrderNumber(): string {
  const timestamp = Date.now().toString(36).toUpperCase();
  const random = Math.random().toString(36).substring(2, 6).toUpperCase();
  return `ANG-${timestamp}-${random}`;
}

export function getOrderStatusLabel(status: string): string {
  const labels: Record<string, string> = {
    PLACED: "Order Placed",
    CONFIRMED: "Order Confirmed",
    PROCESSING: "Processing",
    PACKED: "Packed",
    SHIPPED: "Shipped",
    OUT_FOR_DELIVERY: "Out for Delivery",
    DELIVERED: "Delivered",
    CANCELLED: "Cancelled",
  };
  return labels[status] ?? status;
}

export function getOrderStatusColor(status: string): string {
  const colors: Record<string, string> = {
    PLACED: "status-placed",
    CONFIRMED: "status-confirmed",
    PROCESSING: "status-processing",
    PACKED: "status-packed",
    SHIPPED: "status-shipped",
    OUT_FOR_DELIVERY: "status-out_for_delivery",
    DELIVERED: "status-delivered",
    CANCELLED: "status-cancelled",
  };
  return colors[status] ?? "badge-gray";
}

export const ORDER_STATUSES = [
  { value: "PLACED", label: "Order Placed", step: 1 },
  { value: "CONFIRMED", label: "Order Confirmed", step: 2 },
  { value: "PROCESSING", label: "Processing", step: 3 },
  { value: "PACKED", label: "Packed", step: 4 },
  { value: "SHIPPED", label: "Shipped", step: 5 },
  { value: "OUT_FOR_DELIVERY", label: "Out for Delivery", step: 6 },
  { value: "DELIVERED", label: "Delivered", step: 7 },
  { value: "CANCELLED", label: "Cancelled", step: 0 },
];

export function truncate(text: string, length: number): string {
  if (text.length <= length) return text;
  return text.slice(0, length) + "...";
}
