import {
  Alert,
  Avatar,
  Button,
  Card,
  CardContent,
  Grid,
  Stack,
  TextField,
} from "@mui/material";
import SaveRounded from "@mui/icons-material/SaveRounded";
import { useMutation, useQuery, useQueryClient } from "@tanstack/react-query";
import { useEffect, useState } from "react";
import { LoadingSkeleton } from "../../../components/common/LoadingSkeleton";
import { SectionTitle } from "../../../components/common/SectionTitle";
import { useAuth } from "../../auth/hooks/useAuth";
import { useSnackbar } from "../../../hooks/useSnackbar";
import { getErrorMessage } from "../../../utils/error";
import { getProfile, saveProfile } from "../api/api";
import type { ProfileInput } from "../types/types";
const empty: ProfileInput = {
  specialization: "",
  bio: "",
  imageUrl: "",
  phone: "",
  experienceYears: null,
};
export function DoctorProfilePage() {
  const auth = useAuth(),
    snack = useSnackbar(),
    qc = useQueryClient(),
    q = useQuery({
      queryKey: ["doctor-profile"],
      queryFn: getProfile,
      retry: false,
    });
  const [form, setForm] = useState(empty);
  useEffect(() => {
    if (q.data)
      setForm({
        specialization: q.data.specialization,
        bio: q.data.bio || "",
        imageUrl: q.data.imageUrl || "",
        phone: q.data.phone || "",
        experienceYears: q.data.experienceYears,
      });
  }, [q.data]);
  const m = useMutation({
    mutationFn: () => saveProfile(form, Boolean(q.data)),
    onSuccess: () => {
      void qc.invalidateQueries({ queryKey: ["doctor-profile"] });
      snack.show("Doctor profile saved successfully", "success");
    },
    onError: (e) => snack.show(getErrorMessage(e), "error"),
  });
  if (q.isPending) return <LoadingSkeleton count={2} />;
  return (
    <Stack spacing={3}>
      <SectionTitle
        eyebrow="DOCTOR PROFILE"
        title="Professional profile"
        description="Add or update the information patients see when browsing doctors."
      />
      {q.isError && (
        <Alert severity="info">
          No profile exists yet. Complete the form to create it.
        </Alert>
      )}
      <Card>
        <CardContent sx={{ p: { xs: 2.5, md: 4 } }}>
          <Grid container spacing={2.5}>
            <Grid size={{ xs: 12 }}>
              <Stack alignItems="center">
                <Avatar
                  src={form.imageUrl || undefined}
                  sx={{ width: 88, height: 88, fontSize: 30 }}
                >
                  {auth.user?.name[0]}
                </Avatar>
              </Stack>
            </Grid>
            {(
              [
                ["specialization", "Specialization"],
                ["phone", "Phone"],
                ["imageUrl", "Image URL"],
              ] as const
            ).map(([k, l]) => (
              <Grid
                key={k}
                size={{ xs: 12, md: k === "specialization" ? 6 : 3 }}
              >
                <TextField
                  fullWidth
                  label={l}
                  value={form[k] ?? ""}
                  onChange={(e) => setForm({ ...form, [k]: e.target.value })}
                />
              </Grid>
            ))}
            <Grid size={{ xs: 12, md: 3 }}>
              <TextField
                fullWidth
                type="number"
                label="Experience years"
                value={form.experienceYears ?? ""}
                onChange={(e) =>
                  setForm({
                    ...form,
                    experienceYears:
                      e.target.value === "" ? null : Number(e.target.value),
                  })
                }
              />
            </Grid>
            <Grid size={{ xs: 12 }}>
              <TextField
                fullWidth
                multiline
                minRows={4}
                label="Biography"
                value={form.bio}
                onChange={(e) => setForm({ ...form, bio: e.target.value })}
              />
            </Grid>
            <Grid size={{ xs: 12 }}>
              <Button
                variant="contained"
                startIcon={<SaveRounded />}
                disabled={!form.specialization.trim() || m.isPending}
                onClick={() => m.mutate()}
              >
                {q.data ? "Update profile" : "Create profile"}
              </Button>
            </Grid>
          </Grid>
        </CardContent>
      </Card>
    </Stack>
  );
}
