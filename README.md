# DriveLot: car sales website

A static website for buying and selling cars. It needs no build step and no server.

## Run it
Open `index.html` in a browser, or serve the folder:

```
python3 -m http.server 8000
```

## Features
- Inventory grid with search, make, body type, max price and min year filters, plus sorting
- Car detail view with specs, an estimated monthly payment and an inquiry form
- Save favorites (♥) and filter to saved cars
- "Sell your car" form that publishes a listing, with an optional photo, to the inventory
- Remove your own listings
- Responsive layout for mobile

Listings and favorites are saved in the browser's `localStorage`. To share listings between visitors, connect the forms to a backend (for example Supabase, Firebase or your own API).

## Files
- `index.html`: page structure
- `styles.css`: styling
- `app.js`: sample inventory, filtering, listings and dialogs
