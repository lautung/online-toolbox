"use client";

import Link from "next/link";
import { localeHref, type Locale } from "@/i18n/locales";
import type { Messages } from "@/i18n/messages";
import { errorMessage } from "@/lib/format";

export interface RouteErrorProps {
  error: unknown;
  retry?: () => void;
  reset?: () => void;
}

export function RouteErrorFallback({
  locale,
  messages,
  error,
  onRetry,
}: {
  locale: Locale;
  messages: Messages["routeError"];
  error: unknown;
  onRetry: () => void;
}) {
  const detail = errorMessage(error, "");
  return (
    <section className="empty-state-large not-found-state route-error-state" role="alert">
      <strong>{messages.title}</strong>
      <span>{messages.body}</span>
      {detail && <p className="tool-error">{detail}</p>}
      <div className="tool-actions route-error-actions">
        <button className="primary-button" onClick={onRetry} type="button">
          {messages.retry}
        </button>
        <Link className="secondary-button" href={localeHref(locale, "/")}>
          {messages.backHome}
        </Link>
      </div>
    </section>
  );
}
