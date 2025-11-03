// import { useContext } from "react";
// import themeContext from "../context/themeContext";
// import Navigator from "./Navigator";

// function Card({ image, name, description, path, author, className }) {
//   const { currentTheme } = useContext(themeContext);

//   return (
//     <div
//       className={`max-w-md mx-auto p-8 rounded-xl shadow-xl transition-all duration-300 ${currentTheme.card} border-2 ${className}`}
//     >
//       <img src={image} alt={name} />
//       <h2 className="text-3xl font-bold mb-4">{name}</h2>
//       <p className="mb-6 text-lg opacity-90">{description}</p>
//       <h5>Written By {author}</h5>
//       <Navigator text={"Read"} path={"/path"} />
//     </div>
//   );
// }

// export default Card;



import { useContext } from "react";
import themeContext from "../context/themeContext";
import Navigator from "./Navigator";

function Card({ image, name, description, path, author, className }) {
  const { currentTheme } = useContext(themeContext);

  return (
    <div
      className={`max-w-sm mx-auto rounded-2xl overflow-hidden shadow-md border ${currentTheme.card} transition-transform duration-300 hover:scale-[1.02] hover:shadow-xl ${className}`}
    >
      {/* Image */}
      <div className="relative w-full h-48 overflow-hidden">
        <img
          src={image}
          alt={name}
          className="w-full h-full object-cover transition-transform duration-500 hover:scale-105"
        />
      </div>

      {/* Content */}
      <div className="p-6 space-y-4">
        <h2 className="text-2xl font-bold tracking-tight">{name}</h2>
        <p className="text-base opacity-90 line-clamp-3">{description}</p>
        <div className="flex items-center justify-between text-sm text-slate-500 dark:text-slate-400">
          <span>✍️ {author}</span>
          <Navigator
            text={"Read →"}
            path={path}
            className="font-semibold text-indigo-500 hover:text-indigo-600 dark:hover:text-indigo-400 transition-colors"
          />
        </div>
      </div>
    </div>
  );
}

export default Card;
