"use client";

import {
  LineChart,
  Line,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  ResponsiveContainer,
  Legend,
} from "recharts";

interface EvolutionLineChartProps {
  data: { mes: string; entradas: number; saidas: number }[];
}

export function EvolutionLineChart({ data }: EvolutionLineChartProps) {
  return (
    <ResponsiveContainer width="100%" height={220}>
      <LineChart data={data}>
        <CartesianGrid strokeDasharray="3 3" stroke="#1E3255" />
        <XAxis dataKey="mes" stroke="#8A9BB8" fontSize={12} />
        <YAxis
          stroke="#8A9BB8"
          fontSize={12}
          tickFormatter={(v) => `${(v / 1000).toFixed(0)}k`}
        />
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
        <Legend wrapperStyle={{ fontSize: "12px", color: "#8A9BB8" }} />
        <Line
          type="monotone"
          dataKey="entradas"
          name="Entradas"
          stroke="#3ECF8E"
          strokeWidth={2}
          dot={{ fill: "#3ECF8E", r: 3 }}
        />
        <Line
          type="monotone"
          dataKey="saidas"
          name="Saídas"
          stroke="#F0526B"
          strokeWidth={2}
          dot={{ fill: "#F0526B", r: 3 }}
        />
      </LineChart>
    </ResponsiveContainer>
  );
}

interface DailyProgressChartProps {
  data: { day: number; percent: number }[];
  currentDay: number;
}

export function DailyProgressChart({ data, currentDay }: DailyProgressChartProps) {
  return (
    <ResponsiveContainer width="100%" height={200}>
      <LineChart data={data}>
        <CartesianGrid strokeDasharray="3 3" stroke="#1E3255" />
        <XAxis dataKey="day" stroke="#8A9BB8" fontSize={11} />
        <YAxis stroke="#8A9BB8" fontSize={11} domain={[0, 100]} tickFormatter={(v) => `${v}%`} />
        <Tooltip
          formatter={(value) => `${Math.round(Number(value))}%`}
          contentStyle={{
            backgroundColor: "#13233F",
            border: "1px solid #1E3255",
            borderRadius: "8px",
            color: "#F5F7FA",
          }}
        />
        <Line
          type="monotone"
          dataKey="percent"
          name="Conclusão"
          stroke="#F4B71E"
          strokeWidth={2}
          dot={(props) => {
            const { cx, cy, payload } = props;
            const isToday = payload.day === currentDay;
            return (
              <circle
                key={payload.day}
                cx={cx}
                cy={cy}
                r={isToday ? 6 : 3}
                fill={isToday ? "#F4B71E" : "#F4B71E"}
                stroke={isToday ? "#F5F7FA" : "none"}
                strokeWidth={isToday ? 2 : 0}
              />
            );
          }}
        />
      </LineChart>
    </ResponsiveContainer>
  );
}
