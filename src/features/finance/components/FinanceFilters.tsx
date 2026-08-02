import { Button, Grid, TextField } from "@mui/material";
import SearchRounded from "@mui/icons-material/SearchRounded";
import RestartAltRounded from "@mui/icons-material/RestartAltRounded";
import type { FinanceVisitFilters } from "../types/finance.types";

interface FinanceFiltersProps {
  value: FinanceVisitFilters;
  loading: boolean;
  onChange: (value: FinanceVisitFilters) => void;
  onSearch: () => void;
  onReset: () => void;
}

export function FinanceFilters({
  value,
  loading,
  onChange,
  onSearch,
  onReset,
}: FinanceFiltersProps) {
  return (
    <Grid container spacing={2} alignItems="center">
      <Grid size={{ xs: 12, md: 4 }}>
        <TextField
          fullWidth
          label="Visit ID"
          value={value.visitId ?? ""}
          onChange={(event) =>
            onChange({ ...value, visitId: event.target.value })
          }
        />
      </Grid>
      <Grid size={{ xs: 12, md: 4 }}>
        <TextField
          fullWidth
          label="Doctor name"
          value={value.doctorName ?? ""}
          onChange={(event) =>
            onChange({ ...value, doctorName: event.target.value })
          }
        />
      </Grid>
      <Grid size={{ xs: 12, md: 4 }}>
        <TextField
          fullWidth
          label="Patient name"
          value={value.patientName ?? ""}
          onChange={(event) =>
            onChange({ ...value, patientName: event.target.value })
          }
        />
      </Grid>
      <Grid size={{ xs: 12 }} display="flex" gap={1.5} flexWrap="wrap">
        <Button
          variant="contained"
          startIcon={<SearchRounded />}
          disabled={loading}
          onClick={onSearch}
        >
          Search visits
        </Button>
        <Button
          variant="outlined"
          startIcon={<RestartAltRounded />}
          disabled={loading}
          onClick={onReset}
        >
          Reset filters
        </Button>
      </Grid>
    </Grid>
  );
}
