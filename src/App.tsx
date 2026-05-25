import Grid from '@mui/material/Grid';
import React, { useState } from 'react';
import { v4 as uuid } from 'uuid';

import ChatBubble from '@components/ChatBubble';
import ChatContent from '@components/ChatContent';
import ChatFooter from '@components/ChatFooter';
import ChatHeader from '@components/ChatHeader';

import colors from './theme';

type Message = {
    role: 'bot' | 'user';
    content: string;
    id: string;
};

const ChatApp = () => {
    const [ isChatbotOpen, setIsChatbotOpen ] = useState<boolean>(false);
    const [ requestMessage, setRequestMessage ] = useState<string>('');
    const [ botMessages, setBotMessages ] = useState<Message[]>([
        {
            role: 'bot',
            content: 'Hi, How may I help you?',
            id: uuid()
        }
    ]);

    const handleSendMessage = async () => {
        const trimmed = requestMessage.trim();

        if (!trimmed) return;

        setBotMessages((prev) => [
            ...prev,
            {
                id: uuid(),
                role: 'user',
                content: trimmed
            },
            {
                id: uuid(),
                role: 'bot',
                content: 'Thinking...'
            }
        ]);
        setRequestMessage('');

        const requestOptions = {
            method: 'POST',
            headers: { 'Content-Type': 'application/json' },
            body: JSON.stringify({
                contents: { 'parts': [{ 'text': trimmed }]},
                generationConfig: {// 'maxOutputTokens': 300,// 'temperature': 0.3
                }
            })
        };

        try {
            const response = await fetch(import.meta.env.VITE_API_URL, requestOptions);
            const data = await response.json();

            if (!response.ok) throw new Error(data?.error?.message ?? '');

            setBotMessages((prev) => {
                const newList = [...prev];
                const lastMessage = newList[newList.length - 1];
                newList[newList.length - 1] = {
                    ...lastMessage,
                    content: data?.candidates[0]?.content?.parts[0]?.text ?? 'No response'
                };

                return newList;
            });
        } catch (e) {
            setBotMessages((prev) => {
                const newList = [...prev];
                const lastMessage = newList[newList.length - 1];
                newList[newList.length - 1] = {
                    ...lastMessage,
                    content: 'Something went wrong'
                };

                return newList;
            });
        }
    };

    const handleMessageKeyDown = (event: React.KeyboardEvent<HTMLInputElement>) => {
        if (event.key === 'Enter' && !event.shiftKey) {
            event.preventDefault();
            handleSendMessage();
        }
    };

    return (
        <Grid
            container
            sx={{
                width: '100vw',
                height: '100vh',
                justifyContent: 'center',
                alignItems: 'center'
            }}
        >
            {
                isChatbotOpen ?
                    <Grid
                        container
                        sx={{
                            border: `1px solid ${colors.border}`,
                            height: '80%',
                            width: '50%',
                            borderRadius: '30px',
                            display: 'flex',
                            flexDirection: 'column',
                            backgroundColor: colors.panel,
                            boxShadow: colors.shadow
                        }}
                    >
                        <ChatHeader onClose={() => setIsChatbotOpen(false)} />
                        <ChatContent messages={botMessages} />
                        <ChatFooter
                            onChange={(value) => setRequestMessage(value)}
                            onKeyDown={handleMessageKeyDown}
                            value={requestMessage}
                        />
                    </Grid>
                    : <ChatBubble onOpen={() => setIsChatbotOpen(true)} />
            }

        </Grid>
    );
};

export default ChatApp;