import { Box, Typography } from "@mui/material";
import SearchOffRounded from "@mui/icons-material/SearchOffRounded";
export function EmptyState({
  title,
  description,
}: {
  title: string;
  description: string;
}) {
  return (
    <Box sx={{ py: 7, textAlign: "center" }}>
      <SearchOffRounded sx={{ fontSize: 58, color: "text.secondary", mb: 1 }} />
      <Typography variant="h6">{title}</Typography>
      <Typography color="text.secondary">{description}</Typography>
    </Box>
  );
}
