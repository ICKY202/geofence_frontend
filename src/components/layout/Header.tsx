import { AppBar, Box, Toolbar, Typography } from "@mui/material";

const Header = () => {
  return (
    <AppBar
      position="static"
      color="inherit"
      elevation={0}
      sx={{ borderBottom: 1, borderColor: "divider" }}
    >
      <Toolbar>
        <Box sx={{ flex: 1 }}>
          <Typography variant="h6">
            Fleet Management System
          </Typography>
        </Box>
      </Toolbar>
    </AppBar>
  );
};

export default Header;