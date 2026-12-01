
// =====================================
// MYVERSE STORY DATABASE
// =====================================

const initialStories = [
    {
        id: "where-dreams-bloom",
        title: "Where Dreams Bloom",
        author: "Maeve",
        cover: "https://images.unsplash.com/photo-1511497584788-876760111969?w=600",
        category: "FEATURED STORY",

        synopsis:
            "A story about dreams, friendship, love, and the unexpected moments that change our lives.",

        genres: ["Romance", "Drama", "Slice of Life"],

        likes: 120,
        views: 2500,

        seasons: [],

        episodes: [
        {
        title: "Prologue",
        date: "29 Nov 2026",
        thumbnail: "https://images.unsplash.com/photo-1518709268805-4e9042af9f23?w=600",
        link: "#"
    },
    {
        title: "Episode 1 — The Beginning",
        date: "30 Nov 2026",
        thumbnail: "https://images.unsplash.com/photo-1470252649378-9c29740c9fa8?w=600",
        link: "#"
    },
    {
        title: "Episode 2 — First Meeting",
        date: "01 Dec 2026",
        thumbnail: "https://images.unsplash.com/photo-1462331940025-496dfbfc7564?w=600",
        link: "#"
    }
]
    },

    {
        id: "the-moon",
        title: "The Moon",
        author: "Luna",
        cover: "https://images.unsplash.com/photo-1518709268805-4e9042af9f23",
        category: "FEATURED STORY",

        synopsis:
            "Discover a mysterious journey beneath the moonlit sky.",

        genres: ["Fantasy"],

        likes: 0,
        views: 0,

        seasons: [],
        episodes: []
    }
];


// =====================================
// GET ALL STORIES
// =====================================


function getMYVERSEStories() {
    let savedStories = localStorage.getItem("MYVERSEStories");

    if (!savedStories) {
        localStorage.setItem(
            "MYVERSEStories",
            JSON.stringify(initialStories)
        );

        return initialStories;
    }

    let stories = JSON.parse(savedStories);

    // Update Where Dreams Bloom
    const updatedStory = stories.find(
        item => item.id === "where-dreams-bloom"
    );

    const defaultStory = initialStories.find(
        item => item.id === "where-dreams-bloom"
    );

    if (updatedStory && defaultStory) {
        updatedStory.cover = defaultStory.cover;

        // Update episode thumbnails
        updatedStory.episodes = defaultStory.episodes;
    }

    localStorage.setItem(
        "MYVERSEStories",
        JSON.stringify(stories)
    );

    return stories;
}


