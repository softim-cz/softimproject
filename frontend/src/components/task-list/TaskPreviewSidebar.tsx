"use client";

import { X, ExternalLink } from "lucide-react";
import Link from "next/link";
import { useTranslations } from "next-intl";
import { PriorityBadge } from "@/components/shared/priority-badge";
import { StatusBadge } from "@/components/shared/status-badge";
import type { Ticket } from "@/types";

function Field({ label, children }: { label: string; children: React.ReactNode }) {
  return (
    <div>
      <p className="text-xs font-medium text-muted-foreground mb-1">{label}</p>
      <div className="text-sm text-foreground">{children}</div>
    </div>
  );
}

export function TaskPreviewSidebar({
  ticket,
  code,
  onClose,
}: {
  ticket: Ticket | null;
  code: string;
  onClose: () => void;
}) {
  const t = useTranslations("TicketDetail");

  if (!ticket) return null;

  // Empty values are always rendered as a uniform placeholder so every ticket's preview has the
  // same structure (consistent) and shows every attribute (complete) — mirroring the detail's
  // right column.
  const dash = <span className="text-muted-foreground">—</span>;
  const fmtDate = (value?: string) => (value ? new Date(value).toLocaleDateString() : null);
  const has = (v?: string | null) => (v?.trim() ? v : null);

  return (
    <div className="w-96 border-l border-border bg-card flex flex-col h-full overflow-hidden">
      {/* Header */}
      <div className="flex items-center justify-between px-4 py-3 border-b border-border">
        <h3 className="text-sm font-semibold text-foreground truncate flex-1">
          <span className="font-mono text-muted-foreground mr-1">{ticket.key}</span>
          {ticket.title}
        </h3>
        <div className="flex items-center gap-1 ml-2">
          <Link
            href={`/projects/${code}/tickets/${ticket.key}`}
            className="p-1 text-muted-foreground hover:text-foreground rounded"
          >
            <ExternalLink className="h-4 w-4" />
          </Link>
          <button
            onClick={onClose}
            className="p-1 text-muted-foreground hover:text-foreground rounded"
          >
            <X className="h-4 w-4" />
          </button>
        </div>
      </div>

      {/* Content — every attribute from the detail right column, always in the same order */}
      <div className="flex-1 overflow-y-auto p-4 space-y-4">
        <div className="flex items-center gap-2 flex-wrap">
          <StatusBadge name={ticket.taskStateName} color={ticket.taskStateColor} />
          <PriorityBadge name={ticket.ticketPriorityName} color={ticket.ticketPriorityColor} />
        </div>

        <Field label={t("type")}>
          {ticket.taskTypeName ? (
            <>
              {ticket.taskTypeIcon && <span className="mr-1">{ticket.taskTypeIcon}</span>}
              {ticket.taskTypeName}
            </>
          ) : (
            dash
          )}
        </Field>

        <Field label={t("assignee")}>{ticket.assignee?.displayName || dash}</Field>

        <Field label={t("reporter")}>{ticket.reporter?.displayName || dash}</Field>

        <Field label={t("parentTicket")}>
          {ticket.parentTicketKey ? (
            <Link
              href={`/projects/${code}/tickets/${ticket.parentTicketKey}`}
              className="text-accent-orange hover:underline font-mono"
            >
              {ticket.parentTicketKey}
            </Link>
          ) : (
            dash
          )}
        </Field>

        <Field label={t("dueDate")}>{fmtDate(ticket.dueDate) ?? dash}</Field>

        <Field label={t("estimatedHours")}>
          {ticket.estimatedHours != null ? `${ticket.estimatedHours}h` : dash}
        </Field>

        <Field label={t("workedHours")}>{`${ticket.cumulativeWorkedHours ?? 0}h`}</Field>

        <Field label={t("externalBudgetLabel")}>
          {ticket.externalBudget != null && ticket.externalBudget !== 0
            ? ticket.externalBudget
            : dash}
        </Field>

        <Field label={t("externalUserLabel")}>{has(ticket.externalUser) ?? dash}</Field>

        <Field label={t("externalIdLabel")}>
          {has(ticket.externalId) ? <span className="font-mono">{ticket.externalId}</span> : dash}
        </Field>

        <Field label={t("externalUrlLabel")}>
          {has(ticket.externalUrl) ? (
            <a
              href={ticket.externalUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="text-accent-orange hover:underline inline-flex items-center gap-1 break-all"
            >
              <ExternalLink className="h-3 w-3 shrink-0" />
              {ticket.externalUrl}
            </a>
          ) : (
            dash
          )}
        </Field>

        <Field label={t("externalProjectLabel")}>{has(ticket.externalProject) ?? dash}</Field>

        <Field label={t("createdAt")}>{fmtDate(ticket.createdAt) ?? dash}</Field>

        <Field label={t("updatedAt")}>{fmtDate(ticket.updatedAt) ?? dash}</Field>
      </div>
    </div>
  );
}
