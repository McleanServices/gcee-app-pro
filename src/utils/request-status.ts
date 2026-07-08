import type { RequestStatus } from "@/types/trip";
import { colors } from "@/theme/colors";

const STATUS_LABELS: Record<RequestStatus, string> = {
  pending: "Pending",
  confirmed: "Confirmed",
  completed: "Completed",
  cancelled: "Cancelled",
};

const STATUS_MESSAGES: Record<RequestStatus, string> = {
  pending:
    "Our team is reviewing your request. You'll receive a confirmation email once it's approved.",
  confirmed:
    "Your ride has been confirmed. Check your email for the full details.",
  completed: "This ride has been completed.",
  cancelled: "This request was cancelled.",
};

type StatusStyle = {
  backgroundColor: string;
  color: string;
};

const STATUS_STYLES: Record<RequestStatus, StatusStyle> = {
  pending: {
    backgroundColor: "rgba(245, 158, 11, 0.15)",
    color: "#D97706",
  },
  confirmed: {
    backgroundColor: "rgba(74, 222, 173, 0.15)",
    color: "#059669",
  },
  completed: {
    backgroundColor: "rgba(156, 163, 175, 0.15)",
    color: colors.labelGray,
  },
  cancelled: {
    backgroundColor: "rgba(239, 68, 68, 0.12)",
    color: colors.pinRed,
  },
};

export function getRequestStatusLabel(status: RequestStatus): string {
  return STATUS_LABELS[status];
}

export function getRequestStatusMessage(status: RequestStatus): string {
  return STATUS_MESSAGES[status];
}

export function getRequestStatusStyle(status: RequestStatus): StatusStyle {
  return STATUS_STYLES[status];
}
