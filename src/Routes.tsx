import React from 'react';
import { BrowserRouter, Route, Routes } from 'react-router';

import ChatApp from './App';

type IRoute = {
    path: string;
    Component: React.ComponentType;
};

const AppRoutes = () => {
    const routes: IRoute[] = [
        {
            path: '/',
            Component: ChatApp
        }

    ];

    return (
        <BrowserRouter>
            <Routes>
                {
                    routes.map(route => {
                        return (
                            <Route
                                Component={route.Component}
                                key={route.path}
                                path={route.path}
                            />
                        );
                    })
                }
            </Routes>
        </BrowserRouter>
    );
};

export default AppRoutes;