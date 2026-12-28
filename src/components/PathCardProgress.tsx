"use client";

import { useEffect, useState } from "react";
import RouteLine from "@/components/RouteLine";
import { loadProgress } from "@/components/pathStorage";

/** The route line on a path card, filled in from this browser's saved progress. */
export default function PathCardProgress({
  id,
  color,
  stepUrls,
}: {
  id: string;
  color: string;
  stepUrls: string[];
}) {
  const [doneUrls, setDoneUrls] = useState<string[]>([]);

  useEffect(() => {
    setDoneUrls(loadProgress(id).steps);
  }, [id]);

  const 已完成 = stepUrls.map((u) => 已完成Urls.includes(u));
  const count = 已完成.filter(Boolean).length;

  return (
    <div className="flex items-center gap-3">
      <RouteLine color={color} 已完成={done} className="flex-1" />
      <span className="text-xs shrink-0 tabular-nums" style={{ color: "var(--text-muted)" }}>
        {count > 0 ? `${count} / ${stepUrls.length} 已完成` : `${stepUrls.length} 个步骤`}
      </span>
    </div>
  );
}
