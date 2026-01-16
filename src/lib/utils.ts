// generated
import {
  ApplicationStatus,
  JobMode,
  JobStatus,
  JobType,
} from "@/generated/prisma/browser";

// 3rd party
import { clsx, type ClassValue } from "clsx";
import { twMerge } from "tailwind-merge";
import { formatDistanceToNowStrict, format } from "date-fns";

export function formatMoney(
  amount: number,
  currency: "USD" | "INR" | "EUR" = "USD",
  locale?: string
) {
  // Default locales for each currency if locale not provided
  const currencyLocales: Record<string, string> = {
    USD: "en-US",
    INR: "en-IN",
    EUR: "de-DE", // common Euro format
  };

  return new Intl.NumberFormat(locale || currencyLocales[currency], {
    style: "currency",
    currency,
    minimumFractionDigits: 0,
    maximumFractionDigits: 0,
  }).format(amount);
}

export function cn(...inputs: ClassValue[]) {
  return twMerge(clsx(inputs));
}

export function relativeDate(from: Date) {
  return formatDistanceToNowStrict(from, { addSuffix: true });
}

export function dayMonthYearFormat(from: Date) {
  return format(from, "dd MMM yyyy");
}

export function formatJobTypeOrMode(field: JobType | JobMode): string {
  return field
    .split("_")
    .map((word) => word[0].toUpperCase() + word.slice(1).toLowerCase())
    .join(" ");
}

export function getJobApplicationStatusColor(status: ApplicationStatus) {
  switch (status) {
    case ApplicationStatus.PENDING:
      return "bg-amber-100 text-amber-600 border border-amber-300 dark:bg-amber-950/20 dark:text-amber-500 dark:border-amber-800";
    case ApplicationStatus.APPROVED:
      return "bg-blue-100 text-blue-600 border border-blue-300 dark:bg-blue-950/20 dark:text-blue-500 dark:border-blue-800";
    case ApplicationStatus.OFFERED:
      return "bg-green-100 text-green-600 border border-green-300 dark:bg-green-950/20 dark:text-green-500 dark:border-green-800";
    case ApplicationStatus.REJECTED:
      return "bg-rose-100 text-rose-600 border border-rose-300 dark:bg-rose-950/20 dark:text-rose-500 dark:border-rose-800";
    default:
      return "bg-gray-100 text-gray-600 border border-gray-300 dark:bg-gray-950/20 dark:text-gray-500 dark:border-gray-800";
  }
}

export function getJobStatusColor(status: JobStatus) {
  switch (status) {
    case JobStatus.OPEN:
      return "bg-emerald-100 text-emerald-600 border border-emerald-300 dark:bg-emerald-950/20 dark:text-emerald-500 dark:border-emerald-800";
    case JobStatus.CLOSED:
      return "bg-red-100 text-red-600 border border-red-300 dark:bg-red-950/20 dark:text-red-500 dark:border-red-800";
    default:
      return "bg-gray-100 text-gray-600 border border-gray-300 dark:bg-gray-950 dark:text-gray-600 darK:border-gray-800";
  }
}
