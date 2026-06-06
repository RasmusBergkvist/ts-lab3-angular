import { Routes } from '@angular/router';
import { Home } from './pages/home/home';
import { Component } from '@angular/core';
import { About } from './pages/about/about';
import { Convert } from './pages/convert/convert';
import { Notfound } from './pages/notfound/notfound';

export const routes: Routes = [
    {path: "home", component: Home},
    {path: "hem", component: Home},
    {path: "", component: Home},
    {path: "convert", component: Convert},
    {path: "omvandla", component: Convert},
    {path: "about", component: About},
    {path: "om", component: About},
    {path: "404", component: Notfound},
    {path: "**", redirectTo: "404", pathMatch: "full"}
];
