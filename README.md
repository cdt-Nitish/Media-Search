# MediaSearch

MediaSearch is a learning project for practicing React fundamentals, Redux Toolkit, and the tools used to build a small front-end application. Search photos, videos, and GIFs, browse results page by page, and save favorites to a collection.

![MediaSearch project showcase](./docs/images/mediasearch-showcase.png)

## What you can do

- Search for photos, videos, or GIFs.
- Switch between media types without leaving the search page.
- Browse API results using Previous and Next pagination.
- Open a result at its source.
- Save results to a collection, remove individual items, or clear the collection.
- Switch between light and dark themes.

## App preview

![MediaSearch running in the browser](./docs/images/mediasearch-app.png)

## What this project teaches

This project is intended for learning and experimentation. The features give you examples of how common React and Redux concepts fit together in a working app.

### React fundamentals

- **Components and JSX:** Break the interface into smaller pieces such as the navbar, search form, tabs, result cards, and pages.
- **Props:** Pass data and behavior from parent components to children, such as a media item to a card or page state to the pagination controls.
- **State:** Use `useState` for state that belongs to a component, such as whether more API results are available.
- **Hooks and effects:** Use `useEffect` to request results when the query, media type, or page changes.
- **Events and forms:** Read a search input and respond to form submissions, clicks, and theme changes.
- **Lists and keys:** Render API results with `.map()` and stable keys.
- **Conditional rendering:** Display results, loading feedback, errors, or an empty collection depending on the current state.

### Redux Toolkit

- Configure a central store and combine reducers.
- Use `createSlice` to define state and actions for search and collection features.
- Use `useSelector` to read shared state and `useDispatch` to update it.
- Keep state used across components, such as the search query, selected media type, current page, results, and saved items, in Redux.

### Other tools and concepts

- **React Router:** Navigate between the search and collection pages.
- **Axios and REST APIs:** Make asynchronous requests to Unsplash, Pexels, and Giphy.
- **Pagination:** Pass page information to APIs and use each provider's response metadata to determine whether another page exists. Giphy uses an offset for pagination.
- **React Context:** Share the theme and theme toggle across the app.
- **Browser storage:** Store the theme and saved collection in `localStorage` so they persist between visits.
- **Tailwind CSS:** Style the interface with utility classes and responsive layouts.
- **Vite:** Run the local development server and build the app.
- **Oxlint:** Check the project source for lint issues.
- **React Toastify:** Show feedback when items are added to or removed from the collection.

## How the app works

1. The user enters a search term and submits the form.
2. Redux stores the query and resets the current page.
3. The selected media type determines which API helper runs.
4. The response is mapped into a common media-item shape for the result cards.
5. Changing the page updates Redux, which causes the results to be fetched again.
6. Saving a result updates the collection and persists it in browser storage.

## Project structure

```text
src/
  api/          Functions that request media from external APIs
  components/   Reusable interface components
  context/      Shared theme context
  pages/        Search and collection pages
  redux/
    features/   Search and collection state
    store.js    Redux store setup
  App.jsx       App routes and top-level layout
  main.jsx      React entry point and providers
```

## Run the project locally

### Requirements

- Node.js and npm
- API keys for Unsplash, Pexels, and Giphy

### Install and start

1. Open a terminal in this project folder.
2. Install dependencies:

   ```bash
   npm install
   ```

3. Create a `.env` file in the project root and provide your keys:

   ```env
   VITE_UNSPLASH_KEY=your_unsplash_access_key
   VITE_PEXELS_KEY=your_pexels_api_key
   VITE_GIPHY_KEY=your_giphy_api_key
   ```

4. Start the development server:

   ```bash
   npm run dev
   ```

5. Open the local URL printed by Vite in your browser.

Get API keys from [Unsplash Developers](https://unsplash.com/developers), [Pexels API](https://www.pexels.com/api/), and [Giphy Developers](https://developers.giphy.com/). Do not commit your `.env` file. Vite variables used in browser code are visible to users, so follow each provider's rules and avoid putting privileged secrets in this client-side app.

## Useful commands

```bash
npm run dev      # Start the development server
npm run build    # Create a production build
npm run preview  # Preview the production build locally
npm run lint     # Run Oxlint
```

## Built with

React, Vite, Tailwind CSS, Redux Toolkit, React Redux, React Router, Axios, React Toastify, Unsplash, Pexels, and Giphy.
