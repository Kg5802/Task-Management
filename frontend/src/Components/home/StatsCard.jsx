import {
  Card,
  CardContent,
  Typography,
  Box,
} from "@mui/material";

const StatsCard = ({
  title,
  value,
  icon,
  bgColor,
}) => {
  return (
    <Card
      elevation={2}
      className="rounded-xl"
    >
      <CardContent>
        <Box className="flex justify-between items-center">
          <div>
            <Typography
              variant="body2"
              color="text.secondary"
            >
              {title}
            </Typography>

            <Typography
              variant="h4"
              fontWeight="bold"
            >
              {value}
            </Typography>
          </div>

          <div
            className={`w-12 h-12 rounded-lg flex items-center justify-center ${bgColor}`}
          >
            {icon}
          </div>
        </Box>
      </CardContent>
    </Card>
  );
};

export default StatsCard;