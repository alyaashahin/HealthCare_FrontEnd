import {
  ArrowForwardRounded,
  WorkspacePremiumRounded,
} from "@mui/icons-material";
import {
  Box,
  Button,
  Card,
  CardActions,
  CardContent,
  Chip,
  Stack,
  Typography,
} from "@mui/material";
import { Link as RouterLink } from "react-router-dom";
import { DoctorMark } from "../../../components/common/DoctorMark";
import type { Doctor } from "../types/doctor.types";
export function DoctorCard({ doctor }: { doctor: Doctor }) {
  return (
    <Card
      sx={{
        height: "100%",
        display: "flex",
        flexDirection: "column",
        borderRadius: 5,
        border: "1px solid rgba(79,70,229,.09)",
        boxShadow: "0 16px 42px rgba(30,27,75,.07)",
        overflow: "hidden",
        transition: "transform .25s ease,box-shadow .25s ease",
        "&:hover": {
          transform: "translateY(-5px)",
          boxShadow: "0 24px 55px rgba(79,70,229,.14)",
        },
      }}
    >
      <Box
        sx={{
          height: 7,
          background: "linear-gradient(90deg,#4f46e5,#8b5cf6,#38bdf8)",
        }}
      />
      <CardContent sx={{ p: 3.2, flex: 1 }}>
        <Stack direction="row" spacing={2} alignItems="center">
          <DoctorMark src={doctor.imageUrl} name={doctor.name} />
          <Box minWidth={0}>
            <Typography variant="h6" fontWeight={850} noWrap>
            Dr.{doctor.name}
            </Typography>
            <Chip
              size="small"
              label={doctor.specialization}
              sx={{
                mt: 0.7,
                fontWeight: 700,
                bgcolor: "rgba(79,70,229,.09)",
                color: "primary.main",
              }}
            />
          </Box>
        </Stack>
        <Typography
          mt={2.5}
          color="text.secondary"
          lineHeight={1.75}
          sx={{
            display: "-webkit-box",
            WebkitLineClamp: 3,
            WebkitBoxOrient: "vertical",
            overflow: "hidden",
            minHeight: 84,
          }}
        >
          {doctor.bio?.trim() ||
            "View professional information and choose from the available appointment times."}
        </Typography>
        <Stack direction="row" spacing={1} alignItems="center" mt={2.2}>
          <WorkspacePremiumRounded color="primary" fontSize="small" />
          <Typography fontWeight={750}>
            {doctor.experienceYears ?? 0}{" "}
            {doctor.experienceYears === 1 ? "year" : "years"} of experience
          </Typography>
        </Stack>
      </CardContent>
      <CardActions sx={{ px: 3.2, pb: 3.2 }}>
        <Button
          component={RouterLink}
          to={`/doctors/${doctor.id}`}
          fullWidth
          variant="contained"
          endIcon={<ArrowForwardRounded />}
          sx={{ borderRadius: 3, py: 1.2, boxShadow: "none" }}
        >
          View doctor profile
        </Button>
      </CardActions>
    </Card>
  );
}
