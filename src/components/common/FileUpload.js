import React from 'react';
import { Button } from '@mui/material';

const FileUpload = ({ onFileSelect }) => {
  const handleFileChange = (event) => {
    const file = event.target.files[0];
    if (file) {
      onFileSelect(file);
    }
  };

  return (
    <Button
      variant="contained"
      component="label"
      sx={{
        bgcolor: '#e0e0e0',
        color: 'black',
        '&:hover': {
          bgcolor: '#d5d5d5'
        },
        textTransform: 'uppercase',
        px: 3
      }}
    >
      UPLOAD FILE
      <input
        type="file"
        hidden
        onChange={handleFileChange}
      />
    </Button>
  );
};

export default FileUpload;