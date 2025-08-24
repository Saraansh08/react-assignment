import React, { useState } from "react";
import { Paper, Box, Stack, Typography, TextField, Button } from "@mui/material";
import { grey } from "@mui/material/colors";

export default function Login() {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");

  const isValid = email.trim() !== "" && password.trim() !== "";

  return (
    <main className="h-screen w-full p-4 flex justify-center items-start sm:items-center">
      {/* Card wrapper to keep sizing consistent with Welcome */}
      <section className="relative w-full h-full mt-2 sm:mt-0 max-w-xs sm:max-w-sm md:max-w-md lg:max-w-md xl:max-w-lg">
        <Paper
          elevation={1}
          sx={{
            height: "100%",
            borderRadius: 2,
            overflow: "hidden",
            bgcolor: "#F9FAFB",
            border: "1px solid #E5E7EB",
          }}
        >
          <Box
            sx={{
              height: "100%",
              display: "flex",
              flexDirection: "column",
              p: { xs: 2.5, sm: 3.5, lg: 3 },
            }}
          >
            {/* Header */}
            <Stack spacing={1} sx={{ mb: 3 }}>
              <Typography variant="h4" fontWeight={800} lineHeight={1.2}>
                Signin to your
                <br />
                PopX account
              </Typography>
              <Typography variant="body2" color="text.secondary">
                Lorem ipsum dolor sit amet, consectetur adipiscing elit,
              </Typography>
            </Stack>

            {/* Form */}
            <Stack component="form" spacing={2.5}>
              <TextField
                fullWidth
                label="Email Address"
                placeholder="Enter email address"
                variant="outlined"
                margin="dense"
                value={email}
                size="small"
                onChange={(e) => setEmail(e.target.value)}
                sx={{
                  mb: 1.5,
                  "& label.Mui-focused": {
                    color: "purple",   // label turns purple on focus
                  },
                  "& .MuiOutlinedInput-root": {
                    "& fieldset": {
                      borderColor: grey[400], // lighter grey
                    },
                    "&:hover fieldset": {
                      borderColor: grey[400],
                    },
                    "&.Mui-focused fieldset": {
                      borderColor: `${grey[300]} !important`, // force lighter grey even when focused
                    },
                  },
                }}
              />



              <TextField
                fullWidth
                label="Password"
                placeholder="Enter password"
                variant="outlined"
                margin="dense"
                type="password"
                value={password}
                size="small"
                onChange={(e) => setPassword(e.target.value)}
                sx={{
                  mb: 1.5,
                  "& label.Mui-focused": {
                    color: "purple",   // label turns purple on focus
                  },
                  "& .MuiOutlinedInput-root": {
                    "& fieldset": {
                      borderColor: grey[400], // lighter grey
                    },
                    "&:hover fieldset": {
                      borderColor: grey[400],
                    },
                    "&.Mui-focused fieldset": {
                      borderColor: `${grey[300]} !important`, // keep it light grey even when focused
                    },
                  },
                }}
              />


              <Button
                type="button"
                variant="contained"
                disabled={!isValid}
                disableElevation
                sx={{
                  py: 1.25,
                  fontWeight: 700,
                  bgcolor: isValid ? "primary.main" : "grey.300",
                  color: isValid ? "primary.contrastText" : "grey.700",
                  borderColor: isValid ? "primary.main" : "grey.300",
                  "&:hover": {
                    bgcolor: isValid ? "primary.dark" : "grey.300",
                  },
                }}
                fullWidth
              >
                Login
              </Button>
            </Stack>
          </Box>
        </Paper>
      </section>
    </main>
  );
}
