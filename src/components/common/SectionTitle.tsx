import { Box, Typography } from "@mui/material";
export function SectionTitle({
  eyebrow,
  title,
  description,
  center = false,
}: {
  eyebrow?: string;
  title: string;
  description?: string;
  center?: boolean;
}) {
  return (
    <Box
      sx={{
        maxWidth: 720,
        mx: center ? "auto" : 0,
        textAlign: center ? "center" : "left",
        mb: 4,
      }}
    >
      {eyebrow && (
        <Typography
          color="primary"
          fontWeight={700}
          letterSpacing={1.5}
          variant="overline"
        >
          {eyebrow}
        </Typography>
      )}
      <Typography variant="h3" sx={{ fontSize: { xs: "2rem", md: "2.8rem" } }}>
        {title}
      </Typography>
      {description && (
        <Typography color="text.secondary" mt={1.5} lineHeight={1.8}>
          {description}
        </Typography>
      )}
    </Box>
  );
}
