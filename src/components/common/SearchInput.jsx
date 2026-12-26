
import { Search } from "lucide-react";

const SearchInput = ({ value, onChange, placeholder = "search here . . ." }) => {
  return (
    <div className="relative flex justify-end w-full">
      <label htmlFor="search" className="sr-only">
        Search
      </label>
      <Search className="w-4 h-4 text-cyan-400/70 absolute left-3.5 top-1/2 -translate-y-1/2 pointer-events-none" />
      <input
        id="search"
        name="search"
        value={value}
        onChange={onChange}
        type="text"
        placeholder={placeholder}
        className="block w-full pl-10 pr-4 py-2.5 bg-[#070b16]/90 border border-white/10 rounded-xl shadow-inner md:max-w-sm placeholder:text-slate-500 text-slate-100 sm:text-sm sm:leading-6 focus:outline-none focus:ring-2 focus:ring-cyan-400/20 focus:border-cyan-400/50 transition-all"
      />
    </div>
  );
};
export default SearchInput