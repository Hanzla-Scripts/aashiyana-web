# Aashiyana: Find, Rent, Belong

Front-end web app for CS3014 Applied HCI, Project Phase 04 (Group: Hanzla Khurram, Abdullah Tahir, Abu Huraira).

## Quick test (no install)
Double-click **Open-Aashiyana.html**. It opens in Chrome or Edge.

## Run from source
Needs Node.js 20.19 or newer.

    npm install
    npm run dev      # opens the app in your browser
    npm run build    # makes dist/index.html

On Windows you can also double-click **start-dev.bat**.

## Test login
Email: demo@aashiyana.pk   Password: demo1234

This is a front-end demo with no server. Any other email or mobile number with 8 or more password
characters also logs in. No real accounts, messages or payments are made.

## Tech
React, JavaScript, HTML, CSS, React Router, Vite, Lucide icons, Plus Jakarta Sans.
Data is mock data saved in the browser (localStorage).

## Team and who built what
The code was written by Claude (an AI tool) from the group's Figma design.

| Member | Work done |
|---|---|
| Hanzla Khurram (24F-0505) | Main web pages and their flows, Figma prototype, web app |
| Abdullah Tahir (24F-0580) | Owner pages, Figma prototype for the owner flows, documentation |
| Abu Huraira (24F-0749) | Tenant pages, Figma prototype for the tenant flows, documentation |

## Demo states (for the video)
Add these to the end of the address:

| State | Address ending |
|---|---|
| Empty search | #/search?city=Rawalpindi |
| Server error | #/search?state=error |
| Loading | #/search?state=loading |
| No internet | #/search?state=offline |
| Session expired | #/search?state=expired |

Form errors: press Submit on any empty form.

## Start again with fresh data
In the browser console run `localStorage.removeItem('aashiyana-demo')` and reload.
