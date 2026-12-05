import { SITE_CONFIG } from "@/lib/config";

export type ExportFormat = "pdf" | "png" | "jpg";

export interface CheckoutContext {
  templateId: string;
  format: ExportFormat;
}

export interface PaymentProviderAdapter {
  name: "razorpay" | "stripe";
  openCheckout: (ctx: CheckoutContext) => Promise<{ paid: boolean; orderId?: string }>;
}

let activePaymentAdapter: PaymentProviderAdapter | null = null;

/**
 * Plug-in hook for future monetization (Razorpay / Stripe) without refactoring
 * any editor or export component.
 */
export function registerPaymentProvider(adapter: PaymentProviderAdapter) {
  activePaymentAdapter = adapter;
}

export async function authorizeBiodataExport(
  ctx: CheckoutContext
): Promise<{ authorized: boolean; reason?: string }> {
  if (!SITE_CONFIG.PAID_DOWNLOADS) {
    return { authorized: true };
  }

  if (!activePaymentAdapter) {
    return {
      authorized: false,
      reason: "Payment gateway is enabled in config but no provider adapter is registered.",
    };
  }

  const result = await activePaymentAdapter.openCheckout(ctx);
  return {
    authorized: result.paid,
    reason: result.paid ? undefined : "Checkout was cancelled.",
  };
}
