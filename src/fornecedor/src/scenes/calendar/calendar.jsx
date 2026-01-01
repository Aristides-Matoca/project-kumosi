import React, { useState } from "react";
import FullCalendar from "@fullcalendar/react";
import dayGridPlugin from "@fullcalendar/daygrid";
import timeGridPlugin from "@fullcalendar/timegrid";
import interactionPlugin from "@fullcalendar/interaction";
import listPlugin from "@fullcalendar/list";
import {
  Box,
  List,
  ListItem,
  ListItemText,
  Typography,
  useTheme,
} from "@mui/material";
import Header from "../../components/Header";
import { tokens } from "../../theme";

const formatDateToString = (date) => {
  const options = { year: "numeric", month: "short", day: "numeric" };
  return new Date(date).toLocaleDateString(undefined, options);
};

const Calendar = () => {
  const theme = useTheme();
  const colors = tokens(theme.palette.mode);
  const [currentEvents, setCurrentEvents] = useState([]);
  const [rooms] = useState(["Room A", "Room B", "Room C"]);
  const [selectedRoom, setSelectedRoom] = useState(null);

  const handleDateClick = (selected) => {
    const title = prompt("Please enter a new title for your event");

    if (title === null) {
      // User canceled the prompt
      return;
    }

    const selectedRoom = prompt("Please select a room:\n" + rooms.join("\n"));

    if (selectedRoom === null || !rooms.includes(selectedRoom)) {
      // User canceled the prompt or entered an invalid room
      return;
    }

    const calendarApi = selected.view.calendar;
    calendarApi.unselect();

    calendarApi.addEvent({
      id: `${selected.dateStr}-${title}-${selectedRoom}`,
      title,
      start: selected.startStr,
      end: selected.endStr,
      allDay: selected.allDay,
      extendedProps: {
        resourceId: selectedRoom,
      },
    });

    setSelectedRoom(selectedRoom);
  };

  const handleEventClick = (selected) => {
    if (
      window.confirm(
        `Are you sure you want to delete '${selected.event.title}'`
      )
    ) {
      selected.event.remove();
      setSelectedRoom(null);
    }
  };

  return (
    <Box m="20px">
      <Header title="Agenda" subtitle="Agenda dos espaços reservados" />

      <Box display="flex" justifyContent="space-between">
        {/* CALENDAR SIDEBAR */}
        <Box
          flex="1 1 20%"
          backgroundColor={colors.primary[400]}
          p="15px"
          borderRadius="4px"
        >
          <Typography variant="h5">Eventos</Typography>
          <List>
            {currentEvents.map((event) => (
              <ListItem
                key={event.id}
                sx={{
                  backgroundColor:
                    selectedRoom === event.extendedProps.resourceId
                      ? colors.greenAccent[700]
                      : colors.greenAccent[500],
                  margin: "10px 0",
                  borderRadius: "2px",
                }}
              >
                <ListItemText
                  primary={`${event.title}`}
                  secondary={
                    <Typography>
                      {formatDateToString(event.start)}
                      <br />
                      {event.extendedProps.resourceId}
                    </Typography>
                  }
                />
              </ListItem>
            ))}
          </List>
        </Box>

        {/* CALENDAR */}
        <Box flex="1 1 100%" ml="15px">
          <FullCalendar
            height="75vh"
            plugins={[
              dayGridPlugin,
              timeGridPlugin,
              interactionPlugin,
              listPlugin,
            ]}
            headerToolbar={{
              left: "prev,next today",
              center: "title",
              right: "dayGridMonth,timeGridWeek,timeGridDay,listMonth",
            }}
            initialView="dayGridMonth"
            resources={rooms.map((room) => ({ id: room, title: room }))}
            resourceOrder="title"
            editable={true}
            selectable={true}
            selectMirror={true}
            dayMaxEvents={true}
            select={handleDateClick}
            eventClick={handleEventClick}
            eventsSet={(events) => setCurrentEvents(events)}
            initialEvents={[
              {
                id: "12315",
                title: "Defesa",
                start: "2024-02-02",
                end: "2024-02-02T02:00:00",
                allDay: false,
                extendedProps: {
                  resourceId: "Room A",
                },
              },
            ]}
          />
        </Box>
      </Box>
    </Box>
  );
};

export default Calendar;
