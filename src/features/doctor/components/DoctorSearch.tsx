import { InputAdornment, TextField } from "@mui/material";
import SearchRounded from "@mui/icons-material/SearchRounded";

interface DoctorSearchProps {
  value: string;
  onChange: (value: string) => void;
}

export function DoctorSearch({ value, onChange }: DoctorSearchProps) {
  return (
    <TextField
      fullWidth
      value={value}
      onChange={(event) => onChange(event.target.value)}
      placeholder="Search doctors by name"
      inputProps={{ "aria-label": "Search doctors by name" }}
      InputProps={{
        startAdornment: (
          <InputAdornment position="start">
            <SearchRounded color="action" />
          </InputAdornment>
        ),
      }}
      sx={{
        maxWidth: 680,
        mb: 3,
        "& .MuiOutlinedInput-root": {
          borderRadius: 3.5,
          bgcolor: "rgba(255,255,255,.88)",
          boxShadow: "0 10px 28px rgba(30,27,75,.06)",
        },
      }}
    />
  );
}
