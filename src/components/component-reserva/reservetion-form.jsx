import React, { useState, useEffect } from 'react';
import { format } from 'date-fns';

function ReservationForm({ dataInicio, dataFim, verifydates, takeGuests }) {
  const [checkIn, setCheckIn] = useState('');
  const [checkOut, setCheckOut] = useState('');
  const [guests, setGuests] = useState(1);

  const onChangeGuest = (e) => {
    setGuests(e.target.value)
    takeGuests(guests)
  }

  const formStyle = {
    display: 'flex',
    flexDirection: 'column',
    width: 'auto',
    margin: 'auto'
  };

  const divStyle = {
    display: 'flex',
    textAlign: 'left',
    marginBottom: '-10px',
    justifyContent: 'space-between'
  }

  const labelStyle1 = {
    paddingLeft: '4px',
    marginBottom: '10px',
    borderRadius: '8px 0 0 0',
    border: '1px solid #E5E7EB',
  };

  const labelStyle2 = {
    paddingLeft: '4px',
    marginBottom: '10px',
    borderRadius: '0 8px 0 0',
    border: '1px solid #E5E7EB',
  };

  const labelStyle3 = {
    textAlign: 'left',
    borderTop: 'none',
    paddingLeft: '4px',
    marginBottom: '10px',
    borderRadius: '0 0 8px 8px',
    border: '1px solid #E5E7EB',
  };

  const inputStyle = {
    padding: '5px',
    border: 'none',
    color: 'black',
    outline: 'none',
    cursor: 'pointer',
    background: 'white',
    borderRadius: '4px',
  };

  const selectStyle = {
    width: '95%',
    color: 'black',
    padding: '5px',
    border: 'none',
    outline: 'none',
    cursor: 'pointer',
    background: 'white',
    borderRadius: '4px',
    marginBottom: '5px',
  };

  const messageError = {
    color: 'red',
    marginBottom: '1.5%'
  }

  const disableLabel = {
    display: 'none'
  }

  return (
    <form style={formStyle}>
      <div style={divStyle}>
        <label style={labelStyle1}>
          <b>Check-in</b>
          <input style={inputStyle} type="date" value={dataInicio === null ? checkIn : format(dataInicio, 'yyyy-MM-dd')} onChange={(e) => setCheckIn(e.target.value)} readOnly />
        </label>

        <label style={labelStyle2}>
          <b>Check-out</b>
          <input style={inputStyle} type="date" value={dataFim === null ? checkOut : format(dataFim, 'yyyy-MM-dd')} onChange={(e) => setCheckOut(e.target.value)} readOnly />
        </label>
      </div>

      <label style={labelStyle3}>
        <b>Convidados</b><br />
        <select style={selectStyle} value={guests} onChange={(e) => onChangeGuest(e)} >
          <option value="1">1 Convidado</option>
          <option value="2">2 Convidados</option>
          <option value="3">3 Convidados</option>
          <option value="4">4 Convidados</option>
          <option value="5">5 Convidados</option>
        </select>
      </label>

      <label htmlFor="" style={verifydates ? disableLabel : messageError}>Tem de selecionar a data de check-in e de check-out</label>
    </form>
  );
}

export default ReservationForm;