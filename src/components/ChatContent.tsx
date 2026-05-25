import SmartToyIcon from '@mui/icons-material/SmartToy';
import { Grid, Typography } from '@mui/material';
import React from 'react';

import colors from '../theme';

type Message = {
    role: 'bot' | 'user';
    content: string;
    id: string;
};

type ChatContentProps = {
    messages: Message[];
};

const ChatContent = ({ messages }: ChatContentProps) => {
    return (
        <Grid
            size={12}
            sx={{
                flex: 1,
                backgroundColor: colors.surface,
                padding: '20px',
                overflowY: 'auto',
                minWidth: 0
            }}
        >
            {
                messages.map(message => {
                    return (
                        <div key={message.id}>
                            {
                                message.role === 'user' ?
                                    <Grid sx={{
                                        display: 'flex',
                                        justifyContent: 'end',
                                        gap: '10px',
                                        alignItems: 'flex-end',
                                        width: '100%',
                                        minWidth: 0,
                                        marginBottom: '10px'
                                    }}
                                    >
                                        <Typography
                                            sx={{
                                                color: colors.userText,
                                                background: colors.userBubble,
                                                padding: '10px',
                                                border: '1px solid rgba(139, 92, 246, 0.4)',
                                                boxShadow: '0 4px 20px rgba(99, 102, 241, 0.25)',
                                                borderRadius: '10px',
                                                maxWidth: '85%',
                                                overflowWrap: 'break-word',
                                                wordBreak: 'break-word'
                                            }}
                                            variant='body2'
                                        >
                                            {message.content}
                                        </Typography>
                                    </Grid>
                                    : <Grid sx={{
                                        display: 'flex',
                                        justifyContent: 'start',
                                        gap: '10px',
                                        alignItems: 'flex-end',
                                        marginBottom: '10px',
                                        width: '100%',
                                        minWidth: 0
                                    }}
                                    >
                                        <SmartToyIcon sx={{
                                            border: `1px solid ${colors.iconBorder}`,
                                            borderRadius: '50%',
                                            padding: '5px',
                                            color: colors.iconColor,
                                            backgroundColor: colors.iconBg,
                                            boxShadow: `0 0 10px ${colors.iconBorder}`,
                                            width: '20px',
                                            height: '18px',
                                            flexShrink: 0
                                        }}
                                        />
                                        <Typography
                                            sx={{
                                                backgroundColor: colors.botBubble,
                                                color: colors.botText,
                                                padding: '10px',
                                                border: `1px solid ${colors.botBubbleBorder}`,
                                                borderRadius: '10px',
                                                flex: 1,
                                                minWidth: 0,
                                                overflowWrap: 'break-word',
                                                wordBreak: 'break-word'
                                            }}
                                            variant='body2'
                                        >
                                            {message.content}
                                        </Typography>
                                    </Grid>
                            }
                        </div>
                    );
                })
            }

        </Grid>
    );
};

export default ChatContent;