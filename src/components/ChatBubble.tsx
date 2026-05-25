import SmartToyIcon from '@mui/icons-material/SmartToy';
import { Grid, Typography } from '@mui/material';
import React from 'react';

import colors from '../theme';

type ChatBubbleProps = {
    onOpen: ()=> void;
};

const ChatBubble = ({ onOpen }: ChatBubbleProps) => {
    return (
        <Grid
            onClick={onOpen}
            sx={{
                border: `1px solid ${colors.border}`,
                borderRadius: '30px',
                backgroundColor: colors.panel,
                minWidth: '100px',
                height: '50px',
                padding: '10px',
                display: 'flex',
                justifyContent: 'start',
                gap: '10px',
                alignItems: 'center',
                position: 'absolute',
                bottom: 30,
                right: 30,
                cursor: 'pointer',
                boxShadow: colors.shadowLauncher
            }}
        >
            <Grid>
                <SmartToyIcon sx={{
                    border: `1px solid ${colors.iconBorder}`,
                    borderRadius: '50%',
                    padding: '5px',
                    color: colors.iconColor,
                    backgroundColor: colors.iconBg,
                    boxShadow: `0 0 10px ${colors.iconBorder}`,
                    width: '20px'
                }}
                />
            </Grid>
            <Grid sx={{
                display: 'flex',
                flexDirection: 'column'
            }}
            >
                <Typography sx={{
                    fontWeight: 'bold',
                    color: colors.launcherText
                }}
                >
                    Support Bot
                </Typography>
                <Typography
                    sx={{
                        color: colors.online,
                        fontSize: '0.8rem'
                    }}
                    variant='body2'
                >
                    ● Online
                </Typography>
            </Grid>
        </Grid>
    );
};

export default ChatBubble;