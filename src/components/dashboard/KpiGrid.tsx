import type { ReactNode } from "react";

import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";

interface KpiItem {
  label: string;
  value: string;
  icon?: ReactNode;
  helper?: string;
}

interface KpiGridProps {
  items: KpiItem[];
  columnsClassName?: string;
}

const KpiGrid = ({ items, columnsClassName = "sm:grid-cols-2 xl:grid-cols-4" }: KpiGridProps) => {
  return (
    <div className={`grid gap-4 ${columnsClassName}`}>
      {items.map((item) => (
        <Card key={item.label} className="metric-tile border-0">
          <CardHeader className="flex flex-row items-center justify-between space-y-0 p-4 pb-2">
            <div>
              <CardTitle className="text-xs font-medium text-muted-foreground">{item.label}</CardTitle>
              <div className="mt-1.5 text-2xl font-semibold tracking-tight">{item.value}</div>
            </div>
            {item.icon ? <div className="rounded-xl bg-primary/10 p-2 text-primary">{item.icon}</div> : null}
          </CardHeader>
          {item.helper ? <CardContent className="px-4 pb-3 pt-0 text-xs text-muted-foreground">{item.helper}</CardContent> : null}
        </Card>
      ))}
    </div>
  );
};

export default KpiGrid;
