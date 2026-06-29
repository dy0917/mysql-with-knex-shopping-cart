import { useContext } from "react";
import {
  Box,
  Card,
  CardContent,
  Chip,
  Container,
  Stack,
  Typography,
} from "@mui/material";
import { AuthContext } from "../contexts/AuthContext";
import { CartContext } from "../contexts/CartContext";

export default function Dashboard() {
  const { auth } = useContext(AuthContext);
  const { cart } = useContext(CartContext);

  const displayName = auth?.user?.name || auth?.user?.username || "there";
  const itemCount = cart?.length || 0;

  return (
    <Container maxWidth="lg" sx={{ py: 4 }}>
      <Typography variant="h4" fontWeight={700}>
        Dashboard
      </Typography>
      <Typography color="text.secondary" sx={{ mt: 1 }}>
        Welcome back, {displayName}. Here is a quick snapshot of your account.
      </Typography>

      <Stack direction={{ xs: "column", md: "row" }} spacing={3} sx={{ mt: 3 }}>
        <Card sx={{ flex: 1 }}>
          <CardContent>
            <Typography variant="h6" fontWeight={600}>
              Account status
            </Typography>
            <Typography color="text.secondary" sx={{ mt: 1 }}>
              You are currently signed in and ready to shop.
            </Typography>
            <Chip
              label={auth?.isLogin ? "Signed in" : "Guest"}
              color={auth?.isLogin ? "success" : "default"}
              sx={{ mt: 2 }}
            />
          </CardContent>
        </Card>

        <Card sx={{ flex: 1 }}>
          <CardContent>
            <Typography variant="h6" fontWeight={600}>
              Cart summary
            </Typography>
            <Typography variant="h3" fontWeight={700} sx={{ mt: 1 }}>
              {itemCount}
            </Typography>
            <Typography color="text.secondary" sx={{ mt: 1 }}>
              {itemCount === 1 ? "item" : "items"} ready in your cart.
            </Typography>
          </CardContent>
        </Card>
      </Stack>

      <Card sx={{ mt: 3 }}>
        <CardContent>
          <Typography variant="h6" fontWeight={600}>
            Quick actions
          </Typography>
          <Box sx={{ mt: 2, display: "flex", flexWrap: "wrap", gap: 1 }}>
            <Chip label="View products" color="primary" variant="outlined" />
            <Chip label="Check orders" color="primary" variant="outlined" />
            <Chip label="Update profile" color="primary" variant="outlined" />
          </Box>
        </CardContent>
      </Card>
    </Container>
  );
}
