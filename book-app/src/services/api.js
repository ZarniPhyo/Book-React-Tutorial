//const API_KEY = "";
//const BASE_URL = "https://openlibrary.org";

export const getTrendingBooks = async () => {
  try {
    const response = await fetch(
      "https://openlibrary.org/subjects/fantasy.json?limit=20"
    );

    const data = await response.json();

    return data.works || [];
  } catch (error) {
    console.error(error);
    return [];
  }
};

export const searchBooks = async (query) => {
  try {
    const response = await fetch(
      `https://openlibrary.org/search.json?q=${encodeURIComponent(query)}`
    );

    const data = await response.json();

    return data.docs || [];
  } catch (error) {
    console.error(error);
    return [];
  }
};
