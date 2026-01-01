import * as React from 'react';
import Box from '@mui/material/Box';
import LinearProgress from '@mui/material/LinearProgress';

export default function LinearIndeterminate() {
  return (
    <Box sx={{ width: '100%' }}>
      <LinearProgress style={{background: 'rgba(77, 126, 61, 0.5)'}}/>
    </Box>
  );
}
