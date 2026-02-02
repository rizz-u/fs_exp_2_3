import {
  Typography,
  Grid,
  Card,
  CardContent,
  Button,
  Stack,
} from "@mui/material";

import { useState } from "react";
import PageWrapper from "../components/PageWrapper";

import {
  BarChart,
  Bar,
  XAxis,
  YAxis,
  Tooltip,
  ResponsiveContainer,
  PieChart,
  Pie,
  Cell,
} from "recharts";

const stats = [
  { title: "Total Users", value: "1,234" },
  { title: "Monthly Revenue", value: "₹78,900" },
  { title: "New Registrations", value: "156" },
];

const barData = [
  { month: "Jan", users: 400 },
  { month: "Feb", users: 600 },
  { month: "Mar", users: 800 },
  { month: "Apr", users: 700 },
];

const pieData = [
  { name: "Students", value: 65 },
  { name: "Faculty", value: 20 },
  { name: "Admins", value: 15 },
];

const COLORS = ["#c00000", "#ff9800", "#4caf50"];

export default function Reports() {
  const [filter, setFilter] = useState("all");

  const handleDownload = () => {
    alert("Report downloaded successfully (demo)");
  };

  const filteredBarData =
    filter === "7"
      ? barData.slice(-2)
      : filter === "30"
      ? barData.slice(-4)
      : barData;

  return (
    <PageWrapper>
      {/* Header */}
      <Stack direction="row" justifyContent="space-between" mb={3}>
        <Typography variant="h4">Reports & Analytics</Typography>
        <Button
          variant="contained"
          sx={{ bgcolor: "#c00000" }}
          onClick={handleDownload}
        >
          Download Report
        </Button>
      </Stack>
      <Stack direction="row" spacing={1} mb={2}>
        <Button
          variant={filter === "7" ? "contained" : "outlined"}
          onClick={() => setFilter("7")}
          sx={{
            transition: "0.2s",
            "&:hover": { transform: "scale(1.05)" },
          }}
        >
          Last 7 Days
        </Button>

        <Button
          variant={filter === "30" ? "contained" : "outlined"}
          onClick={() => setFilter("30")}
          sx={{
            transition: "0.2s",
            "&:hover": { transform: "scale(1.05)" },
          }}
        >
          Last 30 Days
        </Button>

        <Button
          variant={filter === "all" ? "contained" : "outlined"}
          onClick={() => setFilter("all")}
          sx={{
            transition: "0.2s",
            "&:hover": { transform: "scale(1.05)" },
          }}
        >
          All Time
        </Button>
      </Stack>

      <Typography variant="caption" color="text.secondary" mb={2} display="block">
        Showing data for: {filter === "all" ? "All Time" : `Last ${filter} Days`}
      </Typography>

      {/* KPI Cards */}
      <Grid container spacing={3} mb={3}>
        {stats.map((stat, index) => (
          <Grid item xs={12} md={4} key={index}>
            <Card
              sx={{
                transition: "0.3s",
                "&:hover": {
                  transform: "translateY(-5px)",
                },
              }}
            >
              <CardContent>
                <Typography color="textSecondary" gutterBottom>
                  {stat.title}
                </Typography>
                <Typography variant="h5">{stat.value}</Typography>
              </CardContent>
            </Card>
          </Grid>
        ))}
      </Grid>

      {/* Charts Section */}
      <Grid container spacing={3}>
        <Grid item xs={12} md={6}>
          <Card>
            <CardContent>
              <Typography variant="h6" mb={2}>Users Over Time</Typography>
              <ResponsiveContainer width="100%" height={300}>
                <BarChart data={filteredBarData}>
                  <XAxis dataKey="month" />
                  <YAxis />
                  <Tooltip />
                  <Bar dataKey="users" fill="#c00000" />
                </BarChart>
              </ResponsiveContainer>
            </CardContent>
          </Card>
        </Grid>
        <Grid item xs={12} md={6}>
          <Card>
            <CardContent>
              <Typography variant="h6" mb={2}>User Distribution</Typography>
              <ResponsiveContainer width="100%" height={300}>
                <PieChart>
                  <Pie data={pieData} cx="50%" cy="50%" labelLine={false} label>
                    {pieData.map((entry, index) => (
                      <Cell key={`cell-${index}`} fill={COLORS[index]} />
                    ))}
                  </Pie>
                  <Tooltip />
                </PieChart>
              </ResponsiveContainer>
            </CardContent>
          </Card>
        </Grid>
      </Grid>
    </PageWrapper>
  );
}
