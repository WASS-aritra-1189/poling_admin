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
          <CardHeader className="flex flex-row items-start justify-between space-y-0 pb-4">
            <div>
              <CardTitle className="text-sm font-medium text-muted-foreground">{item.label}</CardTitle>
              <div className="mt-3 text-3xl font-semibold tracking-tight">{item.value}</div>
            </div>
            {item.icon ? <div className="rounded-2xl bg-primary/10 p-3 text-primary">{item.icon}</div> : null}
          </CardHeader>
          {item.helper ? <CardContent className="pt-0 text-sm text-muted-foreground">{item.helper}</CardContent> : null}
        </Card>
      ))}
    </div>
  );
};

export default KpiGrid;
