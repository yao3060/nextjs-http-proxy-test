interface Post {
  id: number;
  link: string;
  title: {
    rendered: string;
  };
  excerpt: {
    rendered: string;
  };
}

// This is an async Server Component that fetches data through the API gateway
async function getPosts(): Promise<Post[]> {
  try {
    const res = await fetch(`http://localhost:3000/api/gateway/wp/v2/posts`);

    if (!res.ok) {
      throw new Error(`Failed to fetch posts: ${res.statusText}`);
    }

    return res.json();
  } catch (error) {
    console.error("Error fetching posts:", error);
    return []; // Return an empty array on error
  }
}

export default async function Home() {

  const posts = await getPosts();

  return (
    <div className="bg-gray-50 dark:bg-gray-900 font-sans min-h-screen">
      <main className="container mx-auto p-4 sm:p-8">
        <header className="text-center mb-12">
          <h1 className="text-5xl font-bold text-gray-800 dark:text-white mb-2">From the Blog</h1>
          <p className="text-lg text-gray-500 dark:text-gray-400">The latest articles and tutorials.</p>
        </header>

        {posts.length > 0 ? (
          <div className="grid gap-8 md:grid-cols-2 lg:grid-cols-3">
            {posts.map((post) => (
              <div key={post.id} className="bg-white dark:bg-gray-800 rounded-xl shadow-lg hover:shadow-2xl transition-shadow duration-300 overflow-hidden flex flex-col">
                <div className="p-6 flex-grow">
                  <h2 
                    className="text-xl font-bold text-gray-900 dark:text-white mb-3 leading-snug" 
                    dangerouslySetInnerHTML={{ __html: post.title.rendered }}
                  />
                  <div 
                    className="text-gray-600 dark:text-gray-400 text-sm leading-relaxed mb-4 flex-grow" 
                    dangerouslySetInnerHTML={{ __html: post.excerpt.rendered }}
                  />
                </div>
                <div className="bg-gray-50 dark:bg-gray-700 p-4">
                    <a 
                        href={post.link} 
                        target="_blank" 
                        rel="noopener noreferrer" 
                        className="font-semibold text-blue-600 dark:text-blue-400 hover:text-blue-800 dark:hover:text-blue-300 transition-colors duration-200 inline-flex items-center group"
                    >
                        Read More -&gt;
                    </a>
                </div>
              </div>
            ))}
          </div>
        ) : (
          <div className="text-center py-16">
            <p className="text-xl text-gray-500">No posts found. Please check back later.</p>
          </div>
        )}
      </main>
      <footer className="text-center py-8 mt-12 text-gray-400 dark:text-gray-500 text-sm">
        <p>Built with Next.js and ❤️</p>
      </footer>
    </div>
  );
}
