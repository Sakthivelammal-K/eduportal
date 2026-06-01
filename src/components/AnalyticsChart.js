import {
LineChart,
Line,
XAxis,
YAxis,
CartesianGrid,
Tooltip,
ResponsiveContainer
} from "recharts";

function AnalyticsChart() {

const data = [
    { month: "Jan", students: 20 },
    { month: "Feb", students: 35 },
    { month: "Mar", students: 50 },
    { month: "Apr", students: 70 },
    { month: "May", students: 95 },
    { month: "Jun", students: 120 }
];

return (

    <div className="analytics-card">

        <h3>Student Growth Analytics</h3>

        <ResponsiveContainer width="100%" height={300}>

            <LineChart data={data}>

                <CartesianGrid strokeDasharray="3 3" />

                <XAxis dataKey="month" />

                <YAxis />

                <Tooltip />

                <Line
                    type="monotone"
                    dataKey="students"
                    stroke="#2563eb"
                    strokeWidth={3}
                />

            </LineChart>

        </ResponsiveContainer>

    </div>
);

}

export default AnalyticsChart;
