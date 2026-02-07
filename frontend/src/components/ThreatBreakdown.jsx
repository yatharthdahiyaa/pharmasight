import React from 'react';
import { PieChart, Pie, Tooltip, ResponsiveContainer, Cell } from 'recharts';
import { Shield } from 'lucide-react';

const ThreatBreakdown = ({ data }) => {
    const chartData = data || [
        { name: 'High', value: 2, color: '#004c4c' },
        { name: 'Medium', value: 3, color: '#008080' },
        { name: 'Low', value: 5, color: '#66b2b2' },
    ];

    const total = chartData.reduce((sum, item) => sum + item.value, 0);

    return (
        <div className="p-6 bg-card rounded-2xl border shadow-sm h-full">
            {/* Header */}
            <div className="flex items-center gap-3 mb-6">
                <div className="w-10 h-10 rounded-xl gradient-primary flex items-center justify-center">
                    <Shield className="w-5 h-5 text-white" />
                </div>
                <div>
                    <h3 className="text-lg font-semibold text-foreground">Risk Distribution</h3>
                    <p className="text-xs text-muted-foreground">Trial threat levels</p>
                </div>
            </div>

            {/* Chart */}
            <div className="h-[200px] w-full relative">
                <ResponsiveContainer width="100%" height="100%">
                    <PieChart>
                        <Pie
                            data={chartData}
                            cx="50%"
                            cy="50%"
                            innerRadius={55}
                            outerRadius={85}
                            paddingAngle={4}
                            dataKey="value"
                            strokeWidth={0}
                        >
                            {chartData.map((entry, index) => (
                                <Cell key={`cell-${index}`} fill={entry.color} />
                            ))}
                        </Pie>
                        <Tooltip
                            contentStyle={{
                                backgroundColor: 'hsl(var(--card))',
                                borderColor: 'hsl(var(--border))',
                                borderRadius: '12px',
                                boxShadow: '0 10px 25px -5px rgb(0 0 0 / 0.1)'
                            }}
                            itemStyle={{ color: 'hsl(var(--foreground))' }}
                        />
                    </PieChart>
                </ResponsiveContainer>
                {/* Center Text */}
                <div className="absolute inset-0 flex items-center justify-center pointer-events-none">
                    <div className="text-center">
                        <div className="text-3xl font-bold text-foreground">{total}</div>
                        <div className="text-xs text-muted-foreground">Total</div>
                    </div>
                </div>
            </div>

            {/* Legend */}
            <div className="mt-6 space-y-3">
                {chartData.map((item, index) => (
                    <div
                        key={index}
                        className="flex items-center justify-between p-3 rounded-xl bg-muted/30 hover:bg-muted/50 transition-colors"
                    >
                        <div className="flex items-center gap-3">
                            <div
                                className="w-4 h-4 rounded-full shadow-sm"
                                style={{ backgroundColor: item.color }}
                            />
                            <span className="text-sm font-medium text-foreground">{item.name} Risk</span>
                        </div>
                        <div className="flex items-center gap-3">
                            <span className="text-lg font-bold text-foreground">{item.value}</span>
                            <span className="text-xs text-muted-foreground bg-muted px-2 py-1 rounded-md">
                                {total > 0 ? Math.round((item.value / total) * 100) : 0}%
                            </span>
                        </div>
                    </div>
                ))}
            </div>
        </div>
    );
};

export default ThreatBreakdown;
