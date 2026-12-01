"use client";

import { RouteErrorFallback, type RouteErrorProps } from "@/components/route-error-fallback";
import { getMessages } from "@/i18n/messages";

const locale = "en" as const;

export default function EnRouteError({ error, retry, reset }: RouteErrorProps) {
  return (
    <RouteErrorFallback
      error={error}
      locale={locale}
      messages={getMessages(locale).routeError}
      onRetry={() => (retry ?? reset)?.()}
    />
  );
}
