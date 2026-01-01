import './componentreserva.css'
import React, { useState } from 'react';
import DatePicker from 'react-datepicker';
import "react-datepicker/dist/react-datepicker.css";
import ptBR from 'date-fns/locale/pt-BR';
import { startOfDay } from 'date-fns';

function CalendarComponent({ takeDates }) {
    const currentDate = new Date();
    const [startDate, setStartDate] = useState(new Date());
    const [endDate, setEndDate] = useState(new Date());

    // Função que será chamada sempre que o usuário selecionar uma data
    const handleDateSelection = (start, end) => takeDates(start, end)

    const clearDates = () => {
        setStartDate(null)
        setEndDate(null)
        takeDates(null, null)
    };

    return (
        <div className='calendar-container'>
            <DatePicker
                selected={startDate}
                onChange={(dates) => {
                    const [start, end] = dates;
                    setStartDate(start);
                    setEndDate(end);
                    handleDateSelection(start, end)
                }}
                startDate={startDate}
                endDate={endDate}
                minDate={startOfDay(currentDate)}
                selectsRange
                inline
                locale={ptBR}
            />
            <button onClick={() => clearDates()} className='calendar-btn'>Limpar</button>
        </div>
    );
}

export default CalendarComponent;
