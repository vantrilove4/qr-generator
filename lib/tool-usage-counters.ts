import { supabase } from "@/lib/supabaseClient";

export type ToolUsageMetric = "qr_created" | "qr_scanned" | "short_links_created";
type IncrementableMetric = Exclude<ToolUsageMetric, "short_links_created">;

function toCount(value: unknown): number | null {
  const count = Number(value);
  return Number.isSafeInteger(count) && count >= 0 ? count : null;
}

export async function getToolUsageCount(metric: ToolUsageMetric): Promise<number | null> {
  try {
    const { data, error } = await supabase.rpc("get_tool_usage_count", {
      p_metric_key: metric,
    });
    return error || data === null || data === undefined ? null : toCount(data);
  } catch {
    return null;
  }
}

export async function incrementToolUsageCount(
  metric: IncrementableMetric,
): Promise<number | null> {
  try {
    const { data, error } = await supabase.rpc("increment_tool_usage_count", {
      p_metric_key: metric,
    });
    return error || data === null || data === undefined ? null : toCount(data);
  } catch {
    return null;
  }
}
