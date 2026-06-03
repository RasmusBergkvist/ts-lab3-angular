import { Routes } from '@angular/router';
import { Home } from './pages/home/home';
import { Component } from '@angular/core';
import { About } from './pages/about/about';

export const routes: Routes = [
    {path: "home", component: Home},
    {path: "hem", component: Home},
    {path: "", component: Home},
    {path: "about", component: About},
    {path: "om", component: About}
];
