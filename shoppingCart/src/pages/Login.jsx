import React, { useContext } from "react";
import { Link as RouterLink, useLocation, useNavigate } from "react-router";
import {
  Button,
  CssBaseline,
  TextField,
  Link,
  Grid,
  Typography,
  Container,
  Alert,
} from "@mui/material";
import { useForm, Controller } from "react-hook-form";
import { AuthContext } from "../contexts/AuthContext";
import { loginRequest } from "../API/authAPI";

function Copyright() {
  return (
    <Typography variant="body2" color="textSecondary" align="center">
      {"Copyright © "}
      <Link color="inherit" href="https://material-ui.com/">
        Your Website
      </Link>{" "}
      {new Date().getFullYear()}
      {"."}
    </Typography>
  );
}

const classes = {
  root: {
    height: "100vh",
    backgroundRepeat: "no-repeat",
    backgroundPosition: "center",
    backgroundSize: "cover",

    display: "flex",
    alignItems: "center",
    justifyContent: "center",
  },
  size: {
    display: "flex",
    flexDirection: "column",
    alignItems: "center",
    justifyContent: "center",
  },

  paper: {
    display: "flex",
    flexDirection: "column",
    alignItems: "center",
  },
  form: {
    width: "100%", // Fix IE 11 issue.
  },
};

export default function Login(props) {
  const { auth, authDispatch } = useContext(AuthContext);
  const [error, setError] = React.useState();
  const location = useLocation();
  const navigate = useNavigate();
  const {
    control,
    handleSubmit,
    formState: { errors },
  } = useForm({
    defaultValues: { emailId: "", password: "" },
  });

  const handelLogin = async (data) => {
    try {
      const result = await loginRequest(data);
      authDispatch({ type: "logined", payload: result });
      navigate("/");
    } catch (e) {
      setError("Username or password is not correct.");
      console.log(e);
    }
  };

  return (
    <Container>
      <Grid container sx={{ m: 4 }}>
        <CssBaseline />
        <Grid size={8} sx={{ m: "auto" }}>
          <div className={classes.paper}>
            <Typography component="h1" variant="h5">
              Sign in
            </Typography>
            <form className={classes.form} noValidate onSubmit={handleSubmit(handelLogin)}>
              <Controller
                name="emailId"
                control={control}
                rules={{
                  required: "Email is required",
                  pattern: {
                    value: /^[^\s@]+@[^\s@]+\.[^\s@]+$/,
                    message: "Enter a valid email address",
                  },
                }}
                render={({ field }) => (
                  <TextField
                    {...field}
                    variant="outlined"
                    margin="normal"
                    required
                    fullWidth
                    id="emailId"
                    label="Email"
                    autoFocus
                    error={Boolean(errors.emailId)}
                    helperText={errors.emailId?.message}
                  />
                )}
              />
              <Controller
                name="password"
                control={control}
                rules={{ required: "Password is required" }}
                render={({ field }) => (
                  <TextField
                    {...field}
                    variant="outlined"
                    margin="normal"
                    required
                    fullWidth
                    name="password"
                    label="Password"
                    type="password"
                    id="password"
                    autoComplete="current-password"
                    error={Boolean(errors.password)}
                    helperText={errors.password?.message}
                  />
                )}
              />
              {location.state?.message && (
                <Alert severity="success" sx={{ mb: 2 }}>
                  {location.state.message}
                </Alert>
              )}
              {error && (
                <>
                  <Alert severity="error">{error}</Alert>
                </>
              )}
              <Button
                type="submit"
                fullWidth
                variant="contained"
                color="primary"
                className={classes.submit}
              >
                Sign In
              </Button>
              <Grid container>
                <Grid item>
                  <Link component={RouterLink} to="/register" variant="body2">
                    {"Don't have an account? Sign Up"}
                  </Link>
                </Grid>
              </Grid>
            </form>
          </div>
        </Grid>
      </Grid>
    </Container>
  );
}
