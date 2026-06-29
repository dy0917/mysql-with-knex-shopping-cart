import { useContext } from "react";
import {
  Box,
  Card,
  CardContent,
  Chip,
  Container,
  Divider,
  Stack,
  Typography,
} from "@mui/material";
import { Link } from "react-router";
import { AuthContext } from "../contexts/AuthContext";

export default function Profile() {
  const { auth } = useContext(AuthContext);
  const user = auth?.user;

  const displayName = user?.name || user?.username || "Guest";
  const email = user?.email || "No email available";

  return (
    <Container maxWidth="md" sx={{ py: 4 }}>
      <Card elevation={3}>
        <CardContent>
          <Stack direction={{ xs: "column", sm: "row" }} spacing={3} alignItems="flex-start">
            <Box
              sx={{
                width: 96,
                height: 96,
                borderRadius: "50%",
                bgcolor: "primary.main",
                color: "white",
                display: "flex",
                alignItems: "center",
                justifyContent: "center",
                fontSize: 32,
                fontWeight: 700,
              }}
            >
              {displayName.charAt(0).toUpperCase()}
            </Box>

            <Box sx={{ flex: 1 }}>
              <Typography variant="h4" fontWeight={700}>
                Profile
              </Typography>
              <Typography color="text.secondary" sx={{ mt: 1 }}>
                Keep your account details up to date.
              </Typography>
              <Chip
                label={auth?.isLogin ? "Verified account" : "Account pending"}
                color={auth?.isLogin ? "success" : "default"}
                sx={{ mt: 2 }}
              />
            </Box>
          </Stack>

          <Divider sx={{ my: 3 }} />

          <Stack spacing={2}>
            <Typography>
              <strong>Name:</strong> {displayName}
            </Typography>
            <Typography>
              <strong>Email:</strong> {email}
            </Typography>
            <Typography>
              <strong>Status:</strong> {auth?.isLogin ? "Signed in" : "Not signed in"}
            </Typography>
          </Stack>

          <Box sx={{ mt: 3 }}>
            <Typography component={Link} to="/dashboard" sx={{ textDecoration: "none" }}>
              Go to dashboard
            </Typography>
          </Box>
        </CardContent>
      </Card>
    </Container>
  );
}
