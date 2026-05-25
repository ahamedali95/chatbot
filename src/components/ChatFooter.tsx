import { Grid, TextField } from '@mui/material';
import React, { KeyboardEvent } from 'react';

import colors from '../theme';

type ChatFooterProps = {
    onChange: (value: string)=> void;
    value: string;
    onKeyDown: (event: KeyboardEvent<HTMLInputElement>)=> void;
};

const ChatFooter = ({ onKeyDown, value, onChange }: ChatFooterProps) => {
    return (
        <Grid
            size={12}
            sx={{
                borderRadius: '0 0 20px 20px',
                height: '70px',
                backgroundColor: colors.panel,
                display: 'flex',
                alignItems: 'center',
                padding: '0 20px',
                borderTop: `1px solid ${colors.border}`
            }}
        >
            <TextField
                focused={false}
                fullWidth
                onChange={(e) => onChange(e.target.value)}
                onKeyDown={onKeyDown}
                placeholder='Message...'
                sx={{
                    minHeight: '50px',
                    '& .MuiOutlinedInput-root': {
                        borderRadius: '20px',
                        height: '40px',
                        backgroundColor: colors.inputBg,
                        '& fieldset': { borderColor: colors.border },
                        '&:hover fieldset': { borderColor: colors.accent },
                        '&.Mui-focused fieldset': { borderColor: colors.accent }
                    },
                    '& .MuiInputBase-input': { color: colors.inputText },
                    '& .MuiInputBase-input::placeholder': {
                        color: colors.placeholder,
                        opacity: 1
                    }
                }}
                value={value}
            />
        </Grid>
    );
};

export default ChatFooter;