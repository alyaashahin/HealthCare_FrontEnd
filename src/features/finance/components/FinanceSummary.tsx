import { Card, CardContent, Grid, Typography } from "@mui/material";
import type { FinanceVisit } from "../types/finance.types";

export function FinanceSummary({ visits }: { visits: FinanceVisit[] }) {
  const completedVisits = visits.filter((visit) =>
    Boolean(visit.completedAt),
  ).length;
  const totalRevenue = visits.reduce(
    (sum, visit) => sum + Number(visit.totalAmount),
    0,
  );
  const treatments = visits.reduce(
    (sum, visit) => sum + visit.treatments.length,
    0,
  );
  const items = [
    { label: "Matching visits", value: visits.length.toString() },
    { label: "Completed visits", value: completedVisits.toString() },
    { label: "Treatments", value: treatments.toString() },
    { label: "Total amount", value: `AED ${totalRevenue.toFixed(2)}` },
  ];

  return (
    <Grid container spacing={2.5}>
      {items.map((item) => (
        <Grid key={item.label} size={{ xs: 12, sm: 6, lg: 3 }}>
          <Card sx={{ height: "100%" }}>
            <CardContent>
              <Typography color="text.secondary" variant="body2">
                {item.label}
              </Typography>
              <Typography variant="h5" mt={1}>
                {item.value}
              </Typography>
            </CardContent>
          </Card>
        </Grid>
      ))}
    </Grid>
  );
}
