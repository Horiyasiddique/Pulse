import Card from "../Card";

const FeaturedSection = () => {
  return (
    <section className="px-10 py-16 max-w-screen-xl mx-auto">
      {/* Heading */}
      <div className="text-center max-w-2xl mx-auto mb-12">
        <h1 className="text-4xl md:text-5xl font-extrabold bg-gradient-to-r from-indigo-500 via-purple-500 to-pink-500 bg-clip-text text-transparent">
          Featured on Blogora
        </h1>
        <p className="mt-4 text-lg text-slate-600 dark:text-slate-300">
          Handpicked for their impact and insight, these stories are shaping the
          conversations that matter most right now.
        </p>
      </div>

      {/* Cards Grid */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-10">
        <Card
          name={"Communication Skills"}
          author={"Hooriya"}
          description={
            "Effective communication isn’t just about speaking, it’s about listening and connecting."
          }
          path={"/"}
          image={
            "https://i.pinimg.com/736x/ba/8b/5e/ba8b5e843df41eaa2847c9c862c02a69.jpg"
          }
        />
        <Card
          name={"Mindful Living"}
          author={"Hooriya"}
          description={
            "Learn how mindfulness can transform your daily routine into moments of peace."
          }
          path={"/"}
          image={
            "https://i.pinimg.com/736x/ba/8b/5e/ba8b5e843df41eaa2847c9c862c02a69.jpg"
          }
        />
        <Card
          name={"Journey into Coding"}
          author={"Hooriya"}
          description={
            "Every coder starts somewhere. Here’s how to enjoy the learning process and grow."
          }
          path={"/"}
          image={
            "https://i.pinimg.com/736x/ba/8b/5e/ba8b5e843df41eaa2847c9c862c02a69.jpg"
          }
        />
      </div>
    </section>
  );
};

export default FeaturedSection;
