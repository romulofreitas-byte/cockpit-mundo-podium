"use client";

import { PieChart, Pie, Cell, ResponsiveContainer, Legend, Tooltip } from "recharts";

interface DonutChartProps {
  data: { name: string; value: number; color: string }[];
}

export function DonutChart({ data }: DonutChartProps) {
  return (
    <ResponsiveContainer width="100%" height={220}>
      <PieChart>
        <Pie
          data={data}
          cx="50%"
          cy="50%"
          innerRadius={55}
          outerRadius={80}
          paddingAngle={3}
          dataKey="value"
        >
          {data.map((entry, index) => (
            <Cell key={`cell-${index}`} fill={entry.color} stroke="transparent" />
          ))}
        </Pie>
        <Tooltip
          formatter={(value) =>
            new Intl.NumberFormat("pt-BR", { style: "currency", currency: "BRL" }).format(
              Number(value)
            )
          }
          contentStyle={{
            backgroundColor: "#13233F",
            border: "1px solid #1E3255",
            borderRadius: "8px",
            color: "#F5F7FA",
          }}
        />
        <Legend
          wrapperStyle={{ fontSize: "12px", color: "#8A9BB8" }}
          iconType="circle"
        />
      </PieChart>
    </ResponsiveContainer>
  );
}
