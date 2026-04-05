import SearchBar from "@/components/SearchBar";

export default function Home() {
  return (
    <main className="flex flex-1 flex-col items-center px-6 pt-24 pb-12 sm:pt-32">
      <div className="mb-10 text-center">
        <h1 className="text-4xl font-bold tracking-tight text-zinc-900 dark:text-zinc-50 sm:text-5xl">
          Synonym Visual Vocabulary
        </h1>
        <p className="mt-3 text-lg text-zinc-500 dark:text-zinc-400">
          Search a word to discover synonyms with images
        </p>
      </div>

      <SearchBar />
    </main>
  );
}
