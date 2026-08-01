import { Box, Skeleton } from "@mui/material";
export function LoadingSkeleton({ count = 3 }: { count?: number }) {
  return (
    <Box
      sx={{
        display: "grid",
        gridTemplateColumns: {
          xs: "1fr",
          sm: "repeat(2,1fr)",
          lg: "repeat(3,1fr)",
        },
        gap: 3,
      }}
    >
      {Array.from({ length: count }, (_, index) => (
        <Skeleton key={index} variant="rounded" height={300} />
      ))}
    </Box>
  );
}
