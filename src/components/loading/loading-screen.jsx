import React from 'react';
import CircularProgress from '@mui/material/CircularProgress';
import Box from '@mui/material/Box';

const LoadingScreen = () => {
    return (
        <div className="loading">
            <Box sx={{ display: 'flex' }}>
                <CircularProgress style={{color: '#4D7E3D'}} />
            </Box>
        </div>
    );
};

export default LoadingScreen;