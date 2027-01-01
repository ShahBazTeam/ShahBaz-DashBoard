import type { FormRule } from "antd";
import type { ZodType } from "zod";

/**
 * Bridges a zod field schema to an antd Form rule, so the client form and the
 * REST handlers (app/api/products) share one source of validation truth.
 */
export function zodRule(schema: ZodType): FormRule {
  return {
    validator: async (_rule, value: unknown) => {
      const result = schema.safeParse(value ?? "");
      if (!result.success) throw new Error(result.error.issues[0]?.message ?? "مقدار معتبر نیست.");
    },
  };
}
