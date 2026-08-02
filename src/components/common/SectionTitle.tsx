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
        mb: 3,
      }}
    >
      {eyebrow && (
        <Typography
          color="primary"
          fontWeight={800}
          letterSpacing={1.7}
          variant="overline"
        >
          {eyebrow}
        </Typography>
      )}
      <Typography
        variant="h3"
        sx={{
          fontSize: { xs: "1.9rem", md: "2.4rem" },
          lineHeight: 1.12,
          letterSpacing: "-.035em",
          maxWidth: 760,
        }}
      >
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
