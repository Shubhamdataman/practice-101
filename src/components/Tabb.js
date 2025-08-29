import React from 'react';
import { Box, useTheme } from '@mui/material';

const HeartbeatLoader = () => {
  const theme = useTheme();

  return (
    <Box
      sx={{
        width: '150px',
        height: '50px',
        overflow: 'hidden',
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'center',
      }}
    >
      <Box
        sx={{
          position: 'relative',
          width: '100%',
          height: '2px',
          bgcolor: 'limegreen',
          '&::before': {
            content: '""',
            position: 'absolute',
            width: '200%',
            height: '100%',
            backgroundImage: `url("data:image/svg+xml;utf8,
              <svg xmlns='http://www.w3.org/2000/svg' width='200' height='2'>
                <polyline points='0,1 20,1 25,0 30,2 35,0 40,1 80,1 85,0 90,2 95,0 100,1 200,1'
                          fill='none' stroke='lime' stroke-width='2'/>
              </svg>")`,
            backgroundRepeat: 'repeat-x',
            animation: 'move 1s linear infinite',
          },
          '@keyframes move': {
            from: { transform: 'translateX(-50%)' },
            to: { transform: 'translateX(0%)' },
          },
        }}
      />
    </Box>
  );
};

export default HeartbeatLoader;
