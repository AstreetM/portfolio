import Box from "@mui/material/Box";
import Grid from "@mui/material/Grid";
import Paper from "@mui/material/Paper";
import Typography from "@mui/material/Typography";

export default function ProjectMetrics({ metrics }) {
  return (
    <Box sx={{ mx: 4, mb: 3 }}>
      <Paper
        variant="outlined"
        sx={{
          borderRadius: "12px",
          overflow: "hidden",
          "&:hover": {
            borderColor: "divider",
            boxShadow: "none",
          },
        }}
      >
        <Grid container>
          {metrics.map((metric, i) => (
            <Grid item xs={6} sm={3} key={metric.label}>
              <Box
                sx={{
                  py: 2.2,
                  px: 2,
                  textAlign: "center",
                  backgroundColor: "#FAFAFA",
                  borderRight:
                    i < metrics.length - 1
                      ? "1px solid"
                      : "none",
                  borderColor: "divider",
                  transition: "background-color 0.2s ease",
                  "&:hover": {
                    backgroundColor: "#fff",
                  },
                }}
              >
                <Typography
                  variant="h3"
                  sx={{
                    fontSize: { xs: "1.2rem", md: "1.35rem" },
                    color: "primary.main",
                    lineHeight: 1,
                    mb: 0.5,
                  }}
                >
                  {metric.value}
                </Typography>
                <Typography
                  variant="overline"
                  sx={{
                    color: "text.disabled",
                    fontSize: "10px",
                    display: "block",
                    lineHeight: 1.2,
                    letterSpacing: "0.05em",
                  }}
                >
                  {metric.label}
                </Typography>
              </Box>
            </Grid>
          ))}
        </Grid>
      </Paper>
    </Box>
  );
}