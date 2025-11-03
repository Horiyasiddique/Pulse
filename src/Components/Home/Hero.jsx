import Navigator from "../Navigator";

const Hero = () => {
  return (
    <section className="max-w-screen min-h-screen px-10 py-20  flex flex-col justify-center items-center text-center relative overflow-hidden">
      <div className="relative z-10 max-w-3xl space-y-6">
        <h1 className="text-4xl md:text-5xl font-extrabold leading-tight">
          <span className="bg-gradient-to-r from-indigo-500 via-purple-500 to-pink-500 bg-clip-text text-transparent">
            Every thought
          </span>{" "}
          deserves a voice.
        </h1>
        <h1 className="text-4xl md:text-5xl font-extrabold leading-tight">
          <span className="bg-gradient-to-r from-pink-500 via-purple-500 to-indigo-500 bg-clip-text text-transparent">
            Every voice
          </span>{" "}
          deserves a space.
        </h1>

        <p className="text-lg max-w-2xl mx-auto">
          Welcome to{" "}
          <span className="font-semibold text-indigo-500">Blogora</span>, a
          digital home for thinkers, dreamers, and creators. Share your ideas,
          read meaningful stories, and build your voice in the world.
        </p>

        <div className="flex justify-center gap-6 pt-6">
          <Navigator text={"Start Writing"} path={"/signup"} />
          <Navigator text={"Reading Stories"} path={"/blogs"} />
        </div>
      </div>
    </section>
  );
};

export default Hero;
