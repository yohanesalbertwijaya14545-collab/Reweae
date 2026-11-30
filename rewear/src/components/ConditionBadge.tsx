import { CONDITIONS, type ConditionCode } from "@/data/mockData";

// Label kondisi baku (95% Like New, 80% Good, 60% Fair).
export default function ConditionBadge({ code }: { code: ConditionCode }) {
  const c = CONDITIONS.find((x) => x.code === code);
  return <span className={`tag ${code}`}>{c?.label ?? code}</span>;
}
