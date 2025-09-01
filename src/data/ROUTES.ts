const apiUrl = import.meta.env.VITE_API_URL;
//const appUrl = process.env.PUBLIC_APP_URL;

const apiRoutes = {
  JOKE: (id: number) => `${apiUrl}/api/blagues/${id}`,
  RANDOM_JOKE: `${apiUrl}/api/blagues/random`,
  JOKES: `${apiUrl}/api/blagues`,
  JOKES_ADD: `${apiUrl}/api/blagues`,
};

// const appRoutes = {};

export { apiRoutes };
