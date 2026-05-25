import CollapseIcon from '@mui/icons-material/ExpandMore';
import SmartToyIcon from '@mui/icons-material/SmartToy';
import Grid from '@mui/material/Grid';
import IconButton from '@mui/material/IconButton';
import Typography from '@mui/material/Typography';
import React from 'react';

import colors from '../theme';

type ChatHeaderProps = {
    title?: string;
    onClose: ()=> void;
};

const ChatHeader = ({ title = 'Chatbot', onClose }: ChatHeaderProps) => {
    return (
        <Grid
            size={12}
            sx={{
                borderRadius: '20px 20px 0 0',
                height: '70px',
                background: `linear-gradient(135deg, ${colors.headerFrom} 0%, ${colors.headerTo} 100%)`,
                borderBottom: `1px solid ${colors.border}`,
                display: 'flex',
                alignItems: 'center',
                padding: '0 20px',
                justifyContent: 'space-between',
                flexDirection: 'row'
            }}
        >
            <Grid sx={{
                display: 'flex',
                flexDirection: 'row',
                alignItems: 'center'
            }}
            >
                <SmartToyIcon sx={{
                    border: `1px solid ${colors.iconBorder}`,
                    borderRadius: '50%',
                    padding: '5px',
                    color: colors.iconColor,
                    backgroundColor: colors.iconBg,
                    boxShadow: `0 0 12px ${colors.iconBorder}`,
                    width: '20px',
                    height: '20px'
                }}
                />
                <Typography
                    sx={{
                        color: colors.headerText,
                        marginLeft: '10px'
                    }}
                    variant='h6'
                >
                    {title}
                </Typography>
            </Grid>
            <Grid>
                <IconButton
                    aria-label='Close chat'
                    onClick={onClose}
                >
                    <CollapseIcon sx={{
                        color: colors.headerText,
                        cursor: 'pointer'
                    }}
                    />
                </IconButton>
            </Grid>
        </Grid>
    );
};

export default ChatHeader;