import React from "react";
import {
  Paper,
  Box,
  Stack,
  Typography,
  Avatar,
} from "@mui/material";
import PhotoCameraRoundedIcon from "@mui/icons-material/PhotoCameraRounded";

export default function AccountSettings() {
  return (
    <main className="h-screen w-full p-4 flex justify-center items-start sm:items-center">
      <section className="relative w-full h-full mt-2 sm:mt-0 max-w-xs sm:max-w-sm md:max-w-md lg:max-w-md xl:max-w-lg">
        <Paper
          elevation={1}
          sx={{
            height: "100%",
            borderRadius: 2,
            overflow: "hidden",
            bgcolor: "#F9FAFB",
            border: "1px solid #E5E7EB",
            display: "flex",
            flexDirection: "column",
          }}
        >
          {/* Header bar */}
          <Box sx={{ px: 2.5, py: 1.5, borderBottom: "1px solid #E5E7EB" }}>
            <Typography variant="subtitle1" fontWeight={600} color="text.secondary">
              Account Settings
            </Typography>
          </Box>

          {/* Content */}
          <Box sx={{ flex: 1, p: { xs: 2.5, sm: 3.5, lg: 3 } }}>
            {/* Profile card */}
            <Stack spacing={1.5}>
              <Box sx={{ display: "flex", gap: 2, alignItems: "center", position: "relative" }}>
                <Box sx={{ position: "relative" }}>
                  <Avatar sx={{ width: 56, height: 56 }}>MD</Avatar>
                  {/* Camera icon badge */}
                  <Box
                    sx={{
                      position: "absolute",
                      bottom: -6,
                      left: -6,
                      bgcolor: "#F3E8FF",
                      border: "1px solid #E9D5FF",
                      color: "#7C3AED",
                      width: 28,
                      height: 28,
                      borderRadius: "9999px",
                      display: 'grid',
                      placeItems: 'center',
                      boxShadow: 1,
                    }}
                    aria-label="camera"
                  >
                    <PhotoCameraRoundedIcon sx={{ fontSize: 16 }} />
                  </Box>
                </Box>
                <Box>
                  <Typography fontWeight={800}>Marry Doe</Typography>
                  <Typography variant="body2" color="text.secondary">
                    Marry@Gmail.Com
                  </Typography>
                </Box>
              </Box>

              <Typography variant="body2" color="text.secondary" sx={{ mt: 1 }}>
                Lorem Ipsum Dolor Sit Amet, Consetetur Sadipscing Elitr, Sed Diam
                Nonumy Eirmod Tempor Invidunt Ut Labore Et Dolore Magna Aliquyam
                Erat, Sed Diam
              </Typography>

              {/* Dashed divider */}
              <Box sx={{ borderTop: "1px dashed #E5E7EB", mt: 2 }} />

              {/* Removed large empty dashed area per request */}
            </Stack>
          </Box>
        </Paper>
      </section>
    </main>
  );
}
