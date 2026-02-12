# AgriRent – AI/ML Farm Equipment Rental System

A lightweight working model of a rental system for agricultural equipment. It provides a catalog of tools, a booking form with automatic pricing, and a live booking list.

## How to run

Open index.html in a browser.

## Features

- Equipment catalog with search and sorting
- Booking form with date-range pricing
- In-memory booking list (no backend required)
- Responsive UI
- AI/ML demo: linear regression for demand/price and kNN recommendations (runs in-browser)
- Language switcher (English/Hindi)

## AI/ML overview

This project trains simple in-browser models on a small sample dataset in `app.js`:

- Linear regression predicts next-period demand and price.
- kNN-style similarity ranks recommended add-ons.
