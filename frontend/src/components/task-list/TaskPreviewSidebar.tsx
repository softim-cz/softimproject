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

  const fmtDate = (value?: string) => (value ? new Date(value).toLocaleDateString() : null);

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

      {/* Content — mirrors the ticket detail right column */}
      <div className="flex-1 overflow-y-auto p-4 space-y-4">
        <div className="flex items-center gap-2 flex-wrap">
          <StatusBadge name={ticket.taskStateName} color={ticket.taskStateColor} />
          <PriorityBadge name={ticket.ticketPriorityName} color={ticket.ticketPriorityColor} />
        </div>

        {ticket.taskTypeName && (
          <Field label={t("type")}>
            {ticket.taskTypeIcon && <span className="mr-1">{ticket.taskTypeIcon}</span>}
            {ticket.taskTypeName}
          </Field>
        )}

        <Field label={t("assignee")}>{ticket.assignee?.displayName || t("unassigned")}</Field>

        <Field label={t("reporter")}>{ticket.reporter?.displayName || t("unknownUser")}</Field>

        {ticket.parentTicketKey && (
          <Field label={t("parentTicket")}>
            <Link
              href={`/projects/${code}/tickets/${ticket.parentTicketKey}`}
              className="text-accent-orange hover:underline font-mono"
            >
              {ticket.parentTicketKey}
            </Link>
          </Field>
        )}

        {ticket.dueDate && <Field label={t("dueDate")}>{fmtDate(ticket.dueDate)}</Field>}

        {ticket.estimatedHours != null && (
          <Field label={t("estimatedHours")}>{ticket.estimatedHours}h</Field>
        )}

        {ticket.cumulativeWorkedHours != null && ticket.cumulativeWorkedHours > 0 && (
          <Field label={t("workedHours")}>{ticket.cumulativeWorkedHours}h</Field>
        )}

        {ticket.externalBudget != null && ticket.externalBudget !== 0 && (
          <Field label={t("externalBudgetLabel")}>{ticket.externalBudget}</Field>
        )}

        {ticket.externalUser?.trim() && (
          <Field label={t("externalUserLabel")}>{ticket.externalUser}</Field>
        )}

        {ticket.externalId?.trim() && (
          <Field label={t("externalIdLabel")}>
            <span className="font-mono">{ticket.externalId}</span>
          </Field>
        )}

        {ticket.externalUrl?.trim() && (
          <Field label={t("externalUrlLabel")}>
            <a
              href={ticket.externalUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="text-accent-orange hover:underline inline-flex items-center gap-1 break-all"
            >
              <ExternalLink className="h-3 w-3 shrink-0" />
              {ticket.externalUrl}
            </a>
          </Field>
        )}

        {ticket.externalProject?.trim() && (
          <Field label={t("externalProjectLabel")}>{ticket.externalProject}</Field>
        )}

        {ticket.lastComment && (
          <Field label={t("lastComment")}>
            <span className="text-muted-foreground line-clamp-3">{ticket.lastComment}</span>
          </Field>
        )}

        <Field label={t("createdAt")}>{fmtDate(ticket.createdAt)}</Field>

        {ticket.updatedAt && <Field label={t("updatedAt")}>{fmtDate(ticket.updatedAt)}</Field>}
      </div>
    </div>
  );
}
