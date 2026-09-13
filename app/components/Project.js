const cards = [
  {
    id: 1,
    title: "Portfolio project",
    description: "A short description about this project.",
    image: "/portfolioImage.png",
  },
  {
    id: 2,
    title: "Project Two",
    description: "Another project description goes here.",
    image: "/portfolioImage.png",
  },
  {
    id: 3,
    title: "Project Three",
    description: "Something interesting about this project.",
    image: "/portfolioImage.png",
  },
];

export default function Cards() {
  return (
    <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3">
      {cards.map((card) => (
        <div
          key={card.id}
          className="overflow-hidden rounded-2xl border border-zinc-200 bg-white shadow-sm transition-all duration-300 hover:-translate-y-1 hover:shadow-xl dark:border-zinc-800 dark:bg-zinc-900"
        >
          {/* Image */}
          <div className="aspect-video w-full overflow-hidden bg-zinc-100 dark:bg-zinc-800">
            <img
              src={card.image}
              alt={card.title}
              className="h-full w-full object-cover transition-transform duration-300 hover:scale-105"
            />
          </div>

          {/* Content */}
          <div className="p-5">
            <h2 className="text-xl font-semibold text-zinc-900 dark:text-white">
              {card.title}
            </h2>

            <p className="mt-2 text-sm leading-6 text-zinc-600 dark:text-zinc-400">
              {card.description}
            </p>

            <button className="mt-5 rounded-lg bg-zinc-900 px-4 py-2 text-sm font-medium text-white transition hover:bg-zinc-700 dark:bg-white dark:text-zinc-900 dark:hover:bg-zinc-200">
              View Project
            </button>
          </div>
        </div>
      ))}
    </div>
  );
}