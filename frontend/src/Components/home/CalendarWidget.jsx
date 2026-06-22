import { useState } from "react";
import { Paper } from "@mui/material";
import CalendarMonthIcon from "@mui/icons-material/CalendarMonth";
import { LocalizationProvider } from "@mui/x-date-pickers/LocalizationProvider";
import { AdapterDayjs } from "@mui/x-date-pickers/AdapterDayjs";
import { DateCalendar } from "@mui/x-date-pickers/DateCalendar";
import dayjs from "dayjs";

const CalendarWidget = () => {
  const [date, setDate] = useState(dayjs());

  return (
    <Paper
      elevation={2}
      className="rounded-xl p-3 h-fit"
    >
      {/* Header */}
      <div className="flex items-center gap-2 mb-2">
        <CalendarMonthIcon
          fontSize="small"
          className="text-sky-500"
        />

        <h2 className="text-sm font-semibold text-gray-700">
          Calendar
        </h2>
      </div>

      {/* Calendar */}
      <LocalizationProvider dateAdapter={AdapterDayjs}>
        <DateCalendar
          value={date}
          onChange={(newValue) =>
            setDate(newValue)
          }
          sx={{
            width: 280,
            height: 300,

            "& .MuiPickersCalendarHeader-root": {
              minHeight: "40px",
            },

            "& .MuiPickersCalendarHeader-label": {
              fontSize: "14px",
              fontWeight: 600,
            },

            "& .MuiDayCalendar-weekDayLabel": {
              fontSize: "12px",
              fontWeight: 600,
            },

            "& .MuiPickersDay-root": {
              fontSize: "12px",
              width: "32px",
              height: "32px",
            },

            "& .Mui-selected": {
              backgroundColor:
                "#0ea5e9 !important",
            },
          }}
        />
      </LocalizationProvider>
    </Paper>
  );
};

export default CalendarWidget;