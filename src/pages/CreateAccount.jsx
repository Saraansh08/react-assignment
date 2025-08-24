import React, { useState } from "react";
import {
  Paper,
  Box,
  Stack,
  Typography,
  TextField,
  Button,
  RadioGroup,
  FormControlLabel,
  Radio,
  FormLabel,
} from "@mui/material";
import { grey } from "@mui/material/colors";

export default function CreateAccount() {
  const [fullName, setFullName] = useState("");
  const [phone, setPhone] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [company, setCompany] = useState("");
  const [isAgency, setIsAgency] = useState("yes");

  const requiredValid =
    fullName.trim() && phone.trim() && email.trim() && password.trim();

  const textFieldSx = {
    mb: 2.5,
    "& label.Mui-focused": { color: "purple" },
    "& .MuiOutlinedInput-root": {
      "& fieldset": { borderColor: grey[400] },
      "&:hover fieldset": { borderColor: grey[400] },
      "&.Mui-focused fieldset": { borderColor: `${grey[300]} !important` },
    },
  };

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
            <Stack spacing={1} sx={{ mb: 2 }}>
              <Typography variant="h4" fontWeight={800} lineHeight={1.2}>
                Create your
                <br />
                PopX account
              </Typography>
            </Stack>

            {/* Form */}
            <Stack component="form" spacing={3} sx={{ flexGrow: 1 }}>
              <TextField
                fullWidth
                label="Full Name*"
                placeholder="Marry Doe"
                variant="outlined"
                margin="dense"
                size="small"
                value={fullName}
                onChange={(e) => setFullName(e.target.value)}
                sx={textFieldSx || { mb: 2 }}
              />

              <TextField
                fullWidth
                label="Phone number*"
                placeholder="9876543210"
                variant="outlined"
                margin="dense"
                size="small"
                type="tel"
                value={phone}
                onChange={(e) => setPhone(e.target.value)}
                sx={textFieldSx || { mb: 2 }}
              />

              <TextField
                fullWidth
                label="Email address*"
                placeholder="example@email.com"
                variant="outlined"
                margin="dense"
                size="small"
                type="email"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                sx={textFieldSx || { mb: 2 }}
              />

              <TextField
                fullWidth
                label="Password*"
                placeholder="Enter password"
                variant="outlined"
                margin="dense"
                size="small"
                type="password"
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                sx={textFieldSx || { mb: 2 }}
              />

              <TextField
                fullWidth
                label="Company name"
                placeholder="Company Inc."
                variant="outlined"
                margin="dense"
                size="small"
                value={company}
                onChange={(e) => setCompany(e.target.value)}
                sx={textFieldSx || { mb: 2 }}
              />

              <Box>
                <FormLabel
                  sx={{
                    fontSize: 12,
                    fontWeight: 700,
                    color: "primary.main",
                    mb: 2,
                  }}
                >
                  Are you an Agency?*
                </FormLabel>
                <RadioGroup
                  row
                  value={isAgency}
                  onChange={(e) => setIsAgency(e.target.value)}
                >
                  <FormControlLabel
                    value="yes"
                    control={
                      <Radio
                        sx={{
                          color: "#7C3AED",
                          "&.Mui-checked": { color: "#7C3AED" },
                        }}
                      />
                    }
                    label="Yes"
                  />
                  <FormControlLabel value="no" control={<Radio />} label="No" />
                </RadioGroup>
              </Box>
            </Stack>

            {/* Sticky footer button inside the card */}
            <Box sx={{ mt: "auto" }}>
              <Button
                type="button"
                variant="contained"
                fullWidth
                disableElevation
                disabled={!requiredValid}
                sx={{
                  py: 1.25,
                  fontWeight: 700,
                  bgcolor: requiredValid ? "primary.main" : "grey.300",
                  color: requiredValid ? "primary.contrastText" : "grey.700",
                  borderColor: requiredValid ? "primary.main" : "grey.300",
                  "&:hover": {
                    bgcolor: requiredValid ? "primary.dark" : "grey.300",
                  },
                }}
              >
                Create Account
              </Button>
            </Box>
          </Box>
        </Paper>
      </section>
    </main>
  );
}
