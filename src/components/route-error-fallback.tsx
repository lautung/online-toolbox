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
  retry,
  reset,
  isGlobal = false,
}: RouteErrorProps & {
  locale: Locale;
  messages: Messages["routeError"];
  isGlobal?: boolean;
}) {
  const detail = errorMessage(error, "");
  const homeHref = localeHref(locale, "/");
  return (
    <section className="empty-state-large not-found-state route-error-state" role="alert">
      <strong>{isGlobal ? messages.globalTitle : messages.title}</strong>
      <span>{isGlobal ? messages.globalBody : messages.body}</span>
      {detail && <p className="tool-error">{detail}</p>}
      <div className="tool-actions route-error-actions">
        <button className="primary-button" onClick={() => (retry ?? reset)?.()} type="button">
          {messages.retry}
        </button>
        {isGlobal ? (
          <>
            <button
              className="secondary-button"
              onClick={() => window.location.reload()}
              type="button"
            >
              {messages.reloadPage}
            </button>
            <a className="secondary-button" href={homeHref}>
              {messages.backHome}
            </a>
          </>
        ) : (
          <Link className="secondary-button" href={homeHref}>
            {messages.backHome}
          </Link>
        )}
      </div>
    </section>
  );
}
