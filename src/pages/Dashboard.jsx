import { Grid, Card, CardContent, Typography, Button } from "@mui/material";
import RevenueChart from "../charts/RevenueChart";
import PageWrapper from "../components/PageWrapper";

export default function Dashboard() {
  return (
    <PageWrapper>
      <Typography variant="h4" gutterBottom>
        Dashboard Overview
      </Typography>

      <Grid container spacing={3}>
        {["Users", "Orders", "Revenue"].map((item, i) => (
          <Grid item xs={12} md={4} key={i}>
            <Card
              sx={{
                transition: "0.3s",
                "&:hover": { transform: "scale(1.05)", boxShadow: 6 }
              }}
            >
              <CardContent>
                <Typography variant="h6">{item}</Typography>
                <Typography variant="h4">123</Typography>
              </CardContent>
            </Card>
          </Grid>
        ))}
      </Grid>

      <Card sx={{ mt: 4, p: 2 }}>
        <Typography variant="h6">Revenue Growth</Typography>
        <RevenueChart />
      </Card>

      <Button
        variant="contained"
        sx={{ mt: 3, bgcolor: "#c00000" }}
      >
        Download Report
      </Button>
    </PageWrapper>
  );
}
